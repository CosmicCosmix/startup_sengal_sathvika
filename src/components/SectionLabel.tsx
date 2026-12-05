interface SectionLabelProps {
  label: string;
  className?: string;
}

export function SectionLabel({ label, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <span
        className="inline-block h-[1.5px] w-9 shrink-0 bg-[#F36B16]"
        aria-hidden="true"
      />
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#111111]">
        {label}
      </span>
    </div>
  );
}
