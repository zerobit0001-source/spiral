import { createElement, type ReactNode } from "react";

const ALLOWED_TAGS = new Set([
  "article", "section", "div", "p", "h2", "h3", "h4", "strong", "b", "em", "i",
  "u", "s", "blockquote", "ul", "ol", "li", "a", "img", "figure", "figcaption",
  "table", "thead", "tbody", "tr", "th", "td", "hr", "br", "code", "pre", "span",
]);
const VOID_TAGS = new Set(["img", "hr", "br"]);
const DROP_CONTENT_TAGS = new Set(["script", "style", "iframe", "object", "embed", "form", "svg", "math"]);
const ALLOWED_CLASSES = new Set([
  "blog", "blog-content", "blog-section", "blog-title", "blog-subtitle", "blog-heading",
  "blog-subheading", "blog-paragraph", "blog-image", "blog-quote", "blog-list", "blog-table",
  "blog-figure", "blog-caption", "blog-callout", "blog-lead", "text-center",
]);
const ALLOWED_ATTRIBUTES = new Set(["id", "class", "href", "src", "alt", "title", "width", "height", "colspan", "rowspan"]);

type SafeNode = { tag: string; attrs: Record<string, string>; children: Array<SafeNode | string> };

function safeUrl(value: string, image = false): string | null {
  const trimmed = value.trim();
  if (image) return /^https?:\/\//i.test(trimmed) || (trimmed.startsWith("/") && !trimmed.startsWith("//")) ? trimmed : null;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (image && trimmed.startsWith("data:image/")) return null;
  return null;
}

function parseAttributes(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  for (const match of raw.matchAll(pattern)) {
    const name = match[1].toLowerCase();
    if (!ALLOWED_ATTRIBUTES.has(name)) continue;
    const value = match[2] ?? match[3] ?? match[4] ?? "";
    if (name === "class") {
      const classes = value.split(/\s+/).filter((item) => ALLOWED_CLASSES.has(item));
      if (classes.length) attrs.className = classes.join(" ");
    } else if (name === "href" || name === "src") {
      const url = safeUrl(value, name === "src");
      if (url) attrs[name] = url;
    } else if (name === "id") {
      if (/^[\p{L}\p{N}_:-]+$/u.test(value)) attrs.id = value;
    } else if (["width", "height", "colspan", "rowspan"].includes(name)) {
      if (/^\d{1,4}$/.test(value)) attrs[name === "colspan" ? "colSpan" : name === "rowspan" ? "rowSpan" : name] = value;
    } else {
      attrs[name] = value.slice(0, 500);
    }
  }
  return attrs;
}

function parseSafeTree(html: string): SafeNode {
  const root: SafeNode = { tag: "root", attrs: {}, children: [] };
  const stack: SafeNode[] = [root];
  let dropping: string | null = null;
  const tokens = html.match(/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+|</g) ?? [];

  for (const token of tokens) {
    if (token.startsWith("<!--") || token.startsWith("<!")) continue;
    const closing = /^<\//.test(token);
    const tagMatch = token.match(/^<\/?\s*([a-zA-Z0-9-]+)/);
    if (!tagMatch) {
      if (!dropping) stack[stack.length - 1].children.push(token);
      continue;
    }
    const tag = tagMatch[1].toLowerCase();
    if (dropping) {
      if (closing && tag === dropping) dropping = null;
      continue;
    }
    if (DROP_CONTENT_TAGS.has(tag)) {
      if (!closing) dropping = tag;
      continue;
    }
    if (!ALLOWED_TAGS.has(tag)) continue;
    if (closing) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
      continue;
    }
    const attrsRaw = token.slice(tagMatch[0].length).replace(/\/?>$/, "");
    const attrs = parseAttributes(attrsRaw);
    if (tag === "img" && !attrs.src) continue;
    if (tag === "img" && attrs.alt === undefined) attrs.alt = "";
    const node: SafeNode = { tag, attrs, children: [] };
    stack[stack.length - 1].children.push(node);
    if (!VOID_TAGS.has(tag) && !/\/\s*>$/.test(token)) stack.push(node);
  }
  return root;
}

function toReact(node: SafeNode, key = "root"): ReactNode[] {
  return node.children.map((child, index) => {
    if (typeof child === "string") return child;
    const attrs = { ...child.attrs, key: `${key}-${index}` } as Record<string, unknown>;
    if (child.tag === "a") {
      attrs.rel = "noopener noreferrer";
      if (attrs.href && /^https?:/i.test(String(attrs.href))) attrs.target = "_blank";
    }
    if (child.tag === "img") {
      attrs.loading = "lazy";
      attrs.decoding = "async";
    }
    return createElement(child.tag, attrs, ...toReact(child, `${key}-${index}`));
  });
}

/** Renders only a conservative HTML allowlist; unsafe tags, attributes and URL schemes are discarded. */
function assignHeadingIds(tree: SafeNode): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  const textContent = (node: SafeNode): string => node.children.map((child) => typeof child === "string" ? child : textContent(child)).join("").replace(/\s+/g, " ").trim();
  const visit = (node: SafeNode) => {
    for (const child of node.children) {
      if (typeof child === "string") continue;
      if (child.tag === "h2" || child.tag === "h3") {
        const text = textContent(child);
        if (!text) continue;
        const base = child.attrs.id || text.toLocaleLowerCase("fa-IR").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || `section-${headings.length + 1}`;
        let id = base;
        let suffix = 2;
        while (headings.some((heading) => heading.id === id)) id = `${base}-${suffix++}`;
        child.attrs.id = id;
        headings.push({ id, text, level: child.tag === "h2" ? 2 : 3 });
      }
      visit(child);
    }
  };
  visit(tree);
  return headings;
}

export function SafeArticleHtml({ html }: { html: string }) {
  const tree = parseSafeTree(html);
  assignHeadingIds(tree);
  return <>{toReact(tree)}</>;
}

export interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function extractArticleHeadings(html: string): ArticleHeading[] {
  return assignHeadingIds(parseSafeTree(html));
}
