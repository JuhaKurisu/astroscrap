import { defineCollection } from "astro:content";
import { scrapLoader } from "astroscrap";

export const collections = {
  notes: defineCollection({ loader: scrapLoader() }),
};
