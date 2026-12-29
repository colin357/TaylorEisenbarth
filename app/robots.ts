import type { MetadataRoute } from "next";

// AI search and assistant crawlers are named so nobody blocks them by accident later.
const bots = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Perplexity-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Google-Extended", "Applebot-Extended", "Bingbot", "Googlebot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: bots, allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: "https://taylorhomeloans.com/sitemap.xml",
  };
}
