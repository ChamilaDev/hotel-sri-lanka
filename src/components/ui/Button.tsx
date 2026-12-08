import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn, isInternalHref } from "@/lib/utils";

export type ButtonVariant = "saffron" | "dark" | "outline" | "outline-light" | "white";

type Common = {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Trailing arrow that nudges 4px right on hover */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};
type AsLink = Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common | "href">;
type AsButton = Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common>;
export type ButtonProps = AsLink | AsButton;

// Each variant sets --wipe: the colour that wipes up from the bottom on hover (btn-wipe in index.css).
const variants: Record<ButtonVariant, string> = {
  saffron: "bg-saffron text-white border-transparent [--wipe:var(--color-jungle)]",
  dark: "bg-jungle text-white border-transparent [--wipe:var(--color-saffron-d)]",
  outline: "bg-transparent text-ink border-current hover:text-paper hover:border-jungle [--wipe:var(--color-jungle)]",
  "outline-light": "bg-transparent text-cream border-cream/70 hover:text-jungle hover:border-cream [--wipe:var(--color-cream)]",
  white: "bg-white text-jungle border-transparent [--wipe:var(--color-sand-2)]",
};

const sizes = {
  md: "h-[52px] px-[26px] text-[14.5px]",
  sm: "h-[42px] px-[18px] text-[13.5px]",
};

/**
 * Pill button with a colour wipe on hover. Renders a <Link> for internal paths, <a> for other hrefs, else <button>.
 * Classes are concatenated, not merged: to hide or show it responsively, wrap it instead of passing `hidden`.
 */
export function Button(props: ButtonProps) {
  const { variant = "saffron", size = "md", arrow = false, className, children } = props;
  const classes = cn(
    "btn-wipe group/btn inline-flex items-center justify-center gap-2.5 rounded-full border font-bold tracking-[0.04em] whitespace-nowrap",
    "transition-[color,border-color,scale] duration-500 ease-soft active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          size={18}
          strokeWidth={1.6}
          aria-hidden
          className="shrink-0 transition-transform duration-500 ease-soft group-hover/btn:translate-x-1"
        />
      )}
    </>
  );

  if (props.href !== undefined) {
    const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, href, ...anchor } = props;
    if (isInternalHref(href)) {
      return (
        <Link to={href} className={classes} {...anchor}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchor}>
        {content}
      </a>
    );
  }

  const { variant: _v, size: _s, arrow: _a, className: _c, children: _ch, href: _h, type = "button", ...button } = props;
  return (
    <button type={type} className={classes} {...button}>
      {content}
    </button>
  );
}
