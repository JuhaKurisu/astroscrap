# Astroscrap

English | [日本語](README.ja.md)

![hero](assets/hero.png)

Astroscrap is an Astro integration for creating sites built with bidirectional links, similar to [Cosense (Scrapbox)](https://scrapbox.io/product).

![screenshot](assets/screenshot.png)

## Quick Start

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

Pages are treated as Markdown files under `scraps/`. Feel free to add new pages.

```text
.
├── node_modules
├── scraps
│   ├── Foo.md
│   └── Bar.md
├── src
│   └── content.config.ts
├── astro.config.ts
├── package.json
└── tsconfig.json
```

Pages can be linked to each other using wikilink notation.

```md
<!-- Foo.md -->

# Foo

This is [[Bar]].
```

You can start the development server or build the project as usual using `npm run dev` or `npm run build`.

## Documentation

For more details, please refer to the [documentation site](https://astroscrap.nuskey8.workers.dev) created with Astroscrap.

## License

Astroscrap is available under the [MIT License](LICENSE). See [Third Party Notices](THIRD_PARTY_NOTICES.md) for third-party assets.
