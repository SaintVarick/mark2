import type { ReactNode } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "figure";
  delay?: 0 | 1 | 2 | 3 | 4;
  variant?: "reveal" | "story-image";
};

export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  variant = "reveal",
}: Props) {
  const ref = useScrollReveal<HTMLDivElement>();
  const delayClass = delay ? `reveal-delay-${delay}` : "";

  return (
    <Tag ref={ref as never} className={`${variant} ${delayClass} ${className}`}>
      {children}
    </Tag>
  );
}
