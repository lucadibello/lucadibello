// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: "https://lucadibello.ch",
  integrations: [react()],
  // Keep styles and scripts in files so the CSP can forbid inline code.
  build: { inlineStylesheets: "never" },
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
  security: {
    // Adds a policy to every page, with hashes for the few inline snippets Astro needs.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
        "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'", "https://www.googletagmanager.com"] },
    },
  },
  env: {
    schema: {
      MAIL_ADDRESS: envField.string({ context: "server", access: "public", optional: true }),
      GOOGLE_ANALYTICS_ID: envField.string({ context: "server", access: "public", optional: true }),
    },
  },
});
