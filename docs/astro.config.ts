import { defineConfig } from "astro/config";
import astroscrap from "astroscrap";

const base = process.env.DOCS_BASE || "/";
const site = process.env.DOCS_SITE || "https://nuskey8.github.io";

export default defineConfig({
  site,
  base,
  integrations: [
    astroscrap({
      title: "Astroscrap",
      icon: "/images/icon.svg",
      author: "nuskey8",
      lang: "en",
      search: { placeholder: "Search documentation..." },
      header: {
        items: [
          {
            brand: "siGithub",
            label: "GitHub",
            url: "https://github.com/nuskey8",
          },
        ],
      },
    }),
  ],
});
