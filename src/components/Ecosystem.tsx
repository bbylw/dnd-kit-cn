import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Atom, Sparkles } from "lucide-react";
import { SectionHead } from "./SectionHead";

interface Framework {
  name: string;
  pkg: string;
  desc: string;
  href: string;
  tone: "react" | "vue" | "svelte" | "solid" | "ts";
  mark: string;
  badge?: string;
  wide?: boolean;
}

const FRAMEWORKS: Framework[] = [
  {
    name: "React",
    pkg: "@dnd-kit/react",
    desc: "组件与 Hooks 的薄封装，新一代官方推荐写法。",
    href: "https://dndkit.com/react/quickstart",
    tone: "react",
    mark: "React",
    badge: "本站演示",
  },
  {
    name: "Vue",
    pkg: "@dnd-kit/vue",
    desc: "组合式 API，与 Vue 的响应式自然配合。",
    href: "https://dndkit.com/vue/quickstart",
    tone: "vue",
    mark: "V",
  },
  {
    name: "Svelte",
    pkg: "@dnd-kit/svelte",
    desc: "基于 Svelte 5 runes 的轻量绑定。",
    href: "https://dndkit.com/svelte/quickstart",
    tone: "svelte",
    mark: "S",
  },
  {
    name: "Solid",
    pkg: "@dnd-kit/solid",
    desc: "细粒度响应式，几乎没有额外开销。",
    href: "https://dndkit.com/solid/quickstart",
    tone: "solid",
    mark: "◆",
  },
  {
    name: "TypeScript",
    pkg: "@dnd-kit/dom",
    desc: "不依赖框架的 DOM 实现，直接增强原生元素，适合任何前端项目。",
    href: "https://dndkit.com/quickstart",
    tone: "ts",
    mark: "TS",
    wide: true,
  },
];

const ADAPTERS = ["React", "Vue", "Svelte", "Solid"];

export function Ecosystem() {
  return (
    <section className="section ecosystem" id="ecosystem">
      <div className="container">
        <SectionHead
          index="05"
          label="生态与适配器"
          title={
            <>
              一套内核，
              <br />
              适配<span className="title-highlight">你的技术栈</span>。
            </>
          }
          description="不管项目用 React 还是原生 TypeScript，都有对应的入口。底层概念相通，换框架不用重学一遍。"
        />

        <div className="ecosystem-grid">
          <div className="arch-card" data-reveal="up">
            <div className="arch-card-head">
              <span className="arch-kicker">分层架构</span>
              <span className="arch-tag">monorepo</span>
            </div>

            <div className="arch-stack">
              <div className="arch-layer arch-layer-adapters">
                <span className="arch-layer-label">适配层</span>
                <div className="arch-pills">
                  {ADAPTERS.map((adapter) => (
                    <span key={adapter}>{adapter}</span>
                  ))}
                </div>
              </div>

              <span className="arch-arrow" aria-hidden="true">
                <ArrowDown size={16} strokeWidth={2.4} />
              </span>

              <div className="arch-layer arch-layer-helpers">
                <span className="arch-layer-label">状态助手</span>
                <div>
                  <code>@dnd-kit/helpers</code>
                  <p>move · swap · arrayMove，配合乐观排序更新状态</p>
                </div>
              </div>

              <span className="arch-arrow" aria-hidden="true">
                <ArrowDown size={16} strokeWidth={2.4} />
              </span>

              <div className="arch-layer arch-layer-dom">
                <span className="arch-layer-label">DOM 实现</span>
                <div>
                  <code>@dnd-kit/dom</code>
                  <p>Draggable · Droppable · Sortable · Sensors · Plugins</p>
                </div>
              </div>

              <span className="arch-arrow" aria-hidden="true">
                <ArrowDown size={16} strokeWidth={2.4} />
              </span>

              <div className="arch-layer arch-layer-core">
                <span className="arch-layer-label">内核</span>
                <div>
                  <code>@dnd-kit/abstract</code>
                  <p>与框架无关的拖放模型、插件系统与事件</p>
                </div>
              </div>
            </div>

            <div className="arch-card-foot">
              <Sparkles size={15} strokeWidth={2.2} aria-hidden="true" />
              上层可以换，概念与能力保持一致。
            </div>
          </div>

          <div className="framework-grid">
            {FRAMEWORKS.map((framework, index) => (
              <a
                key={framework.name}
                className={`framework-card framework-${framework.tone}${framework.wide ? " is-wide" : ""}`}
                href={framework.href}
                target="_blank"
                rel="noreferrer"
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
              >
                <div className="framework-top">
                  <span className={`framework-logo framework-logo-${framework.tone}`}>
                    {framework.tone === "react" ? (
                      <Atom size={24} strokeWidth={2.2} aria-hidden="true" />
                    ) : (
                      framework.mark
                    )}
                  </span>
                </div>
                <span className="framework-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
                <div className="framework-body">
                  <h3>
                    {framework.name}
                    {framework.badge ? <span className="framework-badge">{framework.badge}</span> : null}
                  </h3>
                  <code>{framework.pkg}</code>
                  <p>{framework.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
