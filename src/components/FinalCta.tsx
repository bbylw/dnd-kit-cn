import { ArrowUpRight, GripVertical, Sparkles } from "lucide-react";
import { GithubIcon } from "./GithubIcon";

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="cta-title">
      <div className="cta-backdrop" aria-hidden="true">
        <span className="cta-ring cta-ring-1" />
        <span className="cta-ring cta-ring-2" />
        <span className="cta-spark cta-spark-1">✦</span>
        <span className="cta-spark cta-spark-2">✦</span>
      </div>

      <div className="cta-float cta-float-left" aria-hidden="true">
        <span className="cta-float-icon">
          <GripVertical size={17} />
        </span>
        <span>
          <strong>拖我一下</strong>
          <small>然后放手</small>
        </span>
      </div>

      <div className="cta-float cta-float-right" aria-hidden="true">
        <span>DROP!</span>
        <Sparkles size={17} />
      </div>

      <div className="container cta-inner" data-reveal="up">
        <span className="cta-eyebrow">
          <Sparkles size={15} strokeWidth={2.4} aria-hidden="true" />
          准备好了吗？
        </span>
        <h2 id="cta-title">
          把下一种交互，
          <br />
          <span>拖进现实。</span>
        </h2>
        <p>从一张卡片开始，构建让人忍不住多拖两下的界面。dnd-kit 已经就位，接下来看你的。</p>
        <div className="cta-actions">
          <a className="btn btn-lime btn-lg" href="https://github.com/clauderic/dnd-kit" target="_blank" rel="noreferrer">
            <GithubIcon size={18} />
            查看 GitHub 仓库
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="btn btn-ghost-light btn-lg" href="https://dndkit.com/" target="_blank" rel="noreferrer">
            打开官方文档
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="cta-note">MIT License · 免费开源 · 由社区共同维护</div>
      </div>
    </section>
  );
}
