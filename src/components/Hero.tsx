import { useState, type ComponentType, type CSSProperties } from "react";
import { DragDropProvider, type DragEndEvent } from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";
import { move } from "@dnd-kit/helpers";
import {
  Accessibility,
  ArrowDown,
  ArrowUpRight,
  Check,
  Code,
  Compass,
  GripVertical,
  Keyboard,
  MoveDiagonal2,
  PenTool,
} from "lucide-react";

interface HeroTaskData {
  id: string;
  code: string;
  title: string;
  tag: string;
  tone: "sun" | "coral" | "sky" | "lime";
  Icon: ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>;
}

const HERO_TASKS: HeroTaskData[] = [
  { id: "hero-1", code: "01", title: "梳理信息架构", tag: "产品", tone: "sun", Icon: Compass },
  { id: "hero-2", code: "02", title: "设计组件视觉", tag: "设计", tone: "coral", Icon: PenTool },
  { id: "hero-3", code: "03", title: "实现拖拽交互", tag: "开发", tone: "sky", Icon: Code },
  { id: "hero-4", code: "04", title: "检查键盘可达性", tag: "体验", tone: "lime", Icon: Accessibility },
];

function HeroTask({ task, index }: { task: HeroTaskData; index: number }) {
  const { ref, isDragging, isDropping } = useSortable({
    id: task.id,
    index,
    type: "hero-task",
    accept: "hero-task",
    transition: { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  });
  const Icon = task.Icon;

  return (
    <li ref={ref} className="hero-task" data-dragging={isDragging} data-dropping={isDropping}>
      <div className="hero-task-card">
        <span className={`hero-task-icon tone-${task.tone}`}>
          <Icon size={19} strokeWidth={2.2} aria-hidden />
        </span>
        <span className="hero-task-copy">
          <strong>{task.title}</strong>
          <small>{task.tag} · 冲刺任务</small>
        </span>
        <span className="hero-task-code">{task.code}</span>
        <GripVertical size={17} className="hero-grip" aria-hidden="true" />
      </div>
    </li>
  );
}

function SpinBadge() {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="spin-badge-text">
        <defs>
          <path d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
        </defs>
        <text>
          <textPath href="#spin-badge-path">DRAG · DROP · DELIGHT · SORT ·</textPath>
        </text>
      </svg>
      <MoveDiagonal2 size={26} strokeWidth={2.4} className="spin-badge-icon" />
    </div>
  );
}

export function Hero() {
  const [items, setItems] = useState(HERO_TASKS);
  const [note, setNote] = useState("拖动卡片，改变它们的顺序");

  const handleDragEnd = (event: DragEndEvent) => {
    if (event.canceled) {
      setNote("已取消，卡片回到原位");
      return;
    }
    const { source } = event.operation;
    if (!source || !isSortable(source)) return;
    const { initialIndex, index } = source;
    if (initialIndex === index) {
      setNote("位置没有变化，再拖一次试试");
      return;
    }
    const moved = items[initialIndex];
    setItems((previous) => move(previous, event));
    setNote(`「${moved.title}」已移到第 ${index + 1} 位`);
  };

  return (
    <section className="hero" id="top">
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-blob hero-blob-1" />
        <span className="hero-blob hero-blob-2" />
        <span className="hero-star hero-star-1">✦</span>
        <span className="hero-star hero-star-2">✦</span>
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-badge" data-reveal="up">
            <span className="badge-pulse" aria-hidden="true" />
            <span>v0.5.4 已发布</span>
            <span className="badge-divider" aria-hidden="true" />
            <span>社区中文站</span>
          </div>

          <h1 className="hero-title" data-reveal="up" style={{ "--reveal-delay": "70ms" } as CSSProperties}>
            <span className="title-line">拖一下，</span>
            <span className="title-line">
              界面
              <span className="title-em">
                就活了
                <svg viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 11C42 3 88 2 128 8c28 4 56 4 88-2" />
                </svg>
              </span>
              <span className="title-dot">。</span>
            </span>
          </h1>

          <p className="hero-lead" data-reveal="up" style={{ "--reveal-delay": "140ms" } as CSSProperties}>
            dnd-kit 是一个轻量、模块化、高性能且可访问的拖放工具包。它把复杂的拖拽交互拆成清晰的积木，让你用更少的代码，做出更跟手的界面。
          </p>

          <div className="hero-actions" data-reveal="up" style={{ "--reveal-delay": "200ms" } as CSSProperties}>
            <a className="btn btn-primary btn-lg" href="#playground">
              进入演练场
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-outline btn-lg" href="#quickstart">
              5 分钟上手
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero-facts" data-reveal="up" style={{ "--reveal-delay": "260ms" } as CSSProperties}>
            <li>
              <Check size={15} strokeWidth={2.6} aria-hidden="true" />
              MIT 开源协议
            </li>
            <li>
              <Check size={15} strokeWidth={2.6} aria-hidden="true" />
              React / Vue / Svelte / Solid
            </li>
            <li>
              <Check size={15} strokeWidth={2.6} aria-hidden="true" />
              键盘可访问
            </li>
          </ul>
        </div>

        <div className="hero-visual" data-reveal="scale" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          <div className="hero-stage">
            <div className="stage-head">
              <span className="stage-live">
                <span className="stage-live-dot" aria-hidden="true" />
                LIVE PLAYGROUND
              </span>
              <span className="stage-pill">Sprint 12 · 本周冲刺</span>
            </div>

            <div className="hero-board">
              <div className="hero-board-head">
                <div>
                  <strong>把任务拖成你喜欢的样子</strong>
                  <span>鼠标、触摸、键盘都可以 · 试试把小卡片上下换位</span>
                </div>
              </div>

              <DragDropProvider onDragEnd={handleDragEnd}>
                <ul className="hero-list" aria-label="可排序的冲刺任务列表">
                  {items.map((task, index) => (
                    <HeroTask key={task.id} task={task} index={index} />
                  ))}
                </ul>
              </DragDropProvider>

              <div className="hero-note" aria-live="polite">
                <Keyboard size={15} aria-hidden="true" />
                <span>{note}</span>
              </div>
            </div>

            <SpinBadge />
          </div>
          <p className="hero-stage-caption">
            <span className="live-dot" aria-hidden="true" />
            这是真的 dnd-kit，不是截图。拖一下就知道了。
          </p>
        </div>
      </div>
    </section>
  );
}
