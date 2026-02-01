import * as React from "react";
import { cn } from "@/lib/utils";

type Common = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: React.ReactNode;
};

type ButtonAsButton = Common &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
    href?: never;
    target?: never;
  };

type ButtonAsLink = Common &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "link";
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const base = cn(
    "inline-flex items-center justify-center rounded-lg font-medium transition",
    "disabled:opacity-50 disabled:pointer-events-none",
    variant === "primary" && "bg-black text-white hover:opacity-90",
    variant === "secondary" && "bg-gray-100 text-gray-900 hover:bg-gray-200",
    variant === "ghost" && "bg-transparent hover:bg-gray-100",
    size === "sm" && "h-9 px-3 text-sm",
    size === "md" && "h-10 px-4 text-sm",
    size === "lg" && "h-12 px-6 text-base",
    className,
  );

  if (props.as === "link") {
    const { as, ...anchorProps } = props as ButtonAsLink;
    return (
      <a className={base} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={base} {...buttonProps}>
      {children}
    </button>
  );
}
