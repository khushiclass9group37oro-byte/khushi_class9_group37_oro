import { useState } from 'react';
import { Info } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/learningData';

interface TermTooltipProps {
  term: string;
  customDefinition?: string;
}

export function TermTooltip({ term, customDefinition }: TermTooltipProps) {
  const [open, setOpen] = useState(false);
  const definition = customDefinition || GLOSSARY_TERMS[term];

  if (!definition) return <span>{term}</span>;

  return (
    <span className="relative inline-flex items-center gap-1 align-baseline">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="inline-flex items-center gap-0.5 font-medium text-[#142B4A] border-b border-dashed border-[#38BDF8] hover:text-[#0284C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
        aria-label={`Explain ${term}`}
      >
        <span>{term}</span>
        <Info className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-40 w-64 rounded-xl bg-[#142B4A] text-white text-xs leading-relaxed p-3 shadow-lg pointer-events-none"
        >
          <span className="block font-semibold text-[#38BDF8] mb-0.5">{term}</span>
          <span>{definition}</span>
        </span>
      )}
    </span>
  );
}
