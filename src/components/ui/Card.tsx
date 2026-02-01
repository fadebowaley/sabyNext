import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.HTMLAttributes<HTMLDivElement>;

export default function Card({ className, ...props }: Props) {
  return (
    <div
      className={cn("rounded-2xl border border-gray-200 bg-white p-6 shadow-sm", className)}
      {...props}
    />
  );
}
