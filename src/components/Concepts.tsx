import { useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowRight, Check, GripVertical, Layers, MousePointer2, Move, Target } from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import { SectionHead } from "./SectionHead";

type ConceptKey = "manager" | "draggable" | "droppable" | "sortable";

interface Concept {
  key: ConceptKey;
  index: string;
  name: string;
  zh: string;
  summary: string;
  points: string[];
  code: string;
  filename: string;
}

const CONCEPTS: Concept[] = [
  {
    key: "manager",
    index: "01",
    name: "DragDropManager",
    zh: "拖放总指挥",
    summary:
      "拖放系统的中枢。它协调 Draggable 与 Droppable 的注册、碰撞检测和拖拽状态，把鼠标、触摸与键盘输入统一成一条操作流。",
    points: [
      "统一管理拖拽会话与事件",
      "支持多个相互独立的上下文",
      "可以手动创建 manager，精细控制生命周期",
    ],
    filename: "manager.ts",
    code: `import {DragDropManager} from '@dnd-kit/dom';

const manager = new DragDropManager();

// React 中通常由 <DragDropProvider> 自动创建`,
  },
  {
    key: "draggable",
    index: "02",
    name: "Draggable",
    zh: "可拖拽元素",
    summary:
      "任何可以被抓起的元素。把 ref 交给它，dnd-kit 会处理位置更新、拖拽反馈与键盘操作，不需要额外包装节点。",
    points: [
      "useDraggable({ id }) 返回 ref",
      "handle 可以限定拖拽把手",
      "type 用来限制可放置的目标",
    ],
    filename: "DraggableCard.tsx",
    code: `const {ref} = useDraggable({id: 'card-1'});

return <button ref={ref}>拖我</button>;`,
  },
  {
    key: "droppable",
    index: "03",
    name: "Droppable",
    zh: "可放置区域",
    summary:
      "等待被放入的目标区域。它通过 accept 决定接收哪些类型的元素，并通过碰撞检测判断自己何时被激活。",
    points: [
      "useDroppable({ id }) 标记落点区域",
      "accept 支持类型、类型数组或判断函数",
      "isDropTarget 用来高亮当前落点",
    ],
    filename: "Inbox.tsx",
    code: `const {ref, isDropTarget} = useDroppable({id: 'inbox'});

return (
  <div ref={ref} data-over={isDropTarget}>
    放到这里
  </div>
);`,
  },
  {
    key: "sortable",
    index: "04",
    name: "Sortable",
    zh: "可排序元素",
    summary:
      "同时是 Draggable 与 Droppable。给定 index 和 group，就能在单个或多个列表之间重新排序，并默认启用乐观排序。",
    points: [
      "useSortable({ id, index, group })",
      "内置过渡动画与键盘排序",
      "配合 move(previous, event) 一行代码更新状态",
    ],
    filename: "SortableItem.tsx",
    code: `const {ref, isDragging} = useSortable({
  id,
  index,
  group: 'todo',
});

return (
  <li ref={ref} data-dragging={isDragging}>
    {id}
  </li>
);`,
  },
];

