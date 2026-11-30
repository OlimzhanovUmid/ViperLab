import { useEffect } from 'react';

/** Ставит заголовок вкладки и возвращает прежний при уходе со страницы. */
export function useTitle(title: string | undefined): void {
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

/** Прокручивает к якорю (#id), когда содержимое готово. */
export function useHashScroll(hash: string | undefined, ready: boolean): void {
  useEffect(() => {
    if (!ready || !hash) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash, ready]);
}
