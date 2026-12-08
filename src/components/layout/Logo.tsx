import { Link } from "react-router-dom";
import { brand } from "@/content/site";
import { cn } from "@/lib/utils";

/** Circle mark with a palm over the horizon. */
export function LogoMark({ size = 34, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      className={cn("shrink-0", className)}
    >
      <circle cx="20" cy="20" r="18.5" />
      <path d="M8 26h24M11 30h18M20 26V14M20 14c-3-4-8-4-10-2 4 0 7 1 10 2zM20 14c3-4 8-4 10-2-4 0-7 1-10 2zM20 14c-1-4 1-7 4-8-1 3-2 5-4 8z" />
    </svg>
  );
}

/** Logo: mark + "TALMIRA" in spaced serif caps, linking home. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${brand.name} home`}
      className={cn("flex items-center gap-3 font-display text-[24px] font-semibold tracking-[0.14em] uppercase md:text-[28px]", className)}
    >
      <LogoMark />
      {brand.name}
    </Link>
  );
}
