/**
 * A deliberately tiny Markdown renderer for the cards: headings, paragraphs,
 * quotes, lists, task lists, tables, code blocks, inline code, bold, italics
 * and links. Enough for cartes/*.md, no dependency.
 */

function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderInline(text: string): string {
  const codeSpans: string[] = [];
  const withoutCode = text.replace(/`([^`]+)`/g, (_, code: string) => {
    codeSpans.push(`<code>${escapeHtml(code)}</code>`);
    return `\uE000${codeSpans.length - 1}\uE000`;
  });
  return escapeHtml(withoutCode)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(\S(?:[^*]*\S)?)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    .replace(/(^|\s)(https?:\/\/[^\s<]+[^\s<.,;:!?])/g, '$1<a href="$2" target="_blank" rel="noreferrer">$2</a>')
    .replace(/\uE000(\d+)\uE000/g, (_, index: string) => codeSpans[Number(index)] ?? "");
}

/**
 * Renders Markdown to HTML. Task items get a `data-task` index so the page can
 * remember which criteria were ticked.
 */
export function renderMarkdown(markdown: string, tickedTasks: ReadonlySet<number>): string {
  const lines = markdown.split("\n");
  const html: string[] = [];
  let taskIndex = 0;
  let lineIndex = 0;

  const peek = () => lines[lineIndex];

  while (lineIndex < lines.length) {
    const line = peek() ?? "";

    if (line.trim() === "") {
      lineIndex += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const code: string[] = [];
      lineIndex += 1;
      while (lineIndex < lines.length && !(peek() ?? "").startsWith("```")) {
        code.push(peek() ?? "");
        lineIndex += 1;
      }
      lineIndex += 1;
      html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading?.[1] !== undefined && heading[2] !== undefined) {
      const level = heading[1].length + 1;
      html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      lineIndex += 1;
      continue;
    }

    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (lineIndex < lines.length && (peek() ?? "").startsWith(">")) {
        quote.push((peek() ?? "").replace(/^>\s?/, ""));
        lineIndex += 1;
      }
      html.push(`<blockquote>${renderInline(quote.join(" "))}</blockquote>`);
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (lineIndex < lines.length && (peek() ?? "").startsWith("|")) {
        const cells = (peek() ?? "").split("|").slice(1, -1).map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-+:?$/.test(cell))) rows.push(cells);
        lineIndex += 1;
      }
      const [header = [], ...body] = rows;
      html.push(
        `<table><thead><tr>${header.map((cell) => `<th>${renderInline(cell)}</th>`).join("")}</tr></thead>` +
          `<tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
      );
      continue;
    }

    const listMarker = /^(\s*)([-*]|\d+\.)\s+/;
    if (listMarker.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (lineIndex < lines.length && listMarker.test(peek() ?? "")) {
        const text = (peek() ?? "").replace(listMarker, "");
        const task = /^\[( |x)\]\s+(.*)$/.exec(text);
        if (task?.[2] !== undefined) {
          const checked = tickedTasks.has(taskIndex) ? " checked" : "";
          items.push(
            `<li class="task"><label><input type="checkbox" data-task="${taskIndex}"${checked}> <span>${renderInline(task[2])}</span></label></li>`,
          );
          taskIndex += 1;
        } else {
          items.push(`<li>${renderInline(text)}</li>`);
        }
        lineIndex += 1;
      }
      const tag = ordered ? "ol" : "ul";
      html.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }

    const paragraph: string[] = [];
    while (lineIndex < lines.length && (peek() ?? "").trim() !== "" && !/^(#|>|\||```|\s*([-*]|\d+\.)\s)/.test(peek() ?? "")) {
      paragraph.push(peek() ?? "");
      lineIndex += 1;
    }
    html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
  }

  return html.join("\n");
}
