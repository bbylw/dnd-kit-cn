import { useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Check, Lightbulb } from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import { SectionHead } from "./SectionHead";

type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

const PACKAGE_MANAGERS: PackageManager[] = ["pnpm", "npm", "yarn", "bun"];

const INSTALL_COMMANDS: Record<PackageManager, string> = {
  pnpm: "pnpm add @dnd-kit/react @dnd-kit/helpers",
  npm: "npm install @dnd-kit/react @dnd-kit/helpers",
  yarn: "yarn add @dnd-kit/react @dnd-kit/helpers",
  bun: "bun add @dnd-kit/react @dnd-kit/helpers",
};

const PROVIDER_CODE = `import {DragDropProvider} from '@dnd-kit/react';

export default function App() {
  return (
    <DragDropProvider
      onDragEnd={({operation}) => {
        console.log('放下：', operation.source?.id);
      }}
    >
      <Board />
    </DragDropProvider>
  );
}`;

const SORTABLE_CODE = `import {useState} from 'react';
import {DragDropProvider} from '@dnd-kit/react';
import {useSortable} from '@dnd-kit/react/sortable';
import {move} from '@dnd-kit/helpers';

function Card({id, index}) {
  const {ref, isDragging} = useSortable({id, index});

  return (
    <li ref={ref} data-dragging={isDragging}>
      {id}
    </li>
  );
}

export default function App() {
  const [items, setItems] = useState(['设计', '开发', '测试']);

  return (
    <DragDropProvider
      onDragEnd={(event) => setItems((items) => move(items, event))}
    >
      <ul>
        {items.map((id, index) => (
          <Card key={id} id={id} index={index} />
        ))}
      </ul>
    </DragDropProvider>
  );
}`;

interface Step {
  key: "install" | "provider" | "sortable";
  tab: string;
  title: string;
  desc: string;
  filename: string;
  badge: string;
  code: string;
}

const STEPS: Step[] = [
  {
    key: "install",
    tab: "安装",
    title: "装好 React 适配器",
    desc: "只需要一个包，DOM 层与抽象内核会自动装好；做排序时再加上 helpers，一次装齐。",
    filename: "终端",
    badge: "1 个命令",
    code: INSTALL_COMMANDS.pnpm,
  },
  {
    key: "provider",
    tab: "挂载",
    title: "用 DragDropProvider 包住界面",
    desc: "Provider 为子树创建独立的拖放上下文，并接管事件、传感器与插件。一个页面可以同时存在多个互不干扰的上下文。",
    filename: "App.tsx",
    badge: "3 行起步",
    code: PROVIDER_CODE,
  },
  {
    key: "sortable",
    tab: "连接",
    title: "给元素接上 ref，就能排序",
    desc: "useSortable 让每个元素既能被拖，也能接收其他元素。在 onDragEnd 里用 move 更新数组，新的顺序就写回状态了。",
    filename: "SortableList.tsx",
    badge: "可复制运行",
    code: SORTABLE_CODE,
  },
];

