import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutContainer } from "@/components/about/about-primitives";
import { BlogBreadcrumb } from "@/components/blog/blog-breadcrumb";
import { ArticleHeader } from "@/components/blog/article/article-header";
import { ArticleCover } from "@/components/blog/article/article-cover";
import { ArticleToc } from "@/components/blog/article/article-toc";
import { ArticleBody } from "@/components/blog/article/article-body";
import { ArticleFooter } from "@/components/blog/article/article-footer";
import { RelatedArticles } from "@/components/blog/article/related-articles";
import { blogArticleContent } from "@/content/blog-article";
import { getBlogPost, getRelatedBlogPosts } from "@/lib/blog/api";
import { extractArticleHeadings } from "@/lib/blog/sanitize-html";
import { SITE_URL } from "@/lib/config";
import { safeDecode } from "@/lib/blog/params";

type Props = { params: Promise<{ slug: string }> };
const articlePath = (slug: string) => `/blog/${encodeURIComponent(slug)}`;
const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = safeDecode((await params).slug);
  const post = await getBlogPost(slug);
  if (!post)
    return {
      title: blogArticleContent.notFound.title,
      robots: { index: false, follow: false },
    };

  const title = post.seo.meta_title || post.title;
  const description =
    post.seo.meta_description ||
    post.excerpt ||
    blogArticleContent.seo.defaultDescription;
  const canonical = articlePath(post.slug);
  const image = post.cover_image;

  return {
    title: { absolute: `${title} | ${blogArticleContent.seo.siteName}` },
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "fa_IR",
      siteName: blogArticleContent.seo.siteName,
      title,
      description,
      url: canonical,
      publishedTime: post.published_at,
      authors: [post.author],
      ...(image
        ? { images: [{ url: image, alt: post.cover_image_alt || post.title }] }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const slug = safeDecode((await params).slug);
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const [relatedPosts] = await Promise.all([getRelatedBlogPosts(post, 3)]);
  const headings = extractArticleHeadings(post.content_html);
  const canonical = absoluteUrl(articlePath(post.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.seo.meta_description || post.excerpt,
        datePublished: post.published_at,
        articleSection: post.category.name,
        keywords: post.tags.length ? post.tags : undefined,
        author: { "@type": "Person", name: post.author },
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
        url: canonical,
        ...(post.cover_image ? { image: [post.cover_image] } : {}),
        publisher: {
          "@type": "Organization",
          name: blogArticleContent.seo.siteName,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: blogArticleContent.breadcrumb.home,
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: blogArticleContent.breadcrumb.blog,
            item: absoluteUrl("/blog"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.category.name,
            item: absoluteUrl(
              `/blog/category/${encodeURIComponent(post.category.slug)}`,
            ),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: post.title,
            item: canonical,
          },
        ],
      },
    ],
  };

  return (
    <main dir="rtl" className="overflow-x-clip pb-16 md:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AboutContainer className="pt-6 md:pt-8">
        <BlogBreadcrumb category={post.category} title={post.title} />
        <div className="mx-auto mt-8 max-w-7xl">
          <ArticleHeader post={post} />
          <ArticleCover post={post} />
          <div className="mt-8 grid min-w-0 gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_250px] lg:items-start lg:gap-12 xl:grid-cols-[minmax(0,1fr)_280px]">
            <div className="lg:col-start-2 lg:row-start-1">
              <ArticleToc headings={headings} />
            </div>
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <ArticleBody html={post.content_html} />
              <ArticleFooter post={post} />
            </div>
          </div>
          <RelatedArticles posts={relatedPosts} />
        </div>
      </AboutContainer>
    </main>
  );
}
