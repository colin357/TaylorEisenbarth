import type { MetadataRoute } from "next";
import { readdirSync, existsSync } from "fs";
import { join } from "path";

const baseUrl = "https://taylorhomeloans.com";

// Every folder under app/articles with a page.tsx is listed automatically.
// Campaign pages (landing, landing2, coldplunge, poolparty) are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const dir = join(process.cwd(), "app", "articles");
  const articles = readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, "page.tsx")))
    .map((d) => d.name)
    .sort();
  const now = new Date();
  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...articles.map((slug) => ({
      url: `${baseUrl}/articles/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
