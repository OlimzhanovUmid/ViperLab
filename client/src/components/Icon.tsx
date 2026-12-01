import type { ReactNode, SVGProps } from 'react';
import type { IconId, ResourceType } from '../../../shared/schema';

export type IconName =
  | 'server'
  | IconId
  | 'arrowRight'
  | 'arrowLeft'
  | 'arrowUpRight'
  | 'alert'
  | 'article'
  | 'book'
  | 'bulb'
  | 'check'
  | 'checkCircle'
  | 'chevronDown'
  | 'chevronRight'
  | 'clock'
  | 'copy'
  | 'course'
  | 'download'
  | 'external'
  | 'fit'
  | 'home'
  | 'info'
  | 'list'
  | 'map'
  | 'menu'
  | 'moon'
  | 'play'
  | 'reset'
  | 'search'
  | 'sun'
  | 'target'
  | 'tool'
  | 'trash'
  | 'video'
  | 'x'
  | 'zoomIn'
  | 'zoomOut';

const PATHS: Record<IconName, ReactNode> = {
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 10h18M10 10v10" />
    </>
  ),
  braces: (
    <>
      <path d="M8.5 4c-2 0-3 1-3 3v2c0 1.5-1 2.5-2.2 3C4.5 12.5 5.5 13.5 5.5 15v2c0 2 1 3 3 3" />
      <path d="M15.5 4c2 0 3 1 3 3v2c0 1.5 1 2.5 2.2 3-1.2.5-2.2 1.5-2.2 3v2c0 2-1 3-3 3" />
    </>
  ),
  git: (
    <>
      <circle cx="6" cy="5.5" r="2.2" />
      <circle cx="6" cy="18.5" r="2.2" />
      <circle cx="18" cy="8" r="2.2" />
      <path d="M6 7.7v8.6M18 10.2c0 3.6-3.6 4.2-9.8 4.6" />
    </>
  ),
  component: (
    <>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2.2" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="3.75" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="3.75" />
      <path d="M17 14v5.5M14.2 16.7h5.6" />
    </>
  ),
  type: <path d="M5 5h14M12 5v14M8.5 19h7" />,
  palette: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2.4" />
      <rect x="13" y="3" width="8" height="8" rx="4" />
      <rect x="3" y="13" width="8" height="8" rx="4" />
      <rect x="13" y="13" width="8" height="8" rx="2.4" />
    </>
  ),
  bolt: <path d="M13 3 5.5 13.5h5.5l-1 7.5 8.5-11h-5.5z" />,
  layers: (
    <>
      <path d="m12 3.5 9 4.8-9 4.8-9-4.8z" />
      <path d="m3.5 12.3 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.6 8.5 4.5 8.5-4.5" />
    </>
  ),
  server: (
    <>
      <rect x="3.5" y="4" width="17" height="7" rx="2" />
      <rect x="3.5" y="13" width="17" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10.5" rx="3.2" />
      <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7M12 14.5v2.6" />
    </>
  ),
  arrowRight: <path d="M5 12h14M13.5 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M10.5 6l-6 6 6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  alert: (
    <>
      <path d="M12 4.2 2.8 19.6h18.4z" />
      <path d="M12 10v4.2M12 17.2h.01" />
    </>
  ),
  article: (
    <>
      <path d="M6.5 3.5h7.5l5 5V19a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19z" />
      <path d="M14 3.5v5h5M9.5 13h5M9.5 16.5h5" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M20 18H6.5A2.5 2.5 0 0 0 4 20.5M8 7.5h8" />
    </>
  ),
  bulb: (
    <>
      <path d="M9.5 18h5M10.5 21h3" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 5-5.5" />
    </>
  ),
  chevronDown: <path d="m6 9.5 6 6 6-6" />,
  chevronRight: <path d="m9.5 6 6 6-6 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2.6" />
      <path d="M5 15h-.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
    </>
  ),
  course: (
    <>
      <path d="m12 4 10 4.4-10 4.4L2 8.4z" />
      <path d="M6 10.6V15c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.4M22 8.4v4.6" />
    </>
  ),
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  external: (
    <>
      <path d="M14 5h5v5M19 5l-8 8" />
      <path d="M17 14v4a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 4 18V8a1.5 1.5 0 0 1 1.5-1.5H9" />
    </>
  ),
  fit: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  home: <path d="m4 11 8-7 8 7v8.5a1.5 1.5 0 0 1-1.5 1.5H14v-6h-4v6H5.5A1.5 1.5 0 0 1 4 19.5z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.8h.01" />
    </>
  ),
  list: <path d="M8.5 6h11.5M8.5 12h11.5M8.5 18h11.5M4 6h.01M4 12h.01M4 18h.01" />,
  map: (
    <>
      <path d="m9 4.5-5 2v13l5-2 6 2 5-2v-13l-5 2z" />
      <path d="M9 4.5v13M15 6.5v13" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />,
  play: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10.2 8.6v6.8l5.4-3.4z" />
    </>
  ),
  reset: (
    <>
      <path d="M3.5 4.5v5.5H9" />
      <path d="M4 13a8.2 8.2 0 1 0 1.9-7L3.5 8.6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8v2M12 19.2v2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M2.8 12h2M19.2 12h2M4.8 19.2l1.4-1.4M17.8 6.2l1.4-1.4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.8" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  tool: (
    <>
      <path d="M3.5 7h17M3.5 17h17" />
      <circle cx="9.5" cy="7" r="2.3" />
      <circle cx="15" cy="17" r="2.3" />
    </>
  ),
  trash: <path d="M5 7h14M10 11v6M14 11v6M6 7l1 13h10l1-13M9.5 7V4h5v3" />,
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="3" />
      <path d="m16 10.5 5-3v9l-5-3z" />
    </>
  ),
  x: <path d="M6 6l12 12M18 6 6 18" />,
  zoomIn: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3M8.3 11h5.4M11 8.3v5.4" />
    </>
  ),
  zoomOut: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3M8.3 11h5.4" />
    </>
  ),
};

export const RESOURCE_ICON: Record<ResourceType, IconName> = {
  docs: 'book',
  article: 'article',
  video: 'video',
  course: 'course',
  playground: 'play',
  tutorial: 'map',
  tool: 'tool',
  book: 'book',
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, strokeWidth = 1.7, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
