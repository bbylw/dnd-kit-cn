import type { ReactNode } from "react";

interface SectionHeadProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  dark?: boolean;
  center?: boolean;
}

export function SectionHead({ index, label, title, description, dark = false, center = false }: SectionHeadProps) {
  return (
    <div
      className={`section-head${dark ? " is-dark" : ""}${center ? " is-center" : ""}`}
      data-reveal="up"
    >
      <div className="section-head-main">
        <div className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-line" aria-hidden="true" />
          <span className="eyebrow-label">{label}</span>
        </div>
        <h2 className="section-title">{title}</h2>
      </div>
      {description ? <p className="section-desc">{description}</p> : null}
    </div>
  );
}
