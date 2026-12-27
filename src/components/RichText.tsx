import React from 'react';
import {
  parseInlineRichText,
  parseRichTextBlocks,
  type RichTextBlockNode,
  type RichTextInlineNode,
} from '../utils/richText';

interface CharBudget {
  remaining: number;
}

function renderInlineNodes(
  nodes: RichTextInlineNode[],
  keyPrefix: string,
  budget?: CharBudget,
): React.ReactNode[] {
  const out: React.ReactNode[] = [];

  for (let i = 0; i < nodes.length; i++) {
    if (budget && budget.remaining <= 0) break;

    const node = nodes[i];
    const key = `${keyPrefix}-${i}`;

    if (node.type === 'text') {
      if (!budget) {
        out.push(node.value);
      } else {
        const take = node.value.slice(0, budget.remaining);
        budget.remaining -= take.length;
        if (take) out.push(take);
      }
      continue;
    }

    if (node.type === 'break') {
      if (budget) {
        if (budget.remaining <= 0) break;
        budget.remaining -= 1;
      }
      out.push(<br key={key} />);
      continue;
    }

    if (node.type === 'code') {
      let val = node.value;
      if (budget) {
        val = val.slice(0, budget.remaining);
        budget.remaining -= val.length;
      }
      if (val) {
        out.push(
          <code key={key} className="vq-rt-code">
            {val}
          </code>,
        );
      }
      continue;
    }

    if (node.type === 'bold') {
      const inner = renderInlineNodes(node.children, key, budget);
      if (inner.length > 0) {
        out.push(
          <strong key={key} className="vq-rt-bold">
            {inner}
          </strong>,
        );
      }
      continue;
    }

    if (node.type === 'italic') {
      const inner = renderInlineNodes(node.children, key, budget);
      if (inner.length > 0) {
        out.push(
          <em key={key} className="vq-rt-italic">
            {inner}
          </em>,
        );
      }
      continue;
    }

    if (node.type === 'link') {
      const inner = renderInlineNodes(node.label, key, budget);
      if (inner.length > 0) {
        const external = /^https?:\/\//i.test(node.href);
        out.push(
          <a
            key={key}
            href={node.href}
            className="vq-rt-link"
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {inner}
          </a>,
        );
      }
    }
  }

  return out;
}

function renderBlock(
  block: RichTextBlockNode,
  idx: number,
  budget?: CharBudget,
): React.ReactNode {
  const key = `b-${idx}`;

  if (block.type === 'heading') {
    const inner = renderInlineNodes(block.children, key, budget);
    const HeadingTag = (`h${Math.min(6, Math.max(2, block.level + 1))}` as
      | 'h2'
      | 'h3'
      | 'h4'
      | 'h5'
      | 'h6');
    return (
      <HeadingTag key={key} className={`vq-rt-heading vq-rt-h${block.level}`}>
        {inner}
      </HeadingTag>
    );
  }

  if (block.type === 'blockquote') {
    const inner = renderInlineNodes(block.children, key, budget);
    return (
      <blockquote key={key} className="vq-rt-quote">
        {inner}
      </blockquote>
    );
  }

  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag
        key={key}
        className={`vq-rt-list ${block.ordered ? 'vq-rt-ol' : 'vq-rt-ul'}`}
      >
        {block.items.map((itemNodes, itemIdx) => {
          if (budget && budget.remaining <= 0) return null;
          return <li key={`${key}-li-${itemIdx}`}>{renderInlineNodes(itemNodes, `${key}-${itemIdx}`, budget)}</li>;
        })}
      </ListTag>
    );
  }

  return (
    <p key={key} className="vq-rt-para">
      {renderInlineNodes(block.children, key, budget)}
    </p>
  );
}

export interface RichTextProps {
  text: string;
  /** Render only inline nodes (for wrapping inside an existing <p>, <li>, <span>, or heading) */
  inline?: boolean;
  /** Optional typewriter plain-character cap (excludes Markdown syntax tokens) */
  maxPlainChars?: number;
  className?: string;
}

export const RichText: React.FC<RichTextProps> = ({
  text,
  inline = false,
  maxPlainChars,
  className,
}) => {
  const budget: CharBudget | undefined =
    typeof maxPlainChars === 'number'
      ? { remaining: Math.max(0, maxPlainChars) }
      : undefined;

  if (inline) {
    const nodes = parseInlineRichText(text);
    const rendered = renderInlineNodes(nodes, 'rt', budget);
    return className ? <span className={className}>{rendered}</span> : <>{rendered}</>;
  }

  const blocks = parseRichTextBlocks(text);
  if (blocks.length === 0) return null;

  // Single simple paragraph avoids extra <p> wrapper when parent already provides typography container
  if (blocks.length === 1 && blocks[0].type === 'paragraph') {
    const rendered = renderInlineNodes(blocks[0].children, 'rt-p', budget);
    return className ? <span className={className}>{rendered}</span> : <>{rendered}</>;
  }

  const blockEls: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    if (budget && budget.remaining <= 0) break;
    blockEls.push(renderBlock(blocks[i], i, budget));
    if (budget && i < blocks.length - 1) {
      budget.remaining = Math.max(0, budget.remaining - 2);
    }
  }

  return <div className={className ? `vq-rt-blocks ${className}` : 'vq-rt-blocks'}>{blockEls}</div>;
};
