import clsx from "clsx";
import type { ReactNode, ElementType } from "react";

type TextVariant =
  | "display-xl"
  | "display-lg"
  | "heading-xl"
  | "heading-lg"
  | "body-lg"
  | "body"
  | "meta";

interface TextProps {
  as?: ElementType;
  variant?: TextVariant;
  children: ReactNode;
  className?: string;
}

export default function Text({
  as: Component = "p",
  variant = "body",
  children,
  className,
}: TextProps) {
  return (
    <Component
      className={clsx(
        {
          "type-display-xl": variant === "display-xl",
          "type-display-lg": variant === "display-lg",
          "type-heading-xl": variant === "heading-xl",
          "type-heading-lg": variant === "heading-lg",
          "type-body-lg": variant === "body-lg",
          "type-body": variant === "body",
          "type-meta": variant === "meta",
        },
        className
      )}
    >
      {children}
    </Component>
  );
}