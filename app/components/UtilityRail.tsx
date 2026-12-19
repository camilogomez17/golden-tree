"use client";
import { useState } from "react";

type Group = {
  label: string;
  icon: string;
  items: { label: string; value: string; href?: string }[];
};

const iconPaths: Record<string, string[]> = {
  purchases: ["M6 3h12l4 6-10 12L2 9l4-6Z", "M2 9h20", "M9 3l-2 6 5 12 5-12-2-6"],
  services: ["m14.7 6.3 3 3", "M21 3a6 6 0 0 1-7.9 7.9l-8.5 8.5a2.1 2.1 0 0 1-3-3l8.5-8.5A6 6 0 0 1 18 1l-3.3 3.3 3 3L21 3Z"],
  gallery: ["M3 3h18v18H3z", "M8 7h.01", "m3 17 5-5 4 4 4-6 5 6"],
};

function UtilityIcon({ icon }: { icon: string }) {
  const paths = iconPaths[icon];
  if (!paths) return <span aria-hidden="true">{icon}</span>;
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

export default function UtilityRail({ groups, label }: { groups: Group[]; label: string }) {
  const [active, setActive] = useState(0);
  if (!groups.length) return null;
  const selected = Math.min(active, groups.length - 1);
  const content = (group: Group) => (
    <div className="utility-contact">
      {group.items.map((item) => (
        <div key={item.label}>
          <strong>{item.label}</strong>
          {item.href ? <a className="utility-link-button" href={item.href}>{item.value}</a> : <span>{item.value}</span>}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <aside className="hotel-utility-rail" aria-label={label}>
        <div className="hotel-utility-inner">
          {groups.map((group) => (
            <div key={group.label} className="utility-group">
              <div className="utility-group-heading"><UtilityIcon icon={group.icon} /><span>{group.label}</span></div>
              {content(group)}
            </div>
          ))}
        </div>
      </aside>
      <div className="hotel-utility-mobile" aria-label={label}>
        <div className="hotel-utility-tabs" role="group" aria-label={label}>
          {groups.map((group, i) => (
            <button key={group.label} type="button" aria-pressed={selected === i}
              className={selected === i ? "is-active" : ""} onClick={() => setActive(i)}>
              <UtilityIcon icon={group.icon} />{group.label}
            </button>
          ))}
        </div>
        <div className="hotel-utility-panel">{content(groups[selected])}</div>
      </div>
    </>
  );
}
