import Image from "next/image";
import Link from "next/link";
import { landingContent as c } from "@/content/landing";
import { getLatestBlogPosts } from "@/lib/mock-data";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "./SectionHeading";
import { Container } from "@/components/shared/Container";


const nf = new Intl.NumberFormat("fa-IR");
const dateFmt = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
  timeZone: "Asia/Tehran",
});

export function LatestBlogSection() {
  const t = c.latestBlog;
  const posts = getLatestBlogPosts(3);

  return (
    <section aria-labelledby="blog-title" className="bg-card py-16 md:py-24">
      <Container className="px-5 md:px-8">
        <SectionHeading
          id="blog-title"
          title={t.heading}
          description={t.description}
          linkLabel={t.viewAllLabel}
          linkHref={t.viewAllHref}
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/blog/${encodeURIComponent(post.slug)}`}
                className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Card className="h-full gap-0 bg-background py-0 transition-shadow group-hover:shadow-sm">
                  <div className="relative aspect-[16/10] bg-muted">
                    {post.cover_image ? (
                      <Image
                        src={post.cover_image}
                        alt=""
                        fill
                        loading="lazy"
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                        {t.noImageLabel}
                      </span>
                    )}
                  </div>

                  <CardContent className="gap-3 p-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
                      <span className="rounded-full bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                        {post.category}
                      </span>
                      <time dateTime={post.published_at}>
                        {dateFmt.format(new Date(post.published_at))}
                      </time>
                      <span>
                        {nf.format(post.reading_time)} {t.readingTimeSuffix}
                      </span>
                    </div>

                    <CardTitle
                      role="heading"
                      aria-level={3}
                      className="text-lg font-semibold leading-8"
                    >
                      {post.title}
                    </CardTitle>

                    <p className="line-clamp-3 text-sm leading-7 text-muted-foreground">
                      {post.excerpt}
                    </p>

                    <span className="mt-1 text-sm font-medium underline-offset-8 group-hover:underline">
                      {t.readMoreLabel}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
