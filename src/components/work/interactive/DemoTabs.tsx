"use client";

type Tab = { id: string; label: string };

export function DemoTabs({
  tabs,
  value,
  onChange,
  label,
  className,
  tabClassName,
  activeClassName,
}: {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
  tabClassName: string;
  activeClassName: string;
}) {
  return (
    <div role="tablist" aria-label={label} className={`flex flex-wrap gap-2 ${className ?? ""}`}>
      {tabs.map((tab) => {
        const selected = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`${tabClassName} ${selected ? activeClassName : ""}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
