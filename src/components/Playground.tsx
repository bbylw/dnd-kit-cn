import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  DragDropProvider,
  useDroppable,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";
import { move } from "@dnd-kit/helpers";
import {
  Clock,
  GripVertical,
  Kanban,
  Keyboard,
  LayoutGrid,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { SectionHead } from "./SectionHead";

/* ---------------------------------- Kanban --------------------------------- */

type ColumnId = "backlog" | "doing" | "done";
type TaskTone = "blue" | "coral" | "lime" | "sun" | "ink";

interface Task {
  id: string;
  title: string;
  tag: string;
  tone: TaskTone;
  priority: "高" | "中" | "低";
  time: string;
  avatar: string;
  avatarColor: string;
}

type BoardItems = Record<ColumnId, Task[]>;

const COLUMNS: { id: ColumnId; title: string; subtitle: string; color: string }[] = [
  { id: "backlog", title: "待整理", subtitle: "还没排期，先放这里", color: "#ffd34e" },
  { id: "doing", title: "进行中", subtitle: "正在推进的事情", color: "#2f4bff" },
  { id: "done", title: "已完成", subtitle: "今天已经拿下的事", color: "#3a9b63" },
];

const COLUMN_IDS: ColumnId[] = ["backlog", "doing", "done"];

const INITIAL_BOARD: BoardItems = {
  backlog: [
    {
      id: "task-1",
      title: "设计站点首页视觉",
      tag: "设计",
      tone: "coral",
      priority: "高",
      time: "今天",
      avatar: "林",
      avatarColor: "#2f4bff",
    },
    {
      id: "task-2",
      title: "补齐键盘导航说明",
      tag: "文档",
      tone: "sun",
      priority: "中",
      time: "本周",
      avatar: "周",
      avatarColor: "#ff6b4a",
    },
    {
      id: "task-3",
      title: "整理 v0.5 迁移清单",
      tag: "文档",
      tone: "lime",
      priority: "低",
      time: "待定",
      avatar: "陈",
      avatarColor: "#12131a",
    },
  ],
  doing: [
    {
      id: "task-4",
      title: "实现看板跨列拖拽",
      tag: "开发",
      tone: "blue",
      priority: "高",
      time: "进行中",
      avatar: "许",
      avatarColor: "#2f4bff",
    },
    {
      id: "task-5",
      title: "打磨拖拽落点动效",
      tag: "动效",
      tone: "lime",
      priority: "中",
      time: "今天",
      avatar: "林",
      avatarColor: "#ff6b4a",
    },
  ],
  done: [
    {
      id: "task-6",
      title: "接入 @dnd-kit/react 0.5",
      tag: "开发",
      tone: "blue",
      priority: "高",
      time: "已完成",
      avatar: "许",
      avatarColor: "#12131a",
    },
  ],
};

const TASK_TITLES: Record<string, string> = Object.fromEntries(
  COLUMN_IDS.flatMap((column) => INITIAL_BOARD[column].map((task) => [task.id, task.title])),
);

function cloneBoard(board: BoardItems): BoardItems {
  return {
    backlog: board.backlog.map((task) => ({ ...task })),
    doing: board.doing.map((task) => ({ ...task })),
    done: board.done.map((task) => ({ ...task })),
  };
}

function TaskCard({ task, index, columnId }: { task: Task; index: number; columnId: ColumnId }) {
  const { ref, isDragging, isDropping } = useSortable({
    id: task.id,
    index,
    group: columnId,
    type: "item",
    accept: "item",
    transition: { duration: 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  });

  return (
    <li ref={ref} className="task-card" data-dragging={isDragging} data-dropping={isDropping}>
      <div className="task-card-inner">
        <div className="task-card-top">
          <span className={`task-tag task-tone-${task.tone}`}>{task.tag}</span>
          <span className="task-grip" aria-hidden="true">
            <GripVertical size={16} />
          </span>
        </div>
        <h4>{task.title}</h4>
        <div className="task-card-foot">
          <span className={`task-priority priority-${task.priority === "高" ? "high" : task.priority === "中" ? "mid" : "low"}`}>
            <i aria-hidden="true" />
            {task.priority}优先
          </span>
          <span className="task-time">
            <Clock size={12} aria-hidden="true" />
            {task.time}
          </span>
          <span className="task-avatar" style={{ background: task.avatarColor }} aria-hidden="true">
            {task.avatar}
          </span>
        </div>
      </div>
    </li>
  );
}

function BoardColumn({
  id,
  title,
  subtitle,
  color,
  tasks,
}: {
  id: ColumnId;
  title: string;
  subtitle: string;
  color: string;
  tasks: Task[];
}) {
  const { ref, isDropTarget } = useDroppable({
    id,
    type: "column",
    accept: "item",
    // Low priority: cards inside the column win collisions over the column itself.
    collisionPriority: 1,
  });

  return (
    <section
      ref={ref}
      className={`board-column${isDropTarget ? " is-over" : ""}`}
      data-over={isDropTarget}
      aria-label={`${title}，共 ${tasks.length} 张卡片`}
    >
      <header className="column-head">
        <div className="column-title">
          <span className="column-dot" style={{ background: color }} aria-hidden="true" />
          <h3>{title}</h3>
          <span className="column-count">{tasks.length}</span>
        </div>
        <p>{subtitle}</p>
      </header>

      {tasks.length === 0 ? (
        <div className="column-empty">
          <span>空空的</span>
          把卡片拖到这里
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task, index) => (
            <TaskCard key={task.id} task={task} index={index} columnId={id} />
          ))}
        </ul>
      )}
    </section>
  );
}

