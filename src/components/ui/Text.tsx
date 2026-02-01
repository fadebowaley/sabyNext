import * as React from "react";
import { cn } from "@/lib/utils";

type TextVariant = "body" | "body-sm" | "body-lg" | "caption";
type TextColor = "default" | "muted" | "white" | "brand";

type Props = React.HTMLAttributes<HTMLParagraphElement> & {
  variant?: TextVariant;
  color?: TextColor;
};

const variantClasses: Record<TextVariant, string> = {
  body: "text-base leading-relaxed",
  "body-sm": "text-sm leading-relaxed",
  "body-lg": "text-lg leading-relaxed",
  caption: "text-xs leading-snug",
};

const colorClasses: Record<TextColor, string> = {
  default: "text-gray-900",
  muted: "text-gray-600",
  white: "text-white",
  brand: "text-mainGreen", // make sure Tailwind has mainGreen (or change to text-[#...])
};

export default function Text({
  className,
  variant = "body",
  color = "default",
  ...props
}: Props) {
  return (
    <p className={cn(variantClasses[variant], colorClasses[color], className)} {...props} />
  );
}
