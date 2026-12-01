import { MarkerType, type Edge, type EdgeMarker, type Node } from '@xyflow/react';
import type { CourseSummary, RoadmapPayload } from '../../../shared/api';
import { countLabel } from './format';
import { t } from '../lib/i18n';

/**
 * Автоматическая раскладка роадмапа.
 * Этапы идут сверху вниз, узлы внутри этапа — слева направо,
 * справочные ссылки и заметки — сбоку от своего курса.
 * Сайт сам считает позиции и формы связей: в контенте нет ни одной координаты.
 */

export type Status = 'done' | 'active' | 'idle';

/** React Flow требует Record<string, unknown> в данных узла. */
interface NodeDataBase {
  [key: string]: unknown;
}

export interface StageNodeData extends NodeDataBase {
  kind: 'stage';
  index: number;
  title: string;
  description: string;
}
export interface CourseNodeData extends NodeDataBase {
  kind: 'course';
  course: CourseSummary;
  index: number;
  status: Status;
  percent: number;
}
export interface MilestoneNodeData extends NodeDataBase {
  kind: 'milestone';
  title: string;
  description?: string;
  href?: string;
  status: Status;
}
export interface LinkNodeData extends NodeDataBase {
  kind: 'link';
  title: string;
  url: string;
  note?: string;
}
export interface NoteNodeData extends NodeDataBase {
  kind: 'note';
  text: string;
}

export type ViperNodeData = StageNodeData | CourseNodeData | MilestoneNodeData | LinkNodeData | NoteNodeData;
export type ViperNode = Node<ViperNodeData>;

export interface ViperEdgeData extends NodeDataBase {
  /** Готовый путь в координатах полотна. */
  d: string;
  state: Status;
}
export type ViperEdge = Edge<ViperEdgeData>;

export interface RoadmapLayout {
  nodes: ViperNode[];
  edges: ViperEdge[];
  /** Размер раскладки в координатах полотна. */
  width: number;
  height: number;
}

const SIZE = {
  course: { w: 292, h: 196 },
  milestone: { w: 252, h: 188 },
  link: { w: 240, h: 96 },
};
const STAGE = { padX: 36, header: 92, padBottom: 56, gap: 104 };
const ITEM_GAP = 96;
const EXTRA_GAP = 64;
const EXTRA_VGAP = 20;
/** Дорожка слева от этапов, по которой тропа возвращается к началу строки. */
const LANE_X = -56;
const CORNER = 22;
const EXTRA_W = SIZE.link.w;

/** Цвета наконечников задаются явно: React Flow собирает id маркера из строки цвета. */
export interface MarkerColors {
  idle: string;
  done: string;
  active: string;
}

export const MARKER_COLORS: Record<'light' | 'dark', MarkerColors> = {
  light: { idle: '#aab2ad', done: '#2f8f68', active: '#2f8f68' },
  dark: { idle: '#6b746f', done: '#58c096', active: '#58c096' },
};

const arrowFor = (state: Status, colors: MarkerColors): EdgeMarker => ({
  type: MarkerType.ArrowClosed,
  width: 13,
  height: 13,
  markerUnits: 'userSpaceOnUse',
  color: colors[state],
});

type Point = [number, number];

interface Placed {
  id: string;
  slug?: string;
  cx: number;
  bottom: number;
  right: number;
  left: number;
  midY: number;
}

function noteHeight(text: string): number {
  const lines = Math.max(1, Math.ceil(text.length / 34));
  return 46 + lines * 21;
}

/** Ломаная со скруглёнными углами: тропа роадмапа. */
function roundedPath(points: Point[], radius = CORNER): string {
  const clean: Point[] = [];
  for (const point of points) {
    const last = clean[clean.length - 1];
    if (!last || last[0] !== point[0] || last[1] !== point[1]) clean.push(point);
  }
  if (clean.length < 2) return '';
  let d = `M ${clean[0][0]} ${clean[0][1]}`;
  for (let i = 1; i < clean.length - 1; i += 1) {
    const [prev, corner, next] = [clean[i - 1], clean[i], clean[i + 1]];
    const inLen = Math.hypot(corner[0] - prev[0], corner[1] - prev[1]);
    const outLen = Math.hypot(next[0] - corner[0], next[1] - corner[1]);
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const p1: Point = [corner[0] + ((prev[0] - corner[0]) / inLen) * r, corner[1] + ((prev[1] - corner[1]) / inLen) * r];
    const p2: Point = [corner[0] + ((next[0] - corner[0]) / outLen) * r, corner[1] + ((next[1] - corner[1]) / outLen) * r];
    d += ` L ${p1[0]} ${p1[1]} Q ${corner[0]} ${corner[1]} ${p2[0]} ${p2[1]}`;
  }
  const end = clean[clean.length - 1];
  return `${d} L ${end[0]} ${end[1]}`;
}

