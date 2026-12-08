// The CMS and the Svelte reader share this serializable content contract.
export interface RichTextNode {
  type: string;
  version?: number;
  children?: RichTextNode[];
  text?: string;
  format?: number | string;
  tag?: string;
  listType?: string;
  start?: number;
  checked?: boolean;
  fields?: Record<string, unknown>;
  relationTo?: string;
  value?: unknown;
  [key: string]: unknown;
}
export interface RichTextDocument { root: RichTextNode; }
export interface EditionContent {
  id: number;
  live?: boolean;
  mode?: 'preview' | 'publication';
  publication: { id: number; name: string; headline: string; slug?: string; brandColor?: string; logoUrl?: string };
  startDate: string;
  endDate: string;
  articles: {
    id: string;
    title: string;
    body: RichTextDocument;
    imageUrl?: string;
    imageAlt?: string;
    videoUrl?: string;
  }[];
}

export interface PublicDiscoverArticle {
  id: string;
  title: string;
  imageUrl?: string;
  videoUrl?: string;
  publication: { slug: string; name: string; brandColor?: string; logoUrl?: string };
}

// Keep the article being read when rows move, and follow a newly edited article.
export function articleToPreview(previous: EditionContent, next: EditionContent, currentId?: string) {
  const previousById = new Map(previous.articles.map(article => [article.id, article]));
  const changed = next.articles.find(article => JSON.stringify(previousById.get(article.id)) !== JSON.stringify(article));
  return changed?.id || next.articles.find(article => article.id === currentId)?.id || next.articles[0]?.id;
}

export function richTextText(node: RichTextNode): string {
  if (node.type === 'text') return node.text || '';
  const separator = ['root', 'list', 'table', 'tablerow'].includes(node.type) ? '\n\n' : '';
  return (node.children || []).map(richTextText).join(separator);
}

export function previewTextLength(length: number, ratio: number) {
  return Math.max(Math.ceil(length * .25), Math.floor(length * ratio));
}

// Keep the editor's structure and formatting when showing the paid preview.
export function richTextPreview(document: RichTextDocument, ratio = .4): RichTextDocument {
  const length = richTextText(document.root).replace(/\n/g, '').length;
  let remaining = Math.max(1, previewTextLength(length, ratio));
  function trim(node: RichTextNode): RichTextNode | null {
    if (remaining <= 0) return null;
    if (node.type === 'text') {
      const text = (node.text || '').slice(0, remaining);
      remaining -= text.length;
      return { ...node, text };
    }
    if (!node.children) return { ...node };
    return { ...node, children: node.children.map(trim).filter((child): child is RichTextNode => child !== null) };
  }
  return { root: trim(document.root) || { ...document.root, children: [] } };
}

export function editionNavigation(total: number) {
  const partner = total > 1 ? Math.ceil(total / 2) : -1;
  const last = Math.max(0, total - 1 + (partner >= 0 ? 1 : 0));
  return {
    partner, last,
    storyIndex: (position: number) => position > partner && partner >= 0 ? position - 1 : position,
    storyPosition: (index: number) => index >= partner && partner >= 0 ? index + 1 : index,
  };
}
