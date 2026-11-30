import type { Parent } from 'unist';

/**
 * Превращает директивы `:::tip Заголовок` … `:::` в элементы `<callout kind title>`.
 * Заголовок — первая строка после `:::имя` (или форма `:::имя[Заголовок]`).
 */

export const CALLOUT_KINDS = new Set(['tip', 'note', 'warning', 'task', 'definition']);

interface Node {
  type: string;
  name?: string;
  value?: string;
  data?: Record<string, unknown>;
  children?: Node[];
}

const TITLE_MAX = 60;

const textOf = (node: Node): string =>
  node.type === 'text' || node.type === 'inlineCode' ? (node.value ?? '') : (node.children ?? []).map(textOf).join('');

const isPlain = (node: Node): boolean =>
  node.children?.every((child) => child.type === 'text' || child.type === 'inlineCode') ?? false;

/** Достаёт заголовок из первого абзаца и убирает его из тела. */
function takeTitle(directive: Node): string | undefined {
  const first = directive.children?.[0];
  if (!first || first.type !== 'paragraph') return undefined;
  const data = first.data as Record<string, unknown> | undefined;
  // :::tip[Заголовок]
  if (data?.directiveLabel === true) {
    directive.children?.shift();
    return textOf(first).trim() || undefined;
  }
  if (!isPlain(first)) return undefined;
  const lead = first.children?.[0];
  const value = lead?.value ?? '';
  const newline = value.indexOf('\n');
  // `:::tip Заголовок` и дальше с новой строки — тело.
  if (newline >= 0) {
    const title = value.slice(0, newline).trim();
    if (title.length > 0 && title.length <= TITLE_MAX) {
      lead!.value = value.slice(newline + 1).replace(/^\n+/, '');
      if (!lead!.value.trim()) directive.children?.shift();
      return title;
    }
    return undefined;
  }
  // Заголовок отдельным абзацем, тело — следующие абзацы.
  const title = value.trim();
  if (title.length > 0 && title.length <= TITLE_MAX && (directive.children?.length ?? 0) > 1) {
    directive.children!.shift();
    return title;
  }
  return undefined;
}

export function remarkCallouts() {
  return (tree: Parent) => {
    const walk = (branch: Node) => {
      for (const child of branch.children ?? []) {
        const directive = child as Node;
        if ((directive.type === 'containerDirective' || directive.type === 'leafDirective') && directive.name && CALLOUT_KINDS.has(directive.name)) {
          const title = takeTitle(directive);
          directive.data = { ...(directive.data ?? {}), hName: 'callout', hProperties: { kind: directive.name, title } };
        }
        if (directive.children) walk(directive);
      }
    };
    walk(tree as unknown as Node);
  };
}
