/**
 * Lexical Rich Text Utilities
 * 
 * Utilities for working with Payload's Lexical rich text format.
 */

interface LexicalNode {
  type: string;
  text?: string;
  children?: LexicalNode[];
  [key: string]: unknown;
}

interface LexicalContent {
  root?: {
    children?: LexicalNode[];
  };
}

/**
 * Extract plain text from Lexical rich text content
 */
export function extractText(content: LexicalContent | null | undefined): string {
  if (!content?.root?.children) return '';
  
  const extractFromNodes = (nodes: LexicalNode[]): string => {
    return nodes
      .map((node) => {
        if (node.text) return node.text;
        if (node.children) return extractFromNodes(node.children);
        return '';
      })
      .join(' ');
  };
  
  return extractFromNodes(content.root.children).trim();
}

/**
 * Extract an excerpt from Lexical content
 */
export function extractExcerpt(
  content: LexicalContent | string | null | undefined,
  maxLength: number = 200
): string {
  if (!content) return '';
  
  // If it's already a string, just truncate
  if (typeof content === 'string') {
    if (content.length <= maxLength) return content;
    return content.slice(0, maxLength).trim() + '...';
  }
  
  const text = extractText(content);
  
  if (text.length <= maxLength) return text;
  
  // Try to cut at a word boundary
  const truncated = text.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  if (lastSpace > maxLength * 0.8) {
    return truncated.slice(0, lastSpace).trim() + '...';
  }
  
  return truncated.trim() + '...';
}

/**
 * Check if Lexical content is empty
 */
export function isContentEmpty(content: LexicalContent | null | undefined): boolean {
  if (!content?.root?.children) return true;
  return extractText(content).length === 0;
}

/**
 * Get word count from Lexical content
 */
export function getWordCount(content: LexicalContent | null | undefined): number {
  const text = extractText(content);
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * Estimate reading time in minutes
 */
export function getReadingTime(
  content: LexicalContent | null | undefined,
  wordsPerMinute: number = 200
): number {
  const wordCount = getWordCount(content);
  return Math.ceil(wordCount / wordsPerMinute);
}
