import { Minus, Plus } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  note?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
};

const roundButton =
  "inline-flex size-10 items-center justify-center rounded-full border border-line-2 text-ink-2 transition-colors duration-300 ease-soft hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line-2";

/** Number stepper for guests: label + note on the left, − value + on the right. */
export function Stepper({ label, note, value, min = 0, max = 99, onChange, className }: Props) {
  const id = useId();
  const labelId = `${id}-label`;

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className={cn("flex items-center justify-between gap-4 rounded-2xl border border-line px-[18px] py-4", className)}
    >
      <div className="flex flex-col">
        <span id={labelId} className="font-bold">
          {label}
        </span>
        {note && <span className="text-[12.5px] text-ink-3">{note}</span>}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className={roundButton}
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus size={16} strokeWidth={1.6} aria-hidden />
        </button>
        <output aria-live="polite" className="w-[18px] text-center font-bold tabular-nums">
          {value}
        </output>
        <button
          type="button"
          className={roundButton}
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus size={16} strokeWidth={1.6} aria-hidden />
        </button>
      </div>
    </div>
  );
}
