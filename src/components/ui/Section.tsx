import * as React from "react";
import { cn } from "@/lib/utils";

type Padding = "none" | "sm" | "md" | "lg" | "xl";
type Background = "transparent" | "white" | "soft" | "dark";

type Props = React.HTMLAttributes<HTMLElement> & {
  padding?: Padding;
  background?: Background;
};

const paddingClasses: Record<Padding, string> = {
  none: "",
  sm: "py-8 md:py-10",
  md: "py-12 md:py-14",
  lg: "py-16 md:py-20",
  xl: "py-20 md:py-28",
};

const backgroundClasses: Record<Background, string> = {
  transparent: "bg-transparent",
  white: "bg-white",
  soft: "bg-gray-50",
  dark: "bg-gray-900 text-white",
};

export default function Section({
  className,
  padding = "md",
  background = "transparent",
  ...props
}: Props) {
  return (
    <section
      className={cn(
        paddingClasses[padding],
        backgroundClasses[background],
        className
      )}
      {...props}
    />
  );
}
