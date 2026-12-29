import type { CSSProperties } from "react";
import { ArrowUpRight, Keyboard, Plug, Sparkles, Zap } from "lucide-react";
import { SectionHead } from "./SectionHead";

const FRAMEWORK_CHIPS = [
  { name: "React", color: "#61dafb" },
  { name: "Vue", color: "#42b883" },
  { name: "Svelte", color: "#ff5a2e" },
  { name: "Solid", color: "#7b9cff" },
  { name: "TS", color: "#3178c6" },
];

const SCENARIOS = ["列表", "看板", "网格", "嵌套", "2D 画布", "虚拟列表"];

export function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <SectionHead
          index="01"
          label="为什么是 dnd-kit"
          title={
            <>
              不止「能拖」，
              <br />
              还<span className="title-highlight">好用到上瘾</span>。
            </>
          }
          description="从一行 ref 到复杂的多容器看板，dnd-kit 把该难的都处理好，把该简单的留给你。下面是它让人上头的五个理由。"
        />

        <div className="bento">
          <article className="feature-card feature-frameworks" data-reveal="up">
            <div className="feature-card-top">
              <span className="feature-tag">01 · 框架无关</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </div>
            <h3>一套内核，五种写法。</h3>
            <p>
              抽象内核、DOM 实现、框架适配层层拆开。React、Vue、Svelte、Solid 或原生 TypeScript，共享同一套概念与能力。
            </p>

            <div className="arch-mini" aria-hidden="true">
              <div className="arch-adapters">
                {FRAMEWORK_CHIPS.map((item) => (
                  <span className="arch-chip" key={item.name}>
                    <i style={{ background: item.color }} />
                    {item.name}
                  </span>
                ))}
              </div>
              <div className="arch-connector">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="arch-mini-layer arch-mini-dom">
                <div>
                  <strong>@dnd-kit/dom</strong>
                  <span>DOM 实现 · 传感器 · 插件 · 碰撞检测</span>
                </div>
                <span className="arch-mini-badge">适配层</span>
              </div>
              <div className="arch-mini-layer arch-mini-core">
                <div>
                  <strong>@dnd-kit/abstract</strong>
                  <span>与框架无关的拖放模型</span>
                </div>
                <span className="arch-mini-badge">内核</span>
              </div>
            </div>
          </article>

          <article className="feature-card feature-perf" data-reveal="up" style={{ "--reveal-delay": "90ms" } as CSSProperties}>
            <div className="feature-card-top">
              <span className="feature-tag">02 · 丝滑手感</span>
              <Zap size={20} aria-hidden="true" />
            </div>
            <h3>拖起来，像在滑冰。</h3>
            <p>
              乐观排序默认开启：拖拽过程中直接重排 DOM，无需在每次 dragover 时触发框架重渲染。松手之后，React 状态才优雅落位。
            </p>

            <div className="perf-panel" aria-hidden="true">
              <div className="perf-panel-head">
                <span className="perf-panel-title">
                  <i />
                  拖拽中
                </span>
                <span className="perf-panel-chip">Optimistic</span>
              </div>
              <div className="perf-row">
                <span>帧率</span>
                <div className="perf-bar">
                  <i style={{ width: "92%" }} />
                </div>
                <strong>丝滑</strong>
              </div>
              <div className="perf-row">
                <span>响应</span>
                <div className="perf-bar">
                  <i style={{ width: "84%" }} />
                </div>
                <strong>跟手</strong>
              </div>
              <div className="perf-row">
                <span>落点</span>
                <div className="perf-bar">
                  <i style={{ width: "96%" }} />
                </div>
                <strong>精准</strong>
              </div>
              <div className="perf-tags">
                <span>乐观排序</span>
                <span>300ms 缓动</span>
                <span>少重渲染</span>
              </div>
            </div>
          </article>

          <article className="feature-card feature-a11y" data-reveal="up">
            <div className="feature-card-top">
              <span className="feature-tag">03 · 天生可访问</span>
              <Keyboard size={20} aria-hidden="true" />
            </div>
            <h3>键盘，也能拖着走。</h3>
            <p>
              键盘传感器、焦点管理与 ARIA 语义都是默认能力。按空格抓起卡片，用方向键移动位置，按 Esc 随时取消。
            </p>

            <div className="keys-visual" aria-hidden="true">
              <div className="keys-row">
                <span className="keycap keycap-wide">Space</span>
                <span className="keys-plus">+</span>
                <span className="keycap">↑</span>
                <span className="keycap">↓</span>
                <span className="keycap">←</span>
                <span className="keycap">→</span>
              </div>
              <div className="keys-row">
                <span className="keycap keycap-esc">Esc</span>
                <span className="keys-caption">抓起 · 移动 · 取消，全都不需要鼠标</span>
              </div>
            </div>
            <div className="feature-foot">
              <span className="foot-dot" />
              KeyboardSensor 已内置
            </div>
          </article>

          <article className="feature-card feature-extend" data-reveal="up" style={{ "--reveal-delay": "90ms" } as CSSProperties}>
            <div className="feature-card-top">
              <span className="feature-tag">04 · 完全可扩展</span>
              <Plug size={20} aria-hidden="true" />
            </div>
            <h3>不够用？插进去。</h3>
            <p>
              插件、传感器、修饰器、碰撞检测算法，都能按需替换或叠加。默认配置足够好用，扩展点也从不藏着掖着。
            </p>

            <div className="extend-visual" aria-hidden="true">
              <div className="extend-row">
                <span className="extend-name">Sensors</span>
                <span className="extend-desc">鼠标 / 触摸 / 键盘输入</span>
                <span className="extend-plug" />
              </div>
              <div className="extend-row">
                <span className="extend-name">Modifiers</span>
                <span className="extend-desc">约束、吸附与变换</span>
                <span className="extend-plug" />
              </div>
              <div className="extend-row">
                <span className="extend-name">Plugins</span>
                <span className="extend-desc">排序、反馈、自动滚动</span>
                <span className="extend-plug" />
              </div>
            </div>
          </article>

          <article className="feature-card feature-use" data-reveal="up" style={{ "--reveal-delay": "160ms" } as CSSProperties}>
            <div className="feature-card-top">
              <span className="feature-tag">05 · 场景不设限</span>
              <Sparkles size={20} aria-hidden="true" />
            </div>
            <h3>从清单，到 2D 画布。</h3>
            <p>
              列表、网格、多容器、嵌套上下文、可变尺寸、虚拟列表，甚至 2D 游戏。常见的难场景，都有清晰的构建路径。
            </p>

            <div className="scenario-grid" aria-hidden="true">
              {SCENARIOS.map((item, index) => (
                <span
                  className={`scenario-tile${index === 1 ? " is-active" : ""}${index === 4 ? " is-coral" : ""}`}
                  key={item}
                >
                  <i>{String(index + 1).padStart(2, "0")}</i>
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
