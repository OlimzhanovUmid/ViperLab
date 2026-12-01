import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SearchEntry } from '../../../shared/api';
import { useApi } from '../api/useApi';
import { searchEntries } from '../lib/search';
import { countLabel } from '../lib/format';
import { Icon } from './Icon';
import './SearchDialog.css';
import { t } from '../lib/i18n';

const TYPE_LABEL = { lesson: t('Уроки'), homework: t('Домашние задания'), course: t('Курсы') } as const;

function entryPath(entry: SearchEntry): string {
  if (entry.type === 'lesson') return `/course/${entry.courseSlug}/${entry.slug}`;
  if (entry.type === 'course') return `/course/${entry.slug}`;
  return entry.lessonSlug ? `/course/${entry.courseSlug}/${entry.lessonSlug}#homework` : `/course/${entry.courseSlug}/homework/${entry.slug}`;
}

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const { data } = useApi<{ entries: SearchEntry[] }>('/api/search');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchEntries(data?.entries ?? [], query), [data, query]);
  const flatActive = Math.min(active, Math.max(0, results.length - 1));

  useEffect(() => {
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [flatActive]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const go = (entry: SearchEntry) => {
    onClose();
    navigate(entryPath(entry));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, Math.max(0, results.length - 1)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter' && results[flatActive]) {
      event.preventDefault();
      go(results[flatActive].entry);
    }
  };

  const groups = useMemo(() => {
    const order: Array<keyof typeof TYPE_LABEL> = ['lesson', 'homework', 'course'];
    return order
      .map((type) => ({ type, items: results.map((result, index) => ({ ...result, index })).filter((result) => result.entry.type === type) }))
      .filter((group) => group.items.length > 0);
  }, [results]);

  return (
    <div className="sdialog" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()} onKeyDown={onKeyDown}>
      <div className="sdialog__panel" role="dialog" aria-modal="true" aria-label={t("Поиск по курсам")}>
        <div className="sdialog__input">
          <Icon name="search" size={22} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Урок, тема или тег — например, «flexbox» или «промисы»")}
            aria-label={t("Что ищем?")}
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="sdialog__close" onClick={onClose} aria-label={t("Закрыть поиск")}>
            <kbd>Esc</kbd>
          </button>
        </div>

        <div className="sdialog__list" ref={listRef}>
          {!data ? (
            <p className="sdialog__hint">{t("Собираем указатель уроков…")}</p>
          ) : query.trim() === '' ? (
            <div className="sdialog__hint">
              <p>
                {t('Здесь')} {countLabel(data.entries.filter((entry) => entry.type === 'lesson').length, 'урок', 'урока', 'уроков')} {t('и')}{' '}
                {countLabel(data.entries.filter((entry) => entry.type === 'homework').length, 'домашнее задание', 'домашних задания', 'домашних заданий')}.
                {t("Начните вводить слово.")}
              </p>
              <div className="sdialog__hints">
                {['flexbox', t('промисы'), t('дженерики'), 'zustand', 'refresh'].map((hint) => (
                  <button key={hint} type="button" className="pill pill--interactive" onClick={() => setQuery(hint)}>
                    {hint}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="sdialog__hint">{t("Ничего не нашлось. Попробуйте другое слово или английское название темы.")}</p>
          ) : (
            groups.map((group) => (
              <div key={group.type} className="sdialog__group">
                <p className="sdialog__group-title">{TYPE_LABEL[group.type]}</p>
                {group.items.map(({ entry, index }) => (
                  <button
                    key={`${entry.type}-${entry.courseSlug}-${entry.slug}`}
                    type="button"
                    className="sdialog__item"
                    data-active={index === flatActive}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(entry)}
                  >
                    <span className="sdialog__icon">
                      <Icon name={entry.type === 'homework' ? 'checkCircle' : entry.type === 'course' ? 'course' : 'article'} size={18} />
                    </span>
                    <span className="sdialog__body">
                      <span className="sdialog__title">{entry.title}</span>
                      <span className="sdialog__meta">
                        {entry.courseTitle}
                        {entry.type === 'homework' ? ` · ${t('домашнее задание')}` : ''}
                        {entry.type === 'lesson' ? t(' · урок {number}', { number: String(entry.number).padStart(2, '0') }) : ''}
                      </span>
                    </span>
                    <Icon name="arrowUpRight" size={18} className="sdialog__go" />
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="sdialog__footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {t('выбирать')}
          </span>
          <span>
            <kbd>Enter</kbd> {t('открыть')}
          </span>
        </div>
      </div>
    </div>
  );
}
