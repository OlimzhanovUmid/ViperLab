import { useCallback, useMemo, useRef, type MouseEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BaseEdge,
  Background,
  BackgroundVariant,
  Handle,
  Panel,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type EdgeProps,
  type EdgeTypes,
  type NodeProps,
  type NodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/base.css';
import { countLabel } from '../../lib/format';
import { startWidthOf, type ViperEdge, type ViperNode } from '../../lib/layout';
import { Icon } from '../Icon';
import { TintChip } from '../Resources';
import './RoadmapCanvas.css';
import { isUntranslated, t } from '../../lib/i18n';

/**
 * Полотно роадмапа на React Flow.
 * Узлы, связи и раскладка полностью определяются контентом — см. lib/layout.ts.
 */

function NodeHandles() {
  return (
    <>
      <Handle type="target" position={Position.Left} id="l" className="trail-handle" isConnectable={false} />
      <Handle type="source" position={Position.Right} id="r" className="trail-handle" isConnectable={false} />
      <Handle type="source" position={Position.Bottom} id="b" className="trail-handle" isConnectable={false} />
    </>
  );
}

function CourseNode({ data, selected }: NodeProps<ViperNode>) {
  const navigate = useNavigate();
  if (data.kind !== 'course') return null;
  const { course, index, status, percent } = data;
  return (
    <div className={`cnode cnode--${status}`} data-selected={selected || undefined} onClick={() => navigate(`/course/${course.slug}`)}>
      <NodeHandles />
      <div className="cnode__top">
        <TintChip tint={course.tint} icon={course.icon} size="sm" />
        <span className="cnode__index mono" aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <span className="cnode__status" aria-hidden="true">
          {status === 'done' ? <Icon name="checkCircle" size={19} /> : percent > 0 ? `${percent}%` : null}
        </span>
      </div>
      <h3 className="cnode__title">
        {course.title}
        {isUntranslated(course.lang) ? <span className="pill">RU</span> : null}
      </h3>
      <p className="cnode__tagline">{course.tagline}</p>
      <p className="cnode__meta">
        {countLabel(course.lessonCount, 'урок', 'урока', 'уроков')}
        <span aria-hidden="true"> · </span>
        {countLabel(course.homeworkCount, 'домашка', 'домашки', 'домашек')}
      </p>
      <div className="bar" aria-hidden="true">
        <div className="bar__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function MilestoneNode({ data }: NodeProps<ViperNode>) {
  if (data.kind !== 'milestone') return null;
  return (
    <div className={`mnode mnode--${data.status}`}>
      <NodeHandles />
      <span className="mnode__icon" aria-hidden="true">
        <Icon name="target" size={20} />
      </span>
      <h3 className="mnode__title">{data.title}</h3>
      {data.description ? <p className="mnode__text">{data.description}</p> : null}
    </div>
  );
}

function LinkNode({ data }: NodeProps<ViperNode>) {
  if (data.kind !== 'link') return null;
  return (
    <div className="lnode">
      <NodeHandles />
      <span className="lnode__icon" aria-hidden="true">
        <Icon name="book" size={18} />
      </span>
      <span className="lnode__body">
        <span className="lnode__title">{data.title}</span>
        {data.note ? <span className="lnode__note">{data.note}</span> : null}
      </span>
      <Icon name="external" size={16} className="lnode__go" />
    </div>
  );
}

function NoteNode({ data }: NodeProps<ViperNode>) {
  if (data.kind !== 'note') return null;
  return (
    <aside className="anode">
      <NodeHandles />
      <Icon name="bulb" size={18} className="anode__icon" aria-hidden="true" />
      <p>{data.text}</p>
    </aside>
  );
}

function StageNode({ data }: NodeProps<ViperNode>) {
  if (data.kind !== 'stage') return null;
  return (
    <section className="stage">
      <div className="stage__head">
        <span className="stage__index mono" aria-hidden="true">
          {String(data.index).padStart(2, '0')}
        </span>
        <div>
          <h3 className="stage__title">{data.title}</h3>
          <p className="stage__text">{data.description}</p>
        </div>
      </div>
    </section>
  );
}

function TrailEdge({ id, data, markerEnd }: EdgeProps<ViperEdge>) {
  if (!data) return null;
  return <BaseEdge id={id} path={data.d} markerEnd={markerEnd} interactionWidth={0} />;
}

// React Flow типизирует данные узлов как Record<string, unknown>; наши данные строго типизированы,
// поэтому регистрируем компоненты через приведение типов.
const asNodeType = (component: (props: NodeProps<ViperNode>) => ReactNode): NodeTypes[string] =>
  component as unknown as NodeTypes[string];
const asEdgeType = (component: (props: EdgeProps<ViperEdge>) => ReactNode): EdgeTypes[string] =>
  component as unknown as EdgeTypes[string];

const nodeTypes: NodeTypes = {
  stage: asNodeType(StageNode),
  course: asNodeType(CourseNode),
  milestone: asNodeType(MilestoneNode),
  link: asNodeType(LinkNode),
  note: asNodeType(NoteNode),
};
const edgeTypes: EdgeTypes = { trail: asEdgeType(TrailEdge) };

function CanvasControls({ onFitStart }: { onFitStart: () => void }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  return (
    <Panel position="top-right" className="canvas-panel">
      <div className="canvas-controls" role="toolbar" aria-label={t("Управление полотном")}>
        <button type="button" className="canvas-btn" onClick={() => void zoomIn({ duration: 420 })} aria-label={t("Приблизить")}>
          <Icon name="zoomIn" size={18} />
        </button>
        <button type="button" className="canvas-btn" onClick={() => void zoomOut({ duration: 420 })} aria-label={t("Отдалить")}>
          <Icon name="zoomOut" size={18} />
        </button>
        <button
          type="button"
          className="canvas-btn canvas-btn--wide"
          onClick={() => void fitView({ padding: 0.12, minZoom: 0.2, maxZoom: 1, duration: 520 })}
        >
          <Icon name="fit" size={17} />
          <span>{t("Весь путь")}</span>
        </button>
        <button type="button" className="canvas-btn canvas-btn--wide" onClick={onFitStart}>
          <Icon name="reset" size={17} />
          <span>{t("К началу")}</span>
        </button>
      </div>
    </Panel>
  );
}

function CanvasLegend() {
  return (
    <Panel position="top-left" className="canvas-panel">
      <ul className="canvas-legend" aria-label={t("Обозначения")}>
        <li>
          <span className="legend-swatch legend-swatch--course" />
          {t("Курс")}
        </li>
        <li>
          <span className="legend-swatch legend-swatch--point" />
          {t("Контрольная точка")}
        </li>
        <li>
          <span className="legend-swatch legend-swatch--active" />
          {t("Что пройти дальше")}
        </li>
      </ul>
    </Panel>
  );
}

function CanvasInner({ nodes, edges }: { nodes: ViperNode[]; edges: ViperEdge[] }) {
  const navigate = useNavigate();
  const { setViewport } = useReactFlow();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const startWidth = useMemo(() => {
    return startWidthOf(nodes);
  }, [nodes]);

  // Стартовый вид: первый этап вписан по ширине контейнера и прижат к верху.
  const showStart = useCallback(
    (duration = 0) => {
      const width = wrapperRef.current?.clientWidth ?? 0;
      if (!width) return;
      const zoom = Math.max(0.55, Math.min(1, (width - 48) / startWidth));
      const x = Math.max(24, (width - startWidth * zoom) / 2);
      // Первый этап открываем ниже строки легенды и управления.
      void setViewport({ x, y: 86, zoom }, { duration });
    },
    [setViewport, startWidth],
  );

  const onNodeClick = useCallback(
    (_event: MouseEvent, node: ViperNode) => {
      if (node.data.kind === 'course') navigate(`/course/${node.data.course.slug}`);
      else if (node.data.kind === 'link') window.open(node.data.url, '_blank', 'noopener,noreferrer');
      else if (node.data.kind === 'milestone' && node.data.href) window.open(node.data.href, '_blank', 'noopener,noreferrer');
    },
    [navigate],
  );

  return (
    <div ref={wrapperRef} className="roadmap-canvas__flow">
      <ReactFlow<ViperNode, ViperEdge>
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={onNodeClick}
        onInit={() => showStart()}
        defaultViewport={{ x: 24, y: 86, zoom: 1 }}
        minZoom={0.18}
        maxZoom={1.5}
        zoomOnScroll
        zoomActivationKeyCode="Control"
        panOnDrag
        zoomOnDoubleClick={false}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable
        selectionKeyCode={null}
        multiSelectionKeyCode={null}
        deleteKeyCode={null}
      >
        <Background variant={BackgroundVariant.Dots} gap={28} size={1.6} color="var(--canvas-dot)" />
        <CanvasLegend />
        <CanvasControls onFitStart={() => showStart(520)} />
      </ReactFlow>
    </div>
  );
}

export function RoadmapCanvas({ nodes, edges }: { nodes: ViperNode[]; edges: ViperEdge[] }) {
  return (
    <div className="roadmap-canvas">
      <ReactFlowProvider>
        <CanvasInner nodes={nodes} edges={edges} />
      </ReactFlowProvider>
    </div>
  );
}
