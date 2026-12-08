import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-pressed"> & {
  /** Selected state, exposed as aria-pressed */
  pressed?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};

/** Filter chip: a toggle button with aria-pressed. */
export function Chip({ pressed = false, icon, className, children, type = "button", ...rest }: Props) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full border px-[18px] text-sm font-semibold whitespace-nowrap transition-colors duration-300 ease-soft",
        pressed ? "border-jungle bg-jungle text-white" : "border-line-2 text-ink-2 hover:border-ink hover:text-ink",
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
