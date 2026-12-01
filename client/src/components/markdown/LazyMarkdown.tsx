import { lazy, Suspense } from 'react';
import { t } from '../../lib/i18n';

const Markdown = lazy(() => import('./Markdown'));

interface Props {
  source: string;
  /** Ключ документа, под которым сохраняются отметки чекбоксов. */
  docKey: string;
}

/** Рендерер Markdown тяжёлый: загружается только на страницах с текстом уроков. */
export default function LazyMarkdown({ source, docKey }: Props) {
  return (
    <Suspense
      fallback={
        <div className="prose-skeleton" role="status" aria-label={t("Готовим текст урока")}>
          <span />
          <span />
          <span />
        </div>
      }
    >
      <Markdown source={source} docKey={docKey} />
    </Suspense>
  );
}
