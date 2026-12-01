import { useMemo } from 'react';
import { isUntranslated, t } from '../../lib/i18n';
import type { HomeworkSummary } from '../../../../shared/api';
import { Icon } from '../Icon';
import LazyMarkdown from '../markdown/LazyMarkdown';
import { DIFFICULTY_LABEL, formatMinutes, percent } from '../../lib/format';
import { countTasks } from '../../lib/markdown';
import { useProgress } from '../../lib/progress';

interface Props {
  homework: HomeworkSummary & { body: string };
  /** Ключ, под которым сохраняются отметки чекбоксов. */
  docKey: string;
  eyebrow?: string;
  headingLevel?: 1 | 2;
}

/** Домашнее задание: шапка, прогресс по чекбоксам и текст с сохраняемыми отметками. */
export function HomeworkBlock({ homework, docKey, eyebrow, headingLevel = 2 }: Props) {
  const progress = useProgress();
  const total = useMemo(() => countTasks(homework.body), [homework.body]);
  const done = Math.min(total, (progress.checks[docKey] ?? []).filter((index) => index < total).length);
  const value = percent(done, total);
  const Heading = `h${headingLevel}` as 'h1' | 'h2';
  const meta = [t(DIFFICULTY_LABEL[homework.difficulty]), formatMinutes(homework.estimate)].join(' · ');

  return (
    <div className="hw">
      <header className="hw__head">
        <span className="hw__icon" aria-hidden="true">
          <Icon name="checkCircle" size={24} />
        </span>
        <div className="hw__intro">
          <p className="eyebrow">{eyebrow ? `${eyebrow} · ${meta}` : t('Домашнее задание · {meta}', { meta })}</p>
          <Heading className="hw__title">
            {homework.title}
            {isUntranslated(homework.lang) ? <span className="pill">RU</span> : null}
          </Heading>
          {homework.summary ? <p className="hw__summary">{homework.summary}</p> : null}
        </div>
        {total > 0 ? (
          <div className="hw__progress" aria-label={t('Выполнено {done} из {total}', { done, total })}>
            <span className="mono hw__count">
              {done} / {total}
            </span>
            <span className="bar" aria-hidden="true">
              <span className="bar__fill" style={{ width: `${value}%` }} />
            </span>
          </div>
        ) : null}
      </header>
      <div className="hw__body">
        <LazyMarkdown source={homework.body} docKey={docKey} />
      </div>
    </div>
  );
}
