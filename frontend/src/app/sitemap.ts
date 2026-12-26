import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { shopCategories, productDetails } from "@/lib/mock-data";
import { getBlogSitemapData } from "@/lib/blog/api";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/shop", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/blog", priority: 0.8, changeFrequency: "daily" as const },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.5, changeFrequency: "monthly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories: blogCategories, posts } = await getBlogSitemapData();

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const shopCategoryPages: MetadataRoute.Sitemap = shopCategories.map(
    (category) => ({
      url: `${SITE_URL}/shop/category/${encodeURIComponent(category.slug)}`,
      changeFrequency: "weekly",
      priority: 0.7,
    }),
  );

  const productPages: MetadataRoute.Sitemap = productDetails.map((product) => ({
    url: `${SITE_URL}/shop/${encodeURIComponent(product.slug)}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogCategoryPages: MetadataRoute.Sitemap = blogCategories.map(
    (category) => ({
      url: `${SITE_URL}/blog/category/${encodeURIComponent(category.slug)}`,
      changeFrequency: "weekly",
      priority: 0.6,
    }),
  );

  const blogPostPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...shopCategoryPages,
    ...productPages,
    ...blogCategoryPages,
    ...blogPostPages,
  ];
}
