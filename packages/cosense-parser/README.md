# @astroscrap/cosense-parser

Parse a Cosense page as a typed AST.

```ts
import { parse } from "@astroscrap/cosense-parser";

const document = parse("[[Hello]] [Another page]");
```

Astroscrap uses this parser for `.sb` and `.scb` notes by default.