function KanbanBoard() {
  const [items, setItems] = useState<BoardItems>(() => cloneBoard(INITIAL_BOARD));
  const itemsRef = useRef(items);
  const snapshot = useRef<BoardItems>(cloneBoard(INITIAL_BOARD));
  const [hint, setHint] = useState("抓住任意卡片，拖到另一列，或上下调整顺序");

  const handleDragStart = (event: DragStartEvent) => {
    snapshot.current = cloneBoard(itemsRef.current);
    const source = event.operation.source;
    if (!source) return;
    const title = TASK_TITLES[String(source.id)];
    if (title) setHint(`正在移动「${title}」…`);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const next = move(itemsRef.current, event);
    if (next === itemsRef.current) return;
    itemsRef.current = next;
    setItems(next);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    if (event.canceled) {
      const restored = snapshot.current;
      itemsRef.current = restored;
      setItems(restored);
      setHint("已取消拖拽，卡片回到原位");
      return;
    }

    const source = event.operation.source;
    if (!source) return;
    const title = TASK_TITLES[String(source.id)] ?? "卡片";

    let foundColumn: ColumnId | undefined;
    let foundIndex = -1;
    for (const columnId of COLUMN_IDS) {
      const index = itemsRef.current[columnId].findIndex((task) => task.id === source.id);
      if (index !== -1) {
        foundColumn = columnId;
        foundIndex = index;
        break;
      }
    }

    const previousColumn = COLUMN_IDS.find((columnId) =>
      snapshot.current[columnId].some((task) => task.id === source.id),
    );
    const previousIndex = previousColumn
      ? snapshot.current[previousColumn].findIndex((task) => task.id === source.id)
      : -1;

    if (foundColumn && foundColumn === previousColumn && foundIndex === previousIndex) {
      setHint(`「${title}」停在原位，试试拖到其他列`);
      return;
    }

    const columnTitle = COLUMNS.find((column) => column.id === foundColumn)?.title ?? "新位置";
    setHint(`已把「${title}」移到「${columnTitle}」第 ${foundIndex + 1} 位`);
  };

  const doneCount = items.done.length;
  const totalCount = COLUMN_IDS.reduce((total, columnId) => total + items[columnId].length, 0);
  const progress = Math.round((doneCount / totalCount) * 100);

  return (
    <DragDropProvider onDragStart={handleDragStart} onDragOver={handleDragOver} onDragEnd={handleDragEnd}>
      <div className="kanban">
        <div className="kanban-columns">
          {COLUMNS.map((column) => (
            <BoardColumn
              key={column.id}
              id={column.id}
              title={column.title}
              subtitle={column.subtitle}
              color={column.color}
              tasks={items[column.id]}
            />
          ))}
        </div>

        <div className="board-status">
          <span className="board-hint" aria-live="polite">
            <Sparkles size={14} aria-hidden="true" />
            {hint}
          </span>
          <span
            className="board-progress"
            role="progressbar"
            aria-label="本周进度"
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-valuenow={doneCount}
          >
            本周进度 <strong>{doneCount}/{totalCount}</strong>
            <span className="progress-track" aria-hidden="true">
              <i style={{ width: `${progress}%` }} />
            </span>
          </span>
        </div>
      </div>
    </DragDropProvider>
  );
}

