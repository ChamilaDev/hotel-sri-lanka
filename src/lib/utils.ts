/** Join class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** True for links handled by React Router (same-origin paths like "/villas" or "/#dine"). */
export const isInternalHref = (href: string) => href.startsWith("/") && !href.startsWith("//");
