import { ArrowUpRight } from "lucide-react";
import { Brand } from "./Logo";

const EXPLORE_LINKS = [
  { label: "特性", href: "#features" },
  { label: "演练场", href: "#playground" },
  { label: "核心概念", href: "#concepts" },
  { label: "快速上手", href: "#quickstart" },
  { label: "生态与适配器", href: "#ecosystem" },
];

const RESOURCE_LINKS = [
  { label: "GitHub 仓库", href: "https://github.com/clauderic/dnd-kit" },
  { label: "官方文档", href: "https://dndkit.com/" },
  { label: "React 快速开始", href: "https://dndkit.com/react/quickstart" },
  { label: "更新日志", href: "https://dndkit.com/changelog" },
  { label: "官方示例集", href: "https://examples.dndkit.com/" },
];

const COMMUNITY_LINKS = [
  { label: "参与贡献", href: "https://github.com/clauderic/dnd-kit/blob/main/CONTRIBUTING.md" },
  { label: "问题反馈", href: "https://github.com/clauderic/dnd-kit/issues" },
  { label: "Slack 社区", href: "https://dnd-kit.slack.com/" },
  { label: "npm 包", href: "https://www.npmjs.com/package/@dnd-kit/react" },
];

const STACK_BADGES = ["Vite+ 1.12", "pnpm 12", "React 19", "@dnd-kit/react 0.5.4"];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand brand-footer" aria-label="dnd-kit 中文站，回到顶部">
              <Brand />
            </a>
            <p>
              用拖拽的方式，认识 dnd-kit。
              <br />
              一个为中文开发者准备的交互式学习站。
            </p>
            <div className="footer-badges">
              {STACK_BADGES.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          </div>

          <nav className="footer-col" aria-label="站内导航">
            <h3>探索</h3>
            <ul>
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="官方资源">
            <h3>资源</h3>
            <ul>
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="社区链接">
            <h3>社区</h3>
            <ul>
              {COMMUNITY_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© 2026 dnd-kit 中文站 · 社区维护，非官方站点。</p>
          <p>内容基于 dnd-kit 官方仓库与文档整理，版权归原作者所有。</p>
        </div>
      </div>
    </footer>
  );
}