export function QuickStart() {
  const [activeStep, setActiveStep] = useState(0);
  const [packageManager, setPackageManager] = useState<PackageManager>("pnpm");
  const step = STEPS[activeStep];

  const handleStepKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let nextIndex = activeStep;
    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = STEPS.length - 1;
    else if (event.key === "ArrowDown") nextIndex = (activeStep + 1) % STEPS.length;
    else nextIndex = (activeStep - 1 + STEPS.length) % STEPS.length;
    setActiveStep(nextIndex);
    document.getElementById(`quick-tab-${STEPS[nextIndex].key}`)?.focus();
  };

  const handleManagerKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const currentIndex = PACKAGE_MANAGERS.indexOf(packageManager);
    let nextIndex = currentIndex;
    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = PACKAGE_MANAGERS.length - 1;
    else {
      const offset = event.key === "ArrowRight" ? 1 : -1;
      nextIndex = (currentIndex + offset + PACKAGE_MANAGERS.length) % PACKAGE_MANAGERS.length;
    }
    const nextManager = PACKAGE_MANAGERS[nextIndex];
    setPackageManager(nextManager);
    document.getElementById(`pm-tab-${nextManager}`)?.focus();
  };

  const activeCode = step.key === "install" ? INSTALL_COMMANDS[packageManager] : step.code;
  const activeFilename = step.key === "install" ? `${packageManager} · 终端` : step.filename;

  return (
    <section className="section quickstart" id="quickstart">
      <span className="quick-star quick-star-1" aria-hidden="true">
        ✦
      </span>
      <span className="quick-star quick-star-2" aria-hidden="true">
        ✦
      </span>
      <span className="quick-ring" aria-hidden="true" />

      <div className="container">
        <SectionHead
          index="04"
          label="快速上手"
          title={
            <>
              五分钟，
              <br />
              跑起<span className="title-highlight title-highlight-ink">第一个拖放交互</span>。
            </>
          }
          description="不用先读完成百上千页文档。跟着三步走，你会得到一个真正能拖、能排序、还能用键盘操作的列表。"
        />

        <div className="quickstart-grid">
          <div className="quickstart-side" data-reveal="up">
            <div
              className="quick-steps"
              role="tablist"
              aria-label="快速上手步骤"
              aria-orientation="vertical"
              onKeyDown={handleStepKeyDown}
            >
              {STEPS.map((item, index) => {
                const selected = index === activeStep;
                return (
                  <button
                    key={item.key}
                    id={`quick-tab-${item.key}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="quick-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`quick-step${selected ? " is-active" : ""}`}
                    onClick={() => setActiveStep(index)}
                  >
                    <span className="quick-step-num">0{index + 1}</span>
                    <span className="quick-step-copy">
                      <span className="quick-step-label">{item.tab}</span>
                      <strong>{item.title}</strong>
                      <small>{item.desc}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="quick-tip">
              <span className="quick-tip-icon">
                <Lightbulb size={20} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div>
                <strong>动手试一下</strong>
                <p>按空格抓起卡片，用方向键移动，按 Esc 取消。键盘操作是默认能力，不用额外配置。</p>
              </div>
            </div>
          </div>

          <div
            className="quickstart-code"
            id="quick-panel"
            role="tabpanel"
            aria-labelledby={`quick-tab-${step.key}`}
            data-reveal="up"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            {step.key === "install" ? (
              <div
                className="pm-tabs"
                role="radiogroup"
                aria-label="选择包管理器"
                onKeyDown={handleManagerKeyDown}
              >
                {PACKAGE_MANAGERS.map((manager) => {
                  const selected = packageManager === manager;
                  return (
                    <button
                      key={manager}
                      id={`pm-tab-${manager}`}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      className={`pm-tab${selected ? " is-active" : ""}`}
                      onClick={() => setPackageManager(manager)}
                    >
                      {manager}
                    </button>
                  );
                })}
              </div>
            ) : null}

            <CodeBlock code={activeCode} filename={activeFilename} badge={step.badge} />

            {step.key === "install" ? (
              <div className="quick-packages" role="group" aria-label="安装后包含的包">
                <div className="quick-packages-head">
                  <span>安装后，你会得到</span>
                  <small>一次装齐，不折腾</small>
                </div>
                <ul>
                  <li>
                    <code>@dnd-kit/react</code>
                    <span>React 组件与 Hooks</span>
                    <em>直接使用</em>
                  </li>
                  <li>
                    <code>@dnd-kit/helpers</code>
                    <span>move · swap 状态助手</span>
                    <em>直接使用</em>
                  </li>
                  <li>
                    <code>@dnd-kit/dom</code>
                    <span>DOM 实现与传感器</span>
                    <em>自动安装</em>
                  </li>
                  <li>
                    <code>@dnd-kit/abstract</code>
                    <span>框架无关内核</span>
                    <em>自动安装</em>
                  </li>
                </ul>
              </div>
            ) : null}

            <div className="quick-code-foot">
              <span>
                <Check size={14} strokeWidth={2.8} aria-hidden="true" />
                示例基于 @dnd-kit/react 0.5.x
              </span>
              <a href="https://dndkit.com/react/quickstart" target="_blank" rel="noreferrer">
                官方 React 快速开始
              </a>
            </div>
          </div>
        </div>

        <div className="quick-stats" data-reveal="up">
          <div className="quick-stat">
            <strong>1</strong>
            <span>
              个必需依赖
              <br />
              @dnd-kit/react
            </span>
          </div>
          <div className="quick-stat">
            <strong>3</strong>
            <span>
              步跑通
              <br />
              安装 · 挂载 · 连接
            </span>
          </div>
          <div className="quick-stat">
            <strong>0</strong>
            <span>
              额外配置
              <br />
              键盘能力默认开启
            </span>
          </div>
          <div className="quick-stat">
            <strong>MIT</strong>
            <span>
              开源协议
              <br />
              商用、修改都自由
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
