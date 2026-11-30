Create an Astro project by following the instructions in the [official documentation](https://docs.astro.build/en/install-and-setup/).

Next, install the package from npm.

```sh
npm install astroscrap
```

Once the installation is complete, add the following to `astro.config.ts` and `content.config.ts`.

```ts
// astro.config.ts
import { defineConfig } from "astro/config";
import astroscrap from "astroscrap";

export default defineConfig({
  integrations: [
    astroscrap({
      title: "My Scrap",
      author: "Your Name",
      lang: "en",
    }),
  ],
});
```

```ts
// content.config.ts
import { defineCollection } from "astro:content";
import { scrapLoader } from "astroscrap";

export const collections = {
  notes: defineCollection({ loader: scrapLoader() }),
};
```

You are now ready to go!

Next: [[Writing Notes]]
