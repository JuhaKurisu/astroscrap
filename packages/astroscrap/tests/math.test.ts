import { unified } from "@astrojs/markdown-remark";
import { expect, test } from "vite-plus/test";
import { markdownConfig } from "../src/lib/markdown";

test("renders inline and display Markdown math while preserving code", async () => {
  const config = {
    root: new URL("../../../docs/", import.meta.url),
    base: "/",
    markdown: { processor: unified(), shikiConfig: {} },
  };
  const { processor } = markdownConfig(
    config as never,
    "scraps",
    (id) => id,
    (id) => id,
  );
  const renderer = await processor!.createRenderer({});
  const { code } = await renderer.render("Inline $x^2$\n\n$$\nx+y\n$$\n\n`$not math$`");
  expect(code).toContain('class="katex"');
  expect(code).toContain('class="katex-display"');
  expect(code).toContain("<code>$not math$</code>");
});
