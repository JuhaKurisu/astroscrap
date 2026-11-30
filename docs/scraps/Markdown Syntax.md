Examples of Markdown syntax supported by [[Astroscrap]].

## Headings

```md
# Heading 1

## Heading 2

### Heading 3
```

# Heading 1

## Heading 2

### Heading 3

## Text

```md
**Bold**, _italic_, and ~~strikethrough~~.
```

**Bold**, _italic_, and ~~strikethrough~~.

## Links

```md
[Astro](https://astro.build)
[[Writing Notes]]
```

[Astro](https://astro.build)  
[[Writing Notes]]

## Lists

```md
- Apple
- Banana
  - Green banana

1. First
2. Second
```

- Apple
- Banana
  - Green banana

1. First
2. Second

## Task lists

```md
- [x] Done
- [ ] To do
```

- [x] Done
- [ ] To do

## Quotes

```md
> A quoted passage.
```

> A quoted passage.

## Code

````md
Use `inline code` in a sentence.

```js
console.log("Hello!");
```
````

Use `inline code` in a sentence.

```js
console.log("Hello!");
```

## Tables

```md
| Name   | Color  |
| ------ | ------ |
| Apple  | Red    |
| Banana | Yellow |
```

| Name   | Color  |
| ------ | ------ |
| Apple  | Red    |
| Banana | Yellow |

## Math

```md
Inline math: $E = mc^2$

$$
a^2 + b^2 = c^2
$$
```

Inline math: $E = mc^2$

$$
a^2 + b^2 = c^2
$$

## Alerts

```md
> [!NOTE]
> A note for the reader.
```

> [!NOTE]
> A note for the reader.

## Images

```md
![Astro](https://astro.build/favicon.svg)
```

![Astro](https://astro.build/favicon.svg)

## Named note links

```md
[[Writing Notes|How to write notes]]
```

[[Writing Notes|How to write notes]]

## Horizontal rules

```md
***
```

---

## Line breaks

End a line with two spaces to insert a line break.

```md
First line  
Second line
```

First line  
Second line

## Escaping punctuation

```md
\*This is not italic\*
```

\*This is not italic\*

## Alert types

```md
> [!TIP]
> A useful tip.

> [!IMPORTANT]
> Something important.

> [!WARNING]
> A warning.

> [!CAUTION]
> Proceed with care.
```

> [!TIP]
> A useful tip.

> [!IMPORTANT]
> Something important.

> [!WARNING]
> A warning.

> [!CAUTION]
> Proceed with care.

## Mermaid

````md
```mermaid
flowchart LR
  A[Write] --> B[Preview]
  B --> C[Publish]
```
````

```mermaid
flowchart LR
  A[Write] --> B[Preview]
  B --> C[Publish]
```
