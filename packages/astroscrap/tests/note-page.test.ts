import { expect, test } from "vite-plus/test";
import { buildRelatedNoteProps } from "../src/lib/note-page";
import { buildRelatedNotes } from "../src/lib/related";

test("related page props resolve note entries and group indirect links by hub", () => {
  const graph = buildRelatedNotes([
    { id: "a", targets: ["b", "missing"] },
    { id: "b", targets: ["a", "c"] },
    { id: "c", targets: [] },
    { id: "incoming", targets: ["a"] },
  ]);
  const notesById = new Map(["a", "b", "c", "incoming"].map((id) => [id, { id }]));

  expect(buildRelatedNoteProps(graph, notesById, "a")).toEqual({
    directNotes: [{ id: "b" }, { id: "incoming" }],
    missingNotes: [],
    indirectGroups: [{ title: "b", href: "/b/", missing: false, notes: [{ id: "c" }] }],
  });

  const sparse = new Map([
    ["a", { id: "a" }],
    ["b", { id: "b" }],
  ]);
  expect(buildRelatedNoteProps(graph, sparse, "a")).toEqual({
    directNotes: [{ id: "b" }],
    missingNotes: ["incoming"],
    indirectGroups: [{ title: "b", href: "/b/", missing: false, notes: [] }],
  });

  expect(buildRelatedNoteProps(graph, notesById, "a", "/astroscrap").indirectGroups[0].href).toBe(
    "/astroscrap/b/",
  );
});
