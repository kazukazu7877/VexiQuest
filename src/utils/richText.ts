/**
 * Lightweight, dependency-free rich-text & Markdown parser + validator for VexiQuest.
 * Supports:
 * - Block structure: paragraphs (\n\n), headings (#-######), unordered lists (- / * ),
 *   ordered lists (1. ), blockquotes (> ), and single line breaks (\n).
 * - Inline formatting: ***bold italic***, ___bold italic___, **bold**, __bold__,
 *   *italic*, _italic_, `code`, and safe links [label](https://... | /...).
 * - Safe entity decoding (&amp;, &nbsp;, &quot;, &apos;, &#39;, &ndash;, &mdash;, etc.).
 * Never parses or executes raw HTML or javascript:/data: URLs.
 */

export type RichTextInlineNode =
  | { type: 'text'; value: string }
  | { type: 'bold'; children: RichTextInlineNode[] }
  | { type: 'italic'; children: RichTextInlineNode[] }
  | { type: 'code'; value: string }
  | { type: 'link'; label: RichTextInlineNode[]; href: string }
  | { type: 'break' };

export type RichTextBlockNode =
  | { type: 'paragraph'; children: RichTextInlineNode[] }
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; children: RichTextInlineNode[] }
  | { type: 'list'; ordered: boolean; items: RichTextInlineNode[][] }
  | { type: 'blockquote'; children: RichTextInlineNode[] };

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  nbsp: '\u00A0',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  deg: '°',
  times: '×',
  divide: '÷',
  copy: '©',
  reg: '®',
  trade: '™',
};

export function decodeSafeEntities(text: string): string {
  if (!text.includes('&')) return text;
  return text.replace(/&([a-zA-Z]+|#\d+|#x[0-9a-fA-F]+);/g, (full, entity: string) => {
    if (entity.startsWith('#x') || entity.startsWith('#X')) {
      const cp = Number.parseInt(entity.slice(2), 16);
      if (Number.isFinite(cp) && cp >= 32 && cp <= 0x10ffff && (cp < 0xd800 || cp > 0xdfff)) {
        return String.fromCodePoint(cp);
      }
      return full;
    }
    if (entity.startsWith('#')) {
      const cp = Number.parseInt(entity.slice(1), 10);
      if (Number.isFinite(cp) && cp >= 32 && cp <= 0x10ffff && (cp < 0xd800 || cp > 0xdfff)) {
        return String.fromCodePoint(cp);
      }
      return full;
    }
    const mapped = NAMED_ENTITIES[entity.toLowerCase()];
    return mapped ?? full;
  });
}

