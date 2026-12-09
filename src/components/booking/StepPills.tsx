import { Check } from "lucide-react";
import { bookPage } from "@/content/site";
import { cn } from "@/lib/utils";

type Props = {
  current: 1 | 2 | 3;
  onGo: (step: 1 | 2 | 3) => void;
};

/** Three step pills. The current step is dark with a gold dot; finished steps can be revisited; later ones are disabled. */
export function StepPills({ current, onGo }: Props) {
  return (
    <ol aria-label={bookPage.stepsLabel} className="flex flex-wrap gap-2">
      {bookPage.steps.map((label, i) => {
        const n = (i + 1) as 1 | 2 | 3;
        const isCurrent = n === current;
        const isDone = n < current;
        return (
          <li key={label}>
            <button
              type="button"
              onClick={() => onGo(n)}
              disabled={n > current}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "inline-flex h-[46px] items-center gap-2.5 rounded-full border pr-[18px] pl-2 text-sm font-bold transition-colors duration-300 disabled:cursor-not-allowed",
                isCurrent ? "border-jungle bg-jungle text-white" : "border-line-2 text-ink-2 enabled:hover:border-ink enabled:hover:text-ink",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "grid size-[30px] place-items-center rounded-full text-[13px]",
                  isCurrent ? "bg-gold text-jungle" : isDone ? "bg-jungle-3 text-white" : "bg-sand-2 text-ink-2",
                )}
              >
                {isDone ? <Check size={14} strokeWidth={2.4} /> : n}
              </span>
              {/* "Step 2: Villa", so the pill isn't named like the step's own buttons */}
              <span className="sr-only">{bookPage.stepPrefix(n)}</span>
              {label}
              {isDone && <span className="sr-only">({bookPage.done})</span>}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