function ConceptVisual({ conceptKey }: { conceptKey: ConceptKey }) {
  if (conceptKey === "manager") {
    return (
      <div className="concept-viz viz-manager" aria-hidden="true">
        <svg className="viz-lines" viewBox="0 0 420 300" preserveAspectRatio="none">
          <line x1="70" y1="54" x2="178" y2="126" />
          <line x1="350" y1="54" x2="242" y2="126" />
          <line x1="70" y1="246" x2="178" y2="174" />
          <line x1="350" y1="246" x2="242" y2="174" />
        </svg>
        <span className="viz-node viz-node-tl">Draggable</span>
        <span className="viz-node viz-node-tr">Droppable</span>
        <span className="viz-node viz-node-bl">Sensors</span>
        <span className="viz-node viz-node-br">Plugins</span>
        <div className="viz-hub">
          <Layers size={24} strokeWidth={2.2} />
          <strong>Manager</strong>
          <span>拖放中枢</span>
        </div>
      </div>
    );
  }

  if (conceptKey === "draggable") {
    return (
      <div className="concept-viz viz-draggable" aria-hidden="true">
        <span className="viz-handle-tag">
          <GripVertical size={13} />
          handleRef
        </span>
        <span className="viz-coord viz-coord-x">x: 128</span>
        <span className="viz-coord viz-coord-y">y: 64</span>
        <div className="viz-float-card">
          <span className="viz-card-badge">@dnd-kit/react</span>
          <strong>抓住我，拖走</strong>
          <div className="viz-card-foot">
            <span className="viz-mini-avatar">d</span>
            <span>useDraggable</span>
            <span className="viz-card-dots">•••</span>
          </div>
        </div>
        <span className="viz-cursor">
          <MousePointer2 size={30} strokeWidth={2.2} />
        </span>
      </div>
    );
  }

  if (conceptKey === "droppable") {
    return (
      <div className="concept-viz viz-droppable" aria-hidden="true">
        <span className="viz-drop-ping" />
        <div className="viz-drop-zone">
          <span className="viz-drop-icon">
            <Target size={24} strokeWidth={2.2} />
          </span>
          <strong>放到这里</strong>
          <small>isDropTarget = true</small>
        </div>
        <div className="viz-hover-card">
          <GripVertical size={14} />
          卡片 A
        </div>
        <span className="viz-drop-check">
          <Check size={17} strokeWidth={3} />
        </span>
      </div>
    );
  }

  return (
    <div className="concept-viz viz-sortable" aria-hidden="true">
      <div className="viz-sort-row">
        <span className="viz-sort-num">01</span>
        <span className="viz-sort-bar viz-sort-bar-sun">设计</span>
        <GripVertical size={16} />
      </div>
      <div className="viz-sort-row is-lifted">
        <span className="viz-sort-num">02</span>
        <span className="viz-sort-bar viz-sort-bar-blue">开发</span>
        <GripVertical size={16} />
      </div>
      <div className="viz-sort-row">
        <span className="viz-sort-num">03</span>
        <span className="viz-sort-bar viz-sort-bar-lime">测试</span>
        <GripVertical size={16} />
      </div>
      <div className="viz-sort-row">
        <span className="viz-sort-num">04</span>
        <span className="viz-sort-bar viz-sort-bar-cream">上线</span>
        <GripVertical size={16} />
      </div>
      <span className="viz-sort-arrow">
        <Move size={18} strokeWidth={2.4} />
      </span>
      <span className="viz-sort-caption">乐观排序 · 松手后写回状态</span>
    </div>
  );
}

export function Concepts() {
  const [activeKey, setActiveKey] = useState<ConceptKey>("manager");
  const active = CONCEPTS.find((concept) => concept.key === activeKey) ?? CONCEPTS[0];

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    const currentIndex = CONCEPTS.findIndex((concept) => concept.key === activeKey);
    let nextIndex = currentIndex;

    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = CONCEPTS.length - 1;
    else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % CONCEPTS.length;
    } else {
      nextIndex = (currentIndex - 1 + CONCEPTS.length) % CONCEPTS.length;
    }

    const nextKey = CONCEPTS[nextIndex].key;
    setActiveKey(nextKey);
    document.getElementById(`concept-tab-${nextKey}`)?.focus();
  };

  return (
    <section className="section concepts" id="concepts">
      <div className="container">
        <SectionHead
          index="03"
          label="核心概念"
          title={
            <>
              四个概念，
              <br />
              搭起<span className="title-highlight">所有拖放交互</span>。
            </>
          }
          description="不管用哪个框架，你面对的始终是这几个积木。先弄懂它们的分工，剩下的就是组合与创造。"
        />

        <div className="concepts-layout" data-reveal="up">
          <div
            className="concept-tabs"
            role="tablist"
            aria-label="核心概念"
            aria-orientation="vertical"
            onKeyDown={handleTabKeyDown}
          >
            {CONCEPTS.map((concept) => {
              const selected = concept.key === activeKey;
              return (
                <button
                  key={concept.key}
                  id={`concept-tab-${concept.key}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="concept-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`concept-tab${selected ? " is-active" : ""}`}
                  onClick={() => setActiveKey(concept.key)}
                >
                  <span className="concept-tab-index">{concept.index}</span>
                  <span className="concept-tab-copy">
                    <strong>{concept.name}</strong>
                    <small>{concept.zh}</small>
                  </span>
                  <ArrowRight size={18} className="concept-tab-arrow" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div
            className="concept-panel"
            id="concept-panel"
            role="tabpanel"
            aria-labelledby={`concept-tab-${active.key}`}
          >
            <div className="concept-visual-wrap">
              <ConceptVisual conceptKey={active.key} />
              <span className="concept-visual-label">
                <span className="live-dot" aria-hidden="true" />
                概念示意
              </span>
            </div>

            <div className="concept-info">
              <span className="concept-kicker">
                核心概念 · {active.index} / 0{CONCEPTS.length}
              </span>
              <h3>
                {active.zh}
                <span>{active.name}</span>
              </h3>
              <p>{active.summary}</p>
              <ul className="concept-points">
                {active.points.map((point) => (
                  <li key={point}>
                    <span className="concept-check">
                      <Check size={13} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <CodeBlock code={active.code} filename={active.filename} compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
