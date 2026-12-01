import { useMemo, useState, type ReactNode } from 'react';
import ReactMarkdown, { type Components, type ExtraProps } from 'react-markdown';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import type { Element, ElementContent } from 'hast';
import { Icon, type IconName } from '../Icon';
import { isChecked, setCheck, useProgress } from '../../lib/progress';
import { slugify, taskIndex } from '../../lib/markdown';
import { remarkCallouts } from './remarkCallouts';
import './Markdown.css';
import { t } from '../../lib/i18n';

type HastProps = ExtraProps & { children?: ReactNode };

const remarkPlugins = [remarkGfm, remarkDirective, remarkCallouts];
const rehypePlugins = [
  [rehypeHighlight, { plainText: ['text', 'txt', 'plaintext', 'console', 'output'] }],
] as never;

const textOf = (node: ElementContent | undefined): string => {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (node.type === 'element') return node.children.map(textOf).join('');
  return '';
};

const classListOf = (node: Element | undefined): string[] =>
  node && Array.isArray(node.properties.className) ? (node.properties.className as string[]) : [];

const CALLOUT: Record<string, { icon: IconName; label: string }> = {
  tip: { icon: 'bulb', label: t('Совет') },
  note: { icon: 'info', label: t('Запомни') },
  warning: { icon: 'alert', label: t('Осторожно') },
  task: { icon: 'target', label: t('Потренируйтесь') },
  definition: { icon: 'book', label: t('Термин') },
};

interface CalloutProps {
  kind?: string;
  title?: string;
  children?: ReactNode;
}

function Callout({ kind, title, children }: CalloutProps) {
  const name = kind && CALLOUT[kind] ? kind : 'note';
  const meta = CALLOUT[name];
  return (
    <aside className={`callout callout--${name}`}>
      <span className="callout__icon" aria-hidden="true">
        <Icon name={meta.icon} size={20} />
      </span>
      <div className="callout__body">
        <p className="callout__title">{title || meta.label}</p>
        {children}
      </div>
    </aside>
  );
}

function CodeBlock({ node, children }: HastProps) {
  const [copied, setCopied] = useState(false);
  const code = node?.children.find((child): child is Element => child.type === 'element' && child.tagName === 'code');
  const className = classListOf(code);
  const lang = className.find((name) => name.startsWith('language-'))?.slice('language-'.length) ?? '';
  const meta = code?.data?.meta;
  const title = typeof meta === 'string' ? (/title="([^"]+)"/.exec(meta)?.[1] ?? '') : '';
  const text = textOf(code);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure className="code">
      <figcaption className="code__bar">
        <span className="code__title">{title || (lang ? t('код · {lang}', { lang }) : t('код'))}</span>
        <button type="button" className="code__copy" onClick={() => void copy()}>
          <Icon name={copied ? 'check' : 'copy'} size={15} />
          {copied ? t('Скопировано') : t('Копировать')}
        </button>
      </figcaption>
      <pre>
        <code className={className.join(' ')}>{children}</code>
      </pre>
    </figure>
  );
}

function Anchor({ href, children }: HastProps & { href?: string }) {
  if (/^https?:\/\//.test(href ?? '')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <Icon name="external" size={14} className="prose__link-icon" />
      </a>
    );
  }
  return <a href={href}>{children}</a>;
}

interface MarkdownProps {
  source: string;
  /** Ключ документа, под которым сохраняются отметки чекбоксов. */
  docKey: string;
}

export default function Markdown({ source, docKey }: MarkdownProps) {
  const progress = useProgress();
  const tasks = useMemo(() => taskIndex(source), [source]);

  // `callout` — нестандартный элемент из нашего remark-плагина, поэтому объект приводится к Components целиком.
  const components = useMemo(
    () =>
      ({
        pre: CodeBlock,
        callout: Callout,
        a: Anchor,
      table: ({ children }: HastProps) => (
        <div className="prose__table">
          <table>{children}</table>
        </div>
      ),
      h2: ({ node, children }: HastProps) => <h2 id={slugify(textOf(node))}>{children}</h2>,
      h3: ({ node, children }: HastProps) => <h3 id={slugify(textOf(node))}>{children}</h3>,
      li: ({ node, children }: HastProps) => {
        const line = node?.position?.start.line;
        const index = line === undefined ? undefined : tasks.get(line);
        if (!classListOf(node).includes('task-list-item') || index === undefined) return <li>{children}</li>;
        const id = `${docKey}-${index}`;
        const checked = isChecked(progress, docKey, index);
        const body = Array.isArray(children)
          ? children.filter((child) => !(typeof child === 'object' && child !== null && 'type' in child && (child as { type: unknown }).type === 'input'))
          : children;
        return (
          <li className="task">
            <input
              type="checkbox"
              className="task__check"
              id={id}
              checked={checked}
              onChange={(event) => setCheck(docKey, index, event.target.checked)}
            />
            <label className="task__label" htmlFor={id}>
              {body}
            </label>
          </li>
        );
      },
      }) as Components,
    [docKey, progress, tasks],
  );

  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={components}>
        {source}
      </ReactMarkdown>
    </div>
  );
}
