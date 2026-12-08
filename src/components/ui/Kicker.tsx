import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "saffron" | "gold" | "peach" | "ink" | "muted";

const tones: Record<Tone, string> = {
  saffron: "text-saffron-d", // on paper / sand
  gold: "text-gold", // on jungle
  peach: "text-peach", // over photos
  ink: "text-ink",
  muted: "text-ink-3",
};

type Props = {
  tone?: Tone;
  as?: "p" | "span" | "div";
  className?: string;
  children: ReactNode;
};

/** Small uppercase label above headings: 12.5px / 700 / 0.22em tracking. */
export function Kicker({ tone = "saffron", as: Tag = "p", className, children }: Props) {
  return <Tag className={cn("kicker", tones[tone], className)}>{children}</Tag>;
}
