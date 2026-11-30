import { getCollection } from "astro:content";
import { isNoteVisibility } from "./visibility";

export async function getNotes() {
  const notes = await getCollection("notes");
  for (const note of notes) {
    const visibility = note.data.visibility;
    if (visibility !== undefined && !isNoteVisibility(visibility)) {
      throw new Error(`Invalid visibility for ${note.id}. Use public, unlisted, or private.`);
    }
  }
  return notes.sort((a, b) => a.id.localeCompare(b.id, "ja"));
}
