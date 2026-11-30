import { expect, test } from "vite-plus/test";
import { parse, parseInline } from "../src/index";

test("parses indentation, literal code, tables, quotation and CLI", () => {
  const document = parse(
    "code:demo.ts\r\n \t[a]\r\ntable:Demo\r\n x\t[Page]\r\n> quote\r\n$ echo x",
  );
  expect(document.children).toMatchObject([
    { type: "codeBlock", name: "demo.ts", lines: ["\t[a]"] },
    {
      type: "table",
      rows: [[[{ type: "text", value: "x" }], [{ type: "pageLink", page: "Page" }]]],
    },
    { type: "quote", indent: "", children: [{ value: "quote" }] },
    { type: "command", prompt: "$", value: "echo x" },
  ]);
});

test("parses nested decoration and keeps adjacent text", () => {
  expect(parseInline("[* [/ [Page]]] tail")).toMatchObject([
    {
      type: "decoration",
      children: [{ type: "decoration", children: [{ type: "pageLink", page: "Page" }] }],
    },
    { type: "text", value: " tail" },
  ]);
});

test("recognizes project links, images, hashtags, mathematics and repeated icons", () => {
  const nodes = parseInline(
    "[/project/Page] [/project/Name.icon**] [https://a.test/a.png] #tag [$ x[0]]",
  );
  expect(nodes.filter((node) => node.type !== "text")).toMatchObject([
    { type: "pageLink", project: "project", page: "Page" },
    { type: "icon", project: "project", page: "Name", repeat: 3 },
    { type: "media", url: "https://a.test/a.png" },
    { type: "hashtag", value: "tag" },
    { type: "math", value: "x[0]" },
  ]);
});

test("handles malformed input and deeply nested markup without recursive parsing", () => {
  expect(parseInline("[open")).toEqual([{ type: "text", value: "[open" }]);
  expect(parseInline("[* ".repeat(10_000) + "x" + "]".repeat(10_000))[0].type).toBe("decoration");
});

test("parses official linked and full-width image forms and numeric icon counts", () => {
  expect(
    parseInline(
      "[[https://a.test/image.png]] [https://a.test https://a.test/image.png] [Page.icon*3] /project/Page",
    ).filter((node) => node.type !== "text"),
  ).toMatchObject([
    { type: "media", url: "https://a.test/image.png", fullWidth: true },
    { type: "media", url: "https://a.test/image.png", href: "https://a.test" },
    { type: "icon", page: "Page", repeat: 3 },
    { type: "pageLink", project: "project", page: "Page" },
  ]);
});

test("keeps escaped backticks inside inline code", () => {
  expect(parseInline("`\\``")).toEqual([{ type: "code", value: "`" }]);
  expect(parseInline("`function() { return \\`hello\\` }`")).toEqual([
    { type: "code", value: "function() { return `hello` }" },
  ]);
});