export interface LayoutOptions {
  /** Процент прохождения курса, 0–100. */
  coursePercent: (slug: string) => number;
  /** Цвета наконечников для текущей темы. */
  markerColors: MarkerColors;
}

/** Ширина первого этапа вместе с его справочниками — по ней считается стартовый вид полотна. */
export function startWidthOf(nodes: ViperNode[]): number {
  const first = nodes.find((node) => node.type === 'stage');
  const frame = typeof first?.style?.width === 'number' ? first.style.width : 1200;
  const firstTop = first?.position.y ?? 0;
  const firstHeight = typeof first?.style?.height === 'number' ? first.style.height : 0;
  const extrasRight = nodes
    .filter((node) => (node.type === 'link' || node.type === 'note') && node.position.y >= firstTop && node.position.y < firstTop + firstHeight)
    .reduce((max, node) => Math.max(max, node.position.x + (typeof node.style?.width === 'number' ? node.style.width : 0)), 0);
  return Math.max(frame, extrasRight);
}

const statusOf = (percent: number): Status => (percent >= 100 ? 'done' : percent > 0 ? 'active' : 'idle');

export function layoutRoadmap(roadmap: RoadmapPayload, options: LayoutOptions): RoadmapLayout {
  const nodes: ViperNode[] = [];
  const edges: ViperEdge[] = [];
  const status = new Map<string, Status>();
  let y = 0;
  let right = 0;
  let courseIndex = 0;
  let seen = 0;
  let seenDone = 0;
  let tail: (Placed & { frameBottom: number }) | null = null;

  const edge = (id: string, source: string, target: string, sourceHandle: string, targetHandle: string, d: string, extraClass = ''): void => {
    const from = status.get(source) ?? 'idle';
    const to = status.get(target) ?? 'idle';
    const state: Status = from === 'done' ? (to === 'done' ? 'done' : 'active') : 'idle';
    edges.push({
      id,
      type: 'trail',
      source,
      target,
      sourceHandle,
      targetHandle,
      selectable: false,
      focusable: false,
      className: `trail trail--${state}${extraClass}`,
      markerEnd: arrowFor(state, options.markerColors),
      data: { d, state },
    });
  };

  roadmap.stages.forEach((stage, stageIndex) => {
    const rowY = y + STAGE.header;
    let x = STAGE.padX;
    let rowH = 0;
    const row: Placed[] = [];

    for (const item of stage.items) {
      if (item.type === 'course') {
        const { w, h } = SIZE.course;
        rowH = Math.max(rowH, h);
        const percent = Math.max(0, Math.min(100, options.coursePercent(item.course.slug)));
        const state = statusOf(percent);
        courseIndex += 1;
        seen += 1;
        if (state === 'done') seenDone += 1;
        status.set(item.id, state);
        nodes.push({
          id: item.id,
          type: 'course',
          position: { x, y: rowY },
          style: { width: w, height: h },
          zIndex: 1,
          ariaLabel: t('Курс {index}. {title}: {count}. Пройдено {percent}%.', {
            index: courseIndex,
            title: item.course.title,
            count: countLabel(item.course.lessonCount, 'урок', 'урока', 'уроков'),
            percent,
          }),
          data: { kind: 'course', course: item.course, index: courseIndex, status: state, percent },
        });
        row.push({ id: item.id, slug: item.course.slug, cx: x + w / 2, bottom: rowY + h, right: x + w, left: x, midY: rowY + h / 2 });
        x += w + ITEM_GAP;
      } else {
        const { w, h } = SIZE.milestone;
        rowH = Math.max(rowH, h);
        const state: Status = seen > 0 && seenDone === seen ? 'done' : seenDone > 0 ? 'active' : 'idle';
        status.set(item.id, state);
        nodes.push({
          id: item.id,
          type: 'milestone',
          position: { x, y: rowY },
          style: { width: w, height: h },
          zIndex: 1,
          ariaLabel: t('Контрольная точка. {title}.{description}', {
            title: item.title,
            description: item.description ? ` ${item.description}` : '',
          }),
          data: { kind: 'milestone', title: item.title, description: item.description, href: item.href, status: state },
        });
        row.push({ id: item.id, cx: x + w / 2, bottom: rowY + h, right: x + w, left: x, midY: rowY + h / 2 });
        x += w + ITEM_GAP;
      }
    }

    const frameW = x - ITEM_GAP + STAGE.padX;
    const frameH = STAGE.header + rowH + STAGE.padBottom;
    nodes.push({
      id: `stage-${stage.id}`,
      type: 'stage',
      position: { x: 0, y },
      ariaLabel: t('Этап {index}. {title}', { index: stageIndex + 1, title: stage.title }),
      zIndex: -1,
      draggable: false,
      selectable: false,
      focusable: false,
      data: { kind: 'stage', index: stageIndex + 1, title: stage.title, description: stage.description },
      style: { width: frameW, height: frameH },
    });

    // Тропа внутри этапа: слева направо по средней линии ряда,
    // чтобы узлы разной высоты соединялись горизонтально.
    const rowMidY = rowY + rowH / 2;
    for (let i = 1; i < row.length; i += 1) {
      const from = row[i - 1];
      const to = row[i];
      edge(`chain-${from.id}-${to.id}`, from.id, to.id, 'r', 'l', `M ${from.right + 2} ${rowMidY} L ${to.left - 2} ${rowMidY}`);
    }

    // Заметки и ссылки сбоку от своих курсов.
    const order = new Map(row.map((item, index) => [item.slug, index]));
    const extras = roadmap.extras
      .map((extra, index) => ({ extra, index }))
      .filter(({ extra }) => order.has(extra.attachTo))
      .sort((a, b) => (order.get(a.extra.attachTo) ?? 0) - (order.get(b.extra.attachTo) ?? 0) || a.index - b.index);

    let extraBottom = 0;
    if (extras.length > 0) {
      const ex = frameW + EXTRA_GAP;
      const laneY = rowY + rowH + 30;
      let ey = rowY;
      for (const { extra, index } of extras) {
        const id = `extra-${index}`;
        const isLink = extra.type === 'link';
        const h = isLink ? SIZE.link.h : noteHeight(extra.text);
        nodes.push({
          id,
          type: isLink ? 'link' : 'note',
          position: { x: ex, y: ey },
          style: { width: EXTRA_W, height: h },
          ariaLabel: isLink
            ? t('{title}. Открывается в новой вкладке', { title: extra.title })
            : t('Заметка. {text}', { text: extra.text }),
          zIndex: 1,
          draggable: false,
          selectable: false,
          data: isLink ? { kind: 'link', title: extra.title, url: extra.url, note: extra.note } : { kind: 'note', text: extra.text },
        });
        const anchor = row.find((item) => item.slug === extra.attachTo);
        if (anchor) {
          const midY = ey + h / 2;
          edge(
            `extra-edge-${id}`,
            anchor.id,
            id,
            'b',
            'l',
            roundedPath([
              [anchor.cx, anchor.bottom + 2],
              [anchor.cx, laneY],
              [ex - CORNER, laneY],
              [ex - CORNER, midY],
              [ex - 2, midY],
            ]),
            ' trail--extra',
          );
        }
        ey += h + EXTRA_VGAP;
      }
      extraBottom = ey - EXTRA_VGAP;
      right = Math.max(right, ex + EXTRA_W);
    }

    // Тропа от предыдущего этапа: вниз, влево по дорожке и в первый узел строки.
    const first = row[0];
    if (tail && first) {
      const midGap = tail.frameBottom + STAGE.gap / 2;
      edge(
        `stage-link-${stage.id}`,
        tail.id,
        first.id,
        'b',
        'l',
        roundedPath([
          [tail.cx, tail.bottom + 2],
          [tail.cx, midGap],
          [LANE_X, midGap],
          [LANE_X, first.midY],
          [first.left - 2, first.midY],
        ]),
        ' trail--stage',
      );
    }

    const last = row[row.length - 1];
    tail = last ? { ...last, frameBottom: y + frameH } : tail;
    right = Math.max(right, frameW);
    y = Math.max(y + frameH, extraBottom) + STAGE.gap;
  });

  return { nodes, edges, width: right, height: y - STAGE.gap };
}