/* ---------------------------------- Mosaic --------------------------------- */

type MosaicTone = "blue" | "lime" | "coral" | "cream" | "sun" | "ink";

interface MosaicTileData {
  id: string;
  code: string;
  char: string;
  label: string;
  caption: string;
  tone: MosaicTone;
}

const MOSAIC_TILES: MosaicTileData[] = [
  { id: "tile-1", code: "01", char: "快", label: "乐观排序", caption: "拖拽时直接重排 DOM", tone: "blue" },
  { id: "tile-2", code: "02", char: "轻", label: "按需而轻", caption: "一个包起步，自动带上内核", tone: "lime" },
  { id: "tile-3", code: "03", char: "准", label: "碰撞检测", caption: "聪明判断落点与目标", tone: "coral" },
  { id: "tile-4", code: "04", char: "稳", label: "键盘可访问", caption: "空格抓起，方向键移动", tone: "cream" },
  { id: "tile-5", code: "05", char: "活", label: "插件扩展", caption: "按需组合传感器与插件", tone: "sun" },
  { id: "tile-6", code: "06", char: "美", label: "丝滑过渡", caption: "每次让位都恰到好处", tone: "ink" },
];

function MosaicCard({ tile, index }: { tile: MosaicTileData; index: number }) {
  const { ref, isDragging, isDropping } = useSortable({
    id: tile.id,
    index,
    type: "mosaic",
    accept: "mosaic",
    transition: { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  });

  return (
    <li ref={ref} className="mosaic-item" data-dragging={isDragging} data-dropping={isDropping}>
      <div className={`mosaic-card mosaic-${tile.tone}`}>
        <div className="mosaic-top">
          <span className="mosaic-code">{tile.code}</span>
          <GripVertical size={17} aria-hidden="true" />
        </div>
        <span className="mosaic-char" aria-hidden="true">
          {tile.char}
        </span>
        <div className="mosaic-copy">
          <strong>{tile.label}</strong>
          <span>{tile.caption}</span>
        </div>
        <span className="mosaic-shape" aria-hidden="true" />
      </div>
    </li>
  );
}

function MosaicBoard() {
  const [tiles, setTiles] = useState<MosaicTileData[]>(MOSAIC_TILES);
  const [hint, setHint] = useState("拖动任意一块拼贴，重新排列你的灵感板");

  const handleDragEnd = (event: DragEndEvent) => {
    if (event.canceled) {
      setHint("已取消，拼贴回到原位");
      return;
    }
    const { source } = event.operation;
    if (!source || !isSortable(source)) return;
    const { initialIndex, index } = source;
    if (initialIndex === index) {
      setHint("位置没有变化，换一块再拖拖看");
      return;
    }
    const moved = tiles[initialIndex];
    if (!moved) return;
    setTiles((previous) => move(previous, event));
    setHint(`「${moved.label}」已移到第 ${index + 1} 格`);
  };

  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <div className="mosaic-wrap">
        <ul className="mosaic-grid" aria-label="可排序的灵感拼贴">
          {tiles.map((tile, index) => (
            <MosaicCard key={tile.id} tile={tile} index={index} />
          ))}
        </ul>
        <div className="board-status">
          <span className="board-hint" aria-live="polite">
            <Sparkles size={14} aria-hidden="true" />
            {hint}
          </span>
          <span className="board-progress mosaic-meta">6 块拼贴 · 3 × 2 网格</span>
        </div>
      </div>
    </DragDropProvider>
  );
}

