import { motion, useTransform, type MotionValue } from "motion/react";
import { useTextFill } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
};

/**
 * Paragraph text that fills word by word, from 18% to 100% ink, as it scrolls from 85% to 45% of
 * the viewport. Renders an inline <span>: wrap it in the <p> or <blockquote> you need.
 */
export function TextFill({ text, className }: Props) {
  const { ref, progress } = useTextFill<HTMLSpanElement>();
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span ref={ref} className={cn("relative", className)}>
      {words.map((word, i) => (
        <Word key={i} progress={progress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </span>
  );
}

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
