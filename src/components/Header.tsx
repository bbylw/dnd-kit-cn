import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Brand } from "./Logo";
import { GithubIcon } from "./GithubIcon";

const NAV_ITEMS = [
  { id: "features", label: "特性" },
  { id: "playground", label: "演练场" },
  { id: "concepts", label: "核心概念" },
  { id: "quickstart", label: "快速上手" },
  { id: "ecosystem", label: "生态" },
];

const GITHUB_URL = "https://github.com/clauderic/dnd-kit";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = (restoreFocus: boolean) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, root.scrollTop / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => section !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const main = document.getElementById("main");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    const skipLink = document.querySelector<HTMLElement>(".skip-link");
    for (const element of [main, footer, skipLink]) {
      element?.setAttribute("inert", "");
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        window.requestAnimationFrame(() => toggleRef.current?.focus());
        return;
      }

      if (event.key !== "Tab") return;
      const focusables = [
        toggleRef.current,
        ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []),
      ].filter((element): element is HTMLElement => element !== null);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      for (const element of [main, footer, skipLink]) {
        element?.removeAttribute("inert");
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a href="#top" className="brand" aria-label="dnd-kit，回到顶部" onClick={() => setMenuOpen(false)}>
          <Brand />
        </a>

        <nav className="nav-links" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${active === item.id ? " is-active" : ""}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-github" href={GITHUB_URL} target="_blank" rel="noreferrer">
            <GithubIcon size={16} />
            <span>GitHub</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      </div>

      {menuOpen ? (
        <>
          <button
            type="button"
            className="mobile-menu-backdrop"
            aria-label="关闭导航菜单"
            tabIndex={-1}
            onClick={() => closeMenu(true)}
          />
          <div
            ref={menuRef}
            className="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="导航菜单"
          >
            <nav className="mobile-nav" aria-label="移动端导航">
              {NAV_ITEMS.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-link${active === item.id ? " is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mobile-index">0{index + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu-foot">
              <a className="btn btn-primary btn-sm" href={GITHUB_URL} target="_blank" rel="noreferrer">
                <GithubIcon size={16} />
                在 GitHub 查看
              </a>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
