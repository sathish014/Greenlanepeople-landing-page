// Public address of the site, for robots.txt, the sitemap and absolute metadata URLs.
// Set NEXT_PUBLIC_SITE_URL when deploying to another domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://greenlaneai.com").replace(/\/$/, "");
