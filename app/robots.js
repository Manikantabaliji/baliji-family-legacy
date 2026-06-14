export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap:
      "https://manikantabaliji.github.io/baliji-family-legacy/sitemap.xml",
  };
}
