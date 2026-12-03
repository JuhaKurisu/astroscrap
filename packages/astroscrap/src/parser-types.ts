export interface NotePreview {
  excerpt?: string;
  video?: string;
  image?: { src: string; alt: string };
}

export interface ScrapRenderContext {
  noteLink(id: string): { id: string; href: string; missing: boolean };
}

export interface ScrapRenderResult {
  html: string;
  noteTargets?: string[];
  notePreview?: NotePreview;
}

export type ScrapParser = (
  source: string,
  context: ScrapRenderContext,
) => ScrapRenderResult | Promise<ScrapRenderResult>;
