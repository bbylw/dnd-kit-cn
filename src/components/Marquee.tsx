import { Asterisk } from "lucide-react";

const MARQUEE_ITEMS = [
  { text: "React", accent: false },
  { text: "Vue", accent: true },
  { text: "Svelte", accent: false },
  { text: "Solid", accent: false },
  { text: "TypeScript", accent: true },
  { text: "乐观排序", accent: false },
  { text: "键盘可访问", accent: false },
  { text: "插件化扩展", accent: true },
  { text: "无需额外包裹节点", accent: false },
  { text: "MIT License", accent: true },
];

const LOOP = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {LOOP.map((item, index) => (
              <span className={`marquee-item${item.accent ? " is-accent" : ""}`} key={`${group}-${index}`}>
                {item.text}
                <Asterisk size={18} strokeWidth={2.4} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
