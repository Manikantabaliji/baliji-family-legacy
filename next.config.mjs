/** @type {import('next').NextConfig} */

// Repo name for GitHub Pages project site. The basePath/assetPrefix are only
// applied when building in the GitHub Actions Pages workflow (GITHUB_PAGES=true)
// so local `npm run dev` / `npm run build` keep working at the root.
const repo = "baliji-family-legacy";
const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  output: "export", // static HTML export for GitHub Pages
  reactStrictMode: true,
  trailingSlash: true, // each route -> folder/index.html (Pages friendly)
  basePath: isPages ? `/${repo}` : "",
  assetPrefix: isPages ? `/${repo}/` : "",
  images: {
    unoptimized: true, // required: GitHub Pages has no image optimizer
  },
};

export default nextConfig;