/* -------------------------------- Playground -------------------------------- */

type DemoKey = "board" | "mosaic";

const DEMOS: { key: DemoKey; label: string; sub: string; Icon: typeof Kanban }[] = [
  { key: "board", label: "任务看板", sub: "多列表 · 跨列拖拽", Icon: Kanban },
  { key: "mosaic", label: "灵感拼贴", sub: "网格 · 自由排序", Icon: LayoutGrid },
];

export function Playground() {
  const [demo, setDemo] = useState<DemoKey>("board");
  const [resetCount, setResetCount] = useState(0);

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const currentIndex = DEMOS.findIndex((item) => item.key === demo);
    let nextIndex = currentIndex;
    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = DEMOS.length - 1;
    else {
      const offset = event.key === "ArrowRight" ? 1 : -1;
      nextIndex = (currentIndex + offset + DEMOS.length) % DEMOS.length;
    }
    const nextKey = DEMOS[nextIndex].key;
    setDemo(nextKey);
    document.getElementById(`demo-tab-${nextKey}`)?.focus();
  };

  return (
    <section className="section playground" id="playground">
      <div className="playground-glow" aria-hidden="true" />
      <div className="container">
        <SectionHead
          dark
          index="02"
          label="演练场"
          title={
            <>
              亲手拖一拖，
              <br />
              比读十遍<span className="title-highlight">更清楚</span>。
            </>
          }
          description="下面两个小场景都由 @dnd-kit/react 实时驱动。试试点住任意卡片，把它拖到新的位置——鼠标、触摸、键盘都可以。"
        />

        <div className="playground-shell" data-reveal="up">
          <div className="playground-top">
            <div
              className="demo-tabs"
              role="tablist"
              aria-label="选择演示场景"
              aria-orientation="horizontal"
              onKeyDown={handleTabKeyDown}
            >
              {DEMOS.map((item) => {
                const Icon = item.Icon;
                const selected = demo === item.key;
                return (
                  <button
                    key={item.key}
                    id={`demo-tab-${item.key}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="demo-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`demo-tab${selected ? " is-active" : ""}`}
                    onClick={() => setDemo(item.key)}
                  >
                    <span className="demo-tab-icon">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="demo-tab-copy">
                      <strong>{item.label}</strong>
                      <small>{item.sub}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="playground-tools">
              <span className="live-pill">
                <i aria-hidden="true" />
                实时演示
              </span>
              <button type="button" className="reset-button" onClick={() => setResetCount((count) => count + 1)}>
                <RotateCcw size={15} aria-hidden="true" />
                重置演示
              </button>
            </div>
          </div>

          <div
            className="playground-body"
            id="demo-panel"
            role="tabpanel"
            aria-labelledby={`demo-tab-${demo}`}
          >
            <div className="playground-pane" hidden={demo !== "board"}>
              <KanbanBoard key={`board-${resetCount}`} />
            </div>
            <div className="playground-pane" hidden={demo !== "mosaic"}>
              <MosaicBoard key={`mosaic-${resetCount}`} />
            </div>
          </div>
        </div>

        <div className="playground-foot" data-reveal="up">
          <span>
            <Keyboard size={16} aria-hidden="true" />
            键盘也能玩：Tab 聚焦卡片，Space 抓起，方向键移动，Esc 取消。
          </span>
          <a
            href="https://dndkit.com/react/guides/multiple-sortable-lists"
            target="_blank"
            rel="noreferrer"
          >
            查看多列表官方指南
          </a>
        </div>
      </div>
    </section>
  );
}
