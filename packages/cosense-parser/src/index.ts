export type Inline =
  | { type: "text" | "code" | "math" | "hashtag"; value: string }
  | {
      type: "pageLink" | "icon";
      page: string;
      project?: string;
      repeat?: number;
    }
  | { type: "url" | "media"; url: string; label?: string; href?: string; fullWidth?: boolean }
  | { type: "decoration"; marks: string; children: Inline[] };

export type Block = { indent: string } & (
  | { type: "line" | "quote"; children: Inline[] }
  | { type: "command"; prompt: "$" | "%"; value: string }
  | { type: "codeBlock"; name: string; lines: string[] }
  | { type: "table"; name: string; rows: Inline[][][] }
);

export interface Document {
  type: "document";
  children: Block[];
}

const decoration = /^([!"#%&'()*+,./{|}<>_=~:-]+)\s/u;
const external = /(?:https?:\/\/|ftp:\/\/|mailto:)[^\s<>[\]]+/iy;
const hashtag = /#[^\s[\]`#]+/uy;
const image = /\.(?:png|jpe?g|gif|webp|svg|avif)(?:[?#]|$)|\/\/(?:i\.)?gyazo\.com\//i;
const projectLink = /\/[^\s/[\]`]+(?:\/[^\s[\]`]+)?/uy;
const media =
  /(?:\.(?:png|jpe?g|gif|webp|svg|avif|mp4|webm|mp3|ogg)(?:[?#]|$)|\/\/(?:gyazo\.com|(?:www\.)?youtube\.com|youtu\.be|(?:www\.)?vimeo\.com|(?:www\.)?slideshare\.net)\/)/i;

function pageNode(value: string): Inline {
  const icon = /\.icon(?:\*(\d+)|\**)$/.exec(value);
  const target = icon ? value.slice(0, icon.index) : value;
  const slash = target.startsWith("/") ? target.indexOf("/", 1) : -1;
  const project = target.startsWith("/")
    ? target.slice(1, slash < 0 ? undefined : slash)
    : undefined;
  const page = project !== undefined ? (slash < 0 ? "" : target.slice(slash + 1)) : target;
  return icon
    ? { type: "icon", page, project, repeat: icon[1] ? Number(icon[1]) : icon[0].length - 4 }
    : { type: "pageLink", page, project };
}

export function parseInline(source: string): Inline[] {
  const pairs = new Map<number, number>();
  const brackets: number[] = [];
  const containsBracket = new Set<number>();
  const ticks: number[] = [];
  for (let i = 0, backslashes = 0; i < source.length; i++) {
    if (source[i] === "`" && backslashes % 2 === 0) ticks.push(i);
    backslashes = source[i] === "\\" ? backslashes + 1 : 0;
  }
  for (let i = 0, tick = 0; i < source.length; i++) {
    if (i === ticks[tick] && tick + 1 < ticks.length) {
      const end = ticks[tick + 1];
      pairs.set(i, end);
      i = end;
      tick += 2;
    } else if (source[i] === "[") {
      if (brackets.length) containsBracket.add(brackets[brackets.length - 1]);
      brackets.push(i);
    } else if (source[i] === "]" && brackets.length) {
      pairs.set(brackets.pop()!, i);
    }
  }

  const root: Inline[] = [];
  const frames = [{ children: root, end: source.length, after: source.length }];
  let start = 0;
  for (let i = 0; i <= source.length;) {
    const frame = frames[frames.length - 1];
    if (i === frame.end) {
      if (start < i) frame.children.push({ type: "text", value: source.slice(start, i) });
      frames.pop();
      if (!frames.length) break;
      start = i = frame.after;
      continue;
    }
    let node: Inline | undefined;
    let next = i + 1;
    let nestedEnd: number | undefined;
    const end = pairs.get(i);
    if (end !== undefined && end < frame.end) {
      if (source[i] === "`") {
        node = { type: "code", value: source.slice(i + 1, end).replace(/\\`/g, "`") };
      } else if (source.startsWith("[$ ", i)) {
        node = { type: "math", value: source.slice(i + 3, end) };
      } else {
        const bold = source[i + 1] === "[" && pairs.get(i + 1) === end - 1;
        let markerEnd = i + 1;
        while (markerEnd < end && /[!"#%&'()*+,./{|}<>_=~:-]/.test(source[markerEnd])) markerEnd++;
        const prefix = decoration.exec(source.slice(i + 1, Math.min(markerEnd + 1, end)));
        const innerEnd = end - 1;
        if (bold && /^[hH]/.test(source[i + 2])) {
          external.lastIndex = i + 2;
          const match = external.exec(source);
          if (match && external.lastIndex === innerEnd && media.test(match[0])) {
            node = { type: "media", url: match[0], fullWidth: true };
          }
        }
        if (node) {
          next = end + 1;
        } else if (bold || prefix) {
          node = {
            type: "decoration",
            marks: bold ? "*" : prefix![1],
            children: [],
          };
          nestedEnd = bold ? end - 1 : end;
          next = bold ? i + 2 : markerEnd + 1;
        } else if (end > i + 1 && !containsBracket.has(i)) {
          const value = source.slice(i + 1, end);
          const match =
            /^(https?:\/\/\S+|ftp:\/\/\S+|mailto:\S+)(?:\s+(.+))?$|^(.+?)\s+((?:https?:\/\/|ftp:\/\/|mailto:)\S+)$/i.exec(
              value,
            );
          if (match) {
            const url = match[1] ?? match[4];
            const label = match[2] ?? match[3];
            const otherUrl = label && /^https?:\/\/\S+$/i.test(label) ? label : undefined;
            if (otherUrl && image.test(url) !== image.test(otherUrl)) {
              node = image.test(url)
                ? { type: "media", url, href: otherUrl }
                : { type: "media", url: otherUrl, href: url };
            } else {
              node = { type: media.test(url) ? "media" : "url", url, label };
            }
          } else {
            node = pageNode(value);
          }
        }
      }
      if (node && nestedEnd === undefined) next = end + 1;
    } else if (i === 0 || /[\s(]/.test(source[i - 1])) {
      const pattern = source[i] === "#" ? hashtag : source[i] === "/" ? projectLink : external;
      if (source[i] === "#" || source[i] === "/" || /[hfm]/i.test(source[i])) {
        pattern.lastIndex = i;
        const match = pattern.exec(source);
        if (match && pattern.lastIndex <= frame.end) {
          node =
            source[i] === "#"
              ? { type: "hashtag", value: match[0].slice(1) }
              : source[i] === "/"
                ? pageNode(match[0])
                : { type: "url", url: match[0] };
          next = pattern.lastIndex;
        }
      }
    }
    if (node) {
      if (start < i) frame.children.push({ type: "text", value: source.slice(start, i) });
      frame.children.push(node);
      if (node.type === "decoration" && nestedEnd !== undefined) {
        frames.push({
          children: node.children,
          end: nestedEnd,
          after: end! + 1,
        });
      }
      start = next;
    }
    i = next;
  }
  return root;
}

export function parse(source: string): Document {
  const lines = source.split(/\r\n?|\n/);
  const children: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const indent = /^[ \t]*/.exec(lines[i])![0];
    const line = lines[i].slice(indent.length);
    const header = /^(code|table):(.+)$/.exec(line);
    if (header) {
      const body: string[] = [];
      while (
        lines[i + 1]?.startsWith(indent) &&
        /^[ \t]$/.test(lines[i + 1][indent.length] ?? "")
      ) {
        body.push(lines[++i].slice(indent.length + 1));
      }
      children.push(
        header[1] === "code"
          ? { type: "codeBlock", indent, name: header[2], lines: body }
          : {
              type: "table",
              indent,
              name: header[2],
              rows: body.map((row) => row.split("\t").map(parseInline)),
            },
      );
    } else if ((line[0] === "$" || line[0] === "%") && line[1] === " ") {
      children.push({
        type: "command",
        indent,
        prompt: line[0],
        value: line.slice(2),
      });
    } else {
      const quote = line.startsWith(">");
      children.push({
        type: quote ? "quote" : "line",
        indent,
        children: parseInline(quote ? line.slice(1).replace(/^ /, "") : line),
      });
    }
  }
  return { type: "document", children };
}
