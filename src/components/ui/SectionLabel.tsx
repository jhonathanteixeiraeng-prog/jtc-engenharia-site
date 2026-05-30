interface SectionLabelProps {
  text: string;
  light?: boolean;
}

export function SectionLabel({ text, light = false }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-4 h-[2px] bg-orange-brand" />
      <span className={`text-xs font-body font-semibold uppercase tracking-[0.08em] ${light ? 'text-orange-brand' : 'text-orange-brand'}`}>
        {text}
      </span>
    </div>
  );
}
