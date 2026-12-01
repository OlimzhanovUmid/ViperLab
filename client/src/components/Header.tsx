import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { LANGS, lang, localizedHref, t } from '../lib/i18n';
import { useTheme } from '../lib/theme';
import { Logo } from './Logo';
import { Icon } from './Icon';
import './Header.css';
import './Logo.css';

interface HeaderProps {
  onSearch: () => void;
  onSearchHover: () => void;
}

/** Шапка прячется при прокрутке вниз и возвращается при прокрутке вверх, чтобы не закрывать текст. */
function useHideOnScroll(): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const current = window.scrollY;
        if (current > last + 6 && current > 140) setHidden(true);
        else if (current < last - 6 || current < 140) setHidden(false);
        last = current;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return hidden;
}

export function Header({ onSearch, onSearchHover }: HeaderProps) {
  const [theme, setTheme] = useTheme();
  const hidden = useHideOnScroll();
  const location = useLocation();
  // Язык — часть адреса, поэтому переключение открывает ту же страницу с другим префиксом.
  const currentRoute = `${location.pathname}${location.search}${location.hash}`;

  return (
    <header className={`header${hidden ? ' header--hidden' : ''}`}>
      <div className="header__pill">
        <Link to="/" className="header__logo" aria-label={t('ViperLab — на главную')}>
          <Logo />
        </Link>
        <nav className="header__nav" aria-label={t('Основная навигация')}>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
            {t('Роадмап')}
          </NavLink>
          <Link to="/#courses" className="header__courses">
            {t('Курсы')}
          </Link>
        </nav>
        <button
          type="button"
          className="header__search"
          onClick={onSearch}
          onPointerEnter={onSearchHover}
          onFocus={onSearchHover}
          aria-label={t('Поиск по урокам')}
        >
          <Icon name="search" size={18} />
          <span>{t('Поиск')}</span>
          <kbd>Ctrl K</kbd>
        </button>
        <nav className="header__langs" aria-label={t('Язык')}>
          {LANGS.map((item) => (
            <a
              key={item.code}
              className={`header__lang${item.code === lang ? ' is-active' : ''}`}
              href={localizedHref(currentRoute, item.code)}
              lang={item.code}
              hrefLang={item.code}
              aria-current={item.code === lang ? 'true' : undefined}
              title={item.label}
            >
              {item.short}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? t('Включить светлую тему') : t('Включить тёмную тему')}
          title={theme === 'dark' ? t('Светлая тема') : t('Тёмная тема')}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
        </button>
      </div>
    </header>
  );
}
