/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
    output: "export",

    // `wails dev` loads the app from wails://wails on macOS and Linux. Next.js
    // blocks dev requests from other origins unless they are listed here.
    allowedDevOrigins: ["wails"],
  
    // Optional: Change links `/me` -> `/me/` and emit `/me.html` -> `/me/index.html`
    // trailingSlash: true,
  
    // Optional: Prevent automatic `/me` -> `/me/`, instead preserve `href`
    // skipTrailingSlashRedirect: true,
  
    // Optional: Change the output directory `out` -> `dist`
    distDir: "dist",
    compress: false,
  };
  
  module.exports = nextConfig;
  