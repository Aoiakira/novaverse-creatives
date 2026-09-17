import clsx from "clsx";
import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function Section({
  children,
  className,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative py-32 md:py-40",
        className
      )}
    >
      {children}
    </section>
  );
}