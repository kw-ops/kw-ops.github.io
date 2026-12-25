import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds plain HTML files into `out/`, which GitHub Pages can host.
  output: "export",
  trailingSlash: true,
  // Set by the GitHub Pages workflow, e.g. "/my-repo". Empty for local development.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
