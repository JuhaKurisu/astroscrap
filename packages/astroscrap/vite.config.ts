import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: ["src/index.ts"],
    dts: false,
    outDir: "dist/lib",
    copy: [
      { from: ["../../LICENSE", "../../README.md", "../../THIRD_PARTY_NOTICES.md"], to: "." },
      {
        from: [
          "../../assets/hero.png",
          "../../assets/screenshot.png",
          "../../assets/favicon.svg",
          "../../assets/icon.svg",
        ],
        to: "assets",
      },
    ],
  },
});
