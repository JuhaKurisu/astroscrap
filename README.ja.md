# Astroscrap

[English](README.md) | 日本語

![hero](assets/hero.png)

Astroscrapは[Cosense(Scrapbox)](https://scrapbox.io/product)のような相互リンクによって構築されるサイトを作成するためのAstro Integrationです。

![screenshot](assets/screenshot.png)

## クイックスタート

[公式ドキュメント](https://docs.astro.build/ja/install-and-setup/)の指示に従い、Astroプロジェクトを作成します。

続いて、npmからパッケージをインストールします。

```sh
npm install astroscrap
```

インストールが完了したら、`astro.config.ts`および`content.config.ts`に以下を追加します。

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

これで準備は完了です！

ページは`scraps/`以下のMarkdownファイルとして扱われます。自由にページを追加していきましょう。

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

各ページはwikilink記法で相互に繋ぐことができます。

```md
<!-- Foo.md -->

# Foo

This is [[Bar]].
```

devサーバーの起動やビルドは通常通り`npm run dev`や`npm run build`で行うことが可能です。

## ドキュメント

詳細については、Astroscrapで作成された[ドキュメントサイト](https://astroscrap.nuskey8.workers.dev)を参照してください。

## ライセンス

Astroscrapは[MIT License](LICENSE)の下で公開されています。サードパーティのアセットについては[Third Party Notices](THIRD_PARTY_NOTICES.md)を参照してください。
