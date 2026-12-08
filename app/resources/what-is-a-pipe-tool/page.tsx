import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { JsonLd } from "../../lib/jsonLd";
import layoutStyles from "../resources.module.css";
import styles from "./article.module.css";

const TITLE = "What Is a Pipe Tool? Three Small Ends, One Clean Bowl";
const CANONICAL = "https://www.planets59.com/resources/what-is-a-pipe-tool";
const DESCRIPTION =
  "A pipe tool is about the length of a key, and anyone who owns a hand pipe ends up reaching for one.";

const ARTICLE_MARKDOWN = `# What Is a Pipe Tool? Three Small Ends, One Clean Bowl

Last checked: 2026-12-02

It's about the length of a key. It lives in a drawer, a pocket or the bottom of a stash box, and almost nobody explains it. Yet anyone who owns a hand pipe ends up reaching for one. So **what is a pipe tool**, what does each end do, and how do you use it without scratching or cracking your glass? Planets 59 keeps it reference-style: parts table, three uses, a do/don't list. Adults 19+ only. Gear talk only.

## What is a pipe tool?

A pipe tool is a small multi-tool, usually a tamper, a poker (pick) and a scoop, for packing, clearing and emptying a bowl. Wikipedia's entry on pipe tools names those three as the principal tools, and notes the most common combined version is a three-in-one folding tool.

| Part | Shape | Job |
|---|---|---|
| Tamper | Blunt, flat end | Presses ground flower level while packing |
| Poker (pick) | Narrow rod or pin | Clears the airway, loosens a tight pack |
| Scoop (reamer) | Flat, spoon- or dull-blade shape | Scrapes out ash and leftovers |

Variants you'll see:

- **Three-in-one folding tool.** All three ends on one hinge. The most common layout.
- **Folding knife-style tool.** Scoop and pick fold into a case; the blunt end tamps.
- **Nail-style tool.** Tamper at one end, scoop at the other. No pick.
- **Single tools.** A tamper or scoop on its own.

## What is a pipe poker for?

A pipe poker is for clearing blockages and loosening a pack that's too tight. It's the pin end of the tool. Thin, stiff, and pointed enough to get into small spaces.

Is / isn't:

- **Is** for clearing the airway between the bowl and the stem.
- **Is** for loosening flower that was pressed down too hard.
- **Is** for clearing a carb hole with build-up around it.
- **Isn't** for scraping the inside of a glass bowl. Wikipedia's entry notes the pick is sharp and can scratch a bowl, so it shouldn't be used for scraping. That's the scoop's job.
- **Isn't** a pry bar. Never lever it against glass.

## How do you use a pipe tool without cracking your glass?

You use a pipe tool on glass with light pressure, the right end for the job, and the piece fully cooled. Glass doesn't flex. Force is what cracks it.

Here's how to use a pipe tool, three jobs, step by step.

**1. Packing (tamper)**
1. Load ground flower loosely into the bowl.
2. Press the flat end down once, gently, to level the top.
3. Stop when the surface is even. A pack that's too tight blocks the draw.

Grind size matters here. Our guide on [how fine to grind weed](/resources/how-fine-to-grind-weed) covers it. The rest of the pack-a-bowl routine is a separate how-to; we're keeping this to the tool.

**2. Clearing a blockage (poker)**
1. Let the piece cool completely.
2. Hold the pipe by the stem, not the bowl.
3. Push the poker in gently from the bowl side. Wiggle; don't stab.
4. If it won't clear, stop. Soak and clean instead of forcing it.

Same for a carb: a light twist of the pin, not a jab.

**3. Emptying (scoop)**
1. Wait until the bowl is cool.
2. Tip the pipe over an ashtray.
3. Scrape loose ash out with the flat scoop end, from the edges inward.
4. Tap the pipe gently against your palm, never on a hard edge.

If your bowl uses a screen, the poker and scoop work around it the same way. Screens are their own topic.

## Pipe tool do's and don'ts

| Do | Don't |
|---|---|
| Wait for the glass to cool | Poke a hot bowl |
| Use the scoop for scraping | Scrape with the sharp pick |
| Use light, steady pressure | Pry, lever or stab |
| Wipe the tool after use | Leave sticky build-up on it |
| Store it closed or capped | Leave a sharp pick loose in a bag |

## How do you clean a pipe tool?

Wipe it down with a cloth after use and dry it fully before folding. Metal tools can hold heat, so let it cool if it touched a warm bowl. Store it with the pick folded away or capped, out of reach of children and pets.

## Pipe tool: quick answers

- **What is a pipe tool, in one line?** A small multi-tool for packing, clearing and emptying a bowl.
- **What is a pipe poker?** The pin end that clears the airway.
- **Can I scrape glass with the poker?** No. Use the scoop.
- **Do I need one?** Not strictly. It makes packing and cleaning easier.

## Planets 59

Now you know what is a pipe tool and how to use each end without stressing your glass. Questions about gear? Planets 59 is at 8500 Torbram Rd, Brampton, L6T 5C6. Adults 19+ only.

Bring government-issued photo ID.
`;