export function isSafeRichTextUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (/^https?:\/\/[^\s<>"]+$/i.test(trimmed)) return trimmed;
  if (/^\/(?!\/)[^\s<>"]*$/.test(trimmed)) return trimmed;
  return null;
}

function isWordChar(ch: string | undefined): boolean {
  return Boolean(ch && /[\p{L}\p{N}]/u.test(ch));
}

function findClosingDelimiter(
  input: string,
  from: number,
  delim: '***' | '___' | '**' | '__' | '*' | '_',
): number {
  const len = delim.length;
  for (let i = from; i <= input.length - len; i++) {
    if (input[i] === '\\' && i + 1 < input.length) {
      i++;
      continue;
    }
    if (!input.startsWith(delim, i)) continue;

    // Closing emphasis cannot follow whitespace directly
    const prev = input[i - 1];
    if (!prev || /\s/.test(prev)) continue;

    // For double delimiters (** / __), avoid consuming a triple opener/closer partially unless remaining length works
    if (len === 1) {
      // Single delimiter must NOT match inside ** or __
      if (input[i + 1] === delim || input[i - 1] === delim) continue;
      // Word-boundary guard for single underscore (avoid variable/identifier underscores like foo_bar_baz)
      if (delim === '_' && isWordChar(input[i + 1])) continue;
    }
    return i;
  }
  return -1;
}

export function parseInlineRichText(rawInput: string, depth = 0): RichTextInlineNode[] {
  const input = decodeSafeEntities(rawInput);
  if (!input) return [];
  if (depth > 4) return [{ type: 'text', value: input }];

  const nodes: RichTextInlineNode[] = [];
  let textBuf = '';
  const flushText = () => {
    if (textBuf) {
      nodes.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  let i = 0;
  while (i < input.length) {
    const ch = input[i];

    // Line break inside inline text
    if (ch === '\n') {
      flushText();
      nodes.push({ type: 'break' });
      i++;
      continue;
    }

    // Backslash escape for literal punctuation
    if (ch === '\\' && i + 1 < input.length && /[*_`[\]\\<>]/.test(input[i + 1])) {
      textBuf += input[i + 1];
      i += 2;
      continue;
    }

    // Inline code `...`
    if (ch === '`') {
      const closeIdx = input.indexOf('`', i + 1);
      if (closeIdx > i + 1) {
        flushText();
        nodes.push({ type: 'code', value: input.slice(i + 1, closeIdx) });
        i = closeIdx + 1;
        continue;
      }
    }

    // Safe Markdown links [label](url)
    if (ch === '[') {
      const closeBracket = input.indexOf(']', i + 1);
      if (closeBracket > i + 1 && input[closeBracket + 1] === '(') {
        const closeParen = input.indexOf(')', closeBracket + 2);
        if (closeParen > closeBracket + 2) {
          const labelRaw = input.slice(i + 1, closeBracket);
          const urlRaw = input.slice(closeBracket + 2, closeParen);
          const safeUrl = isSafeRichTextUrl(urlRaw);
          flushText();
          if (safeUrl) {
            nodes.push({
              type: 'link',
              label: parseInlineRichText(labelRaw, depth + 1),
              href: safeUrl,
            });
          } else {
            nodes.push(...parseInlineRichText(labelRaw, depth + 1));
          }
          i = closeParen + 1;
          continue;
        }
      }
    }

    // ***bold italic*** or ___bold italic___
    if (input.startsWith('***', i) || input.startsWith('___', i)) {
      const delim = input.slice(i, i + 3) as '***' | '___';
      const nextChar = input[i + 3];
      if (nextChar && !/\s/.test(nextChar) && !(delim === '___' && isWordChar(input[i - 1]))) {
        const closeIdx = findClosingDelimiter(input, i + 3, delim);
        if (closeIdx > i + 3) {
          flushText();
          nodes.push({
            type: 'bold',
            children: [
              {
                type: 'italic',
                children: parseInlineRichText(input.slice(i + 3, closeIdx), depth + 1),
              },
            ],
          });
          i = closeIdx + 3;
          continue;
        }
      }
    }

    // **bold** or __bold__
    if (input.startsWith('**', i) || input.startsWith('__', i)) {
      const delim = input.slice(i, i + 2) as '**' | '__';
      const nextChar = input[i + 2];
      // Avoid grabbing leading ** inside ***foo** *bar* unless balanced; look ahead carefully:
      // Note: patterns like `**1570s *Prinsenvlag***` open with ** and close with * followed by ** (`***`).
      if (nextChar && !/\s/.test(nextChar) && !(delim === '__' && isWordChar(input[i - 1]))) {
        // First look for an exact non-whitespace closing delimiter `delim`
        let closeIdx = -1;
        for (let scan = i + 2; scan <= input.length - 2; scan++) {
          if (!input.startsWith(delim, scan)) continue;
          const prev = input[scan - 1];
          if (!prev || /\s/.test(prev)) continue;
          // If this is `***` at the end (e.g. `**1570s *Prinsenvlag***`), the inner `*` closes first,
          // and the trailing `**` closes the outer bold! So `scan + 1` works when triple ends a bold+italic tail.
          if (delim === '**' && input.startsWith('***', scan)) {
            closeIdx = scan + 1;
          } else {
            closeIdx = scan;
          }
          break;
        }
        if (closeIdx > i + 2) {
          flushText();
          nodes.push({
            type: 'bold',
            children: parseInlineRichText(input.slice(i + 2, closeIdx), depth + 1),
          });
          i = closeIdx + 2;
          continue;
        }
      }
    }

    // *italic* or _italic_
    if ((ch === '*' || ch === '_') && input[i + 1] !== ch) {
      const delim = ch as '*' | '_';
      const nextChar = input[i + 1];
      if (nextChar && !/\s/.test(nextChar) && !(delim === '_' && isWordChar(input[i - 1]))) {
        const closeIdx = findClosingDelimiter(input, i + 1, delim);
        if (closeIdx > i + 1) {
          flushText();
          nodes.push({
            type: 'italic',
            children: parseInlineRichText(input.slice(i + 1, closeIdx), depth + 1),
          });
          i = closeIdx + 1;
          continue;
        }
      }
    }

    textBuf += ch;
    i++;
  }

  flushText();
  return mergeAdjacentTextNodes(nodes);
}

function mergeAdjacentTextNodes(nodes: RichTextInlineNode[]): RichTextInlineNode[] {
  const out: RichTextInlineNode[] = [];
  for (const node of nodes) {
    const prev = out[out.length - 1];
    if (node.type === 'text' && prev && prev.type === 'text') {
      prev.value += node.value;
    } else {
      out.push(node);
    }
  }
  return out;
}

export function parseRichTextBlocks(rawInput: string): RichTextBlockNode[] {
  const normalized = decodeSafeEntities(rawInput).replace(/\r\n?/g, '\n').trim();
  if (!normalized) return [];

  const lines = normalized.split('\n');
  const blocks: RichTextBlockNode[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Markdown heading (# Heading)
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = Math.min(6, Math.max(1, headingMatch[1].length)) as 1 | 2 | 3 | 4 | 5 | 6;
      blocks.push({
        type: 'heading',
        level,
        children: parseInlineRichText(headingMatch[2]),
      });
      i++;
      continue;
    }

    // Blockquote (> quote)
    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({
        type: 'blockquote',
        children: parseInlineRichText(quoteLines.join('\n')),
      });
      continue;
    }

    // Unordered list (- item or * item, making sure `*bold*` is not treated as a list item!)
    if (/^-\s+/.test(trimmed) || /^\*\s+/.test(trimmed)) {
      const items: RichTextInlineNode[][] = [];
      while (i < lines.length && (/^-\s+/.test(lines[i].trim()) || /^\*\s+/.test(lines[i].trim()))) {
        items.push(parseInlineRichText(lines[i].trim().replace(/^[-*]\s+/, '')));
        i++;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    // Ordered list (1. item)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: RichTextInlineNode[][] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(parseInlineRichText(lines[i].trim().replace(/^\d+\.\s+/, '')));
        i++;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    // Paragraph (consecutive non-blank non-block lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (
        !curTrim ||
        /^(#{1,6})\s+/.test(curTrim) ||
        /^>\s?/.test(curTrim) ||
        /^[-*]\s+/.test(curTrim) ||
        /^\d+\.\s+/.test(curTrim)
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({
        type: 'paragraph',
        children: parseInlineRichText(paraLines.join('\n')),
      });
    }
  }

  return blocks;
}

export function inlineNodesToPlainText(nodes: RichTextInlineNode[]): string {
  let acc = '';
  for (const node of nodes) {
    if (node.type === 'text' || node.type === 'code') {
      acc += node.value;
    } else if (node.type === 'break') {
      acc += '\n';
    } else if (node.type === 'bold' || node.type === 'italic') {
      acc += inlineNodesToPlainText(node.children);
    } else if (node.type === 'link') {
      acc += inlineNodesToPlainText(node.label);
    }
  }
  return acc;
}

export function stripRichTextToPlain(rawInput: string): string {
  const blocks = parseRichTextBlocks(rawInput);
  if (blocks.length === 0) return decodeSafeEntities(rawInput);
  return blocks
    .map((b) => {
      if (b.type === 'list') {
        return b.items.map((item) => inlineNodesToPlainText(item)).join(' • ');
      }
      return inlineNodesToPlainText(b.children);
    })
    .join('\n\n');
}

export interface FormattingArtifactFinding {
  kind: 'unmatched-bold' | 'unmatched-underscore-bold' | 'unmatched-code' | 'raw-html' | 'residual-markdown' | 'unencoded-entity';
  snippet: string;
}

/**
 * Inspects rendered plain text (after rich-text parsing) for any leftover
 * malformed Markdown markers, unclosed wrappers, or raw HTML artifacts.
 */
export function auditRichTextArtifacts(rawInput: string): FormattingArtifactFinding[] {
  const findings: FormattingArtifactFinding[] = [];
  const plain = stripRichTextToPlain(rawInput);

  if (plain.includes('**')) {
    findings.push({ kind: 'unmatched-bold', snippet: plain.slice(0, 140) });
  }
  if (plain.includes('__')) {
    findings.push({ kind: 'unmatched-underscore-bold', snippet: plain.slice(0, 140) });
  }
  if (plain.includes('`')) {
    findings.push({ kind: 'unmatched-code', snippet: plain.slice(0, 140) });
  }
  // Any literal remaining paired *italic* inside rendered plain text means parser failed to match it
  if (/(^|[^\w*])\*[^*\s][^*]*?\*(?=[^\w*]|$)/.test(plain)) {
    findings.push({ kind: 'residual-markdown', snippet: plain.slice(0, 140) });
  }
  if (/<\/?[a-zA-Z][a-zA-Z0-9]*(\s[^>]*)?>/.test(plain)) {
    findings.push({ kind: 'raw-html', snippet: plain.slice(0, 140) });
  }
  if (/&(amp|nbsp|quot|apos|lt|gt|mdash|ndash|rsquo|lsquo|ldquo|rdquo);/i.test(plain)) {
    findings.push({ kind: 'unencoded-entity', snippet: plain.slice(0, 140) });
  }

  return findings;
}
