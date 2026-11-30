import { getNotes } from "../lib/notes";
import { noteUrl } from "../lib/paths";
import { isSearchableNote } from "../lib/visibility";

export async function GET() {
  const notes = (await getNotes()).filter((note) => isSearchableNote(note, import.meta.env.DEV));
  return Response.json(
    notes.map((note) => ({
      id: note.id,
      href: noteUrl(note.id, import.meta.env.BASE_URL),
      search: `${note.id} ${note.body ?? ""}`,
    })),
  );
}