const ALLOWED_LINKS = ["/resources/how-fine-to-grind-weed"];

function assertArticle(markdown: string) {
  if (!markdown.startsWith("# " + TITLE + "\n")) {
    throw new Error("Article H1 does not match the title.");
  }
  if (!markdown.includes("Last checked: 2026-12-02")) {
    throw new Error("Last checked line is missing.");
  }
  if (DESCRIPTION.length > 155 || !DESCRIPTION.endsWith(".")) {
    throw new Error("Meta description must be one sentence of at most 155 characters.");
  }
  const blob = markdown + "\n" + TITLE + "\n" + DESCRIPTION;
  if (blob.includes("3.5") || blob.toLowerCase().includes("farmers link")) {
    throw new Error("Forbidden copy in the article.");
  }
  const links = [...markdown.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
  if (links.length !== ALLOWED_LINKS.length || links.some((href, index) => href !== ALLOWED_LINKS[index])) {
    throw new Error("Article links do not match the approved internal links.");
  }
}

assertArticle(ARTICLE_MARKDOWN);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  mainEntityOfPage: {
    "@type": "WebPage",
    url: CANONICAL,
  },
  url: CANONICAL,
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  author: { "@type": "Organization", name: "Planets 59" },
  publisher: { "@type": "Organization", name: "Planets 59" },
};

type Block =
  | { type: "h"; level: number; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; rows: string[][] };

function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    if (heading) {
      blocks.push({ type: "h", level: heading[1].length, text: heading[2] });
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].startsWith("|")) {
        const cells = lines[index].split("|").slice(1, -1).map((cell) => cell.trim());
        const separator = cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
        if (!separator) rows.push(cells);
        index += 1;
      }
      blocks.push({ type: "table", rows });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^[-*]\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }
    blocks.push({ type: "p", text: line });
    index += 1;
  }
  return blocks;
}

function inlineMarkdown(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let part = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(<strong key={`${keyPrefix}-s${part}`}>{token.slice(2, -2)}</strong>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (!link || !ALLOWED_LINKS.includes(link[2])) {
        throw new Error("Unexpected article link.");
      }
      nodes.push(
        <a key={`${keyPrefix}-a${part}`} href={link[2]}>
          {link[1]}
        </a>,
      );
    }
    last = match.index + token.length;
    part += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function ArticleBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => {
    const key = `block-${index}`;
    if (block.type === "h") {
      if (block.level === 1) return null;
      return <h2 key={key}>{inlineMarkdown(block.text, key)}</h2>;
    }
    if (block.type === "p") {
      return <p key={key}>{inlineMarkdown(block.text, key)}</p>;
    }
    if (block.type === "ul") {
      return (
        <ul key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{inlineMarkdown(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ul>
      );
    }
    if (block.type === "ol") {
      return (
        <ol key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{inlineMarkdown(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ol>
      );
    }
    const [header, ...rows] = block.rows;
    return (
      <div key={key} className={styles.tableWrap}>
        <table>
          {header ? (
            <thead>
              <tr>
                {header.map((cell, cellIndex) => (
                  <th key={`${key}-h${cellIndex}`} scope="col">
                    {inlineMarkdown(cell, `${key}-h${cellIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
          ) : null}
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={`${key}-r${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${key}-r${rowIndex}-c${cellIndex}`}>{inlineMarkdown(cell, `${key}-c${rowIndex}-${cellIndex}`)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });
}

export default function WhatIsAPipeToolPage() {
  const blocks = parseMarkdown(ARTICLE_MARKDOWN);
  const heading = blocks.find((block) => block.type === "h" && block.level === 1);
  if (!heading || heading.type !== "h" || heading.text !== TITLE) {
    throw new Error("Visible H1 does not match the title.");
  }
  return (
    <main className={layoutStyles.main}>
      <JsonLd data={articleJsonLd} />
      <Navbar />
      <section className={layoutStyles.hero}>
        <div className={layoutStyles.wrap}>
          <h1>{heading.text}</h1>
        </div>
      </section>
      <article className={styles.body}>
        <ArticleBlocks blocks={blocks.filter((block) => block !== heading)} />
      </article>
      <Footer />
    </main>
  );
}
