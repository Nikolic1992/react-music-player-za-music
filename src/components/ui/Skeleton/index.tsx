import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

function Skeleton({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      className={cn("block animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
}

export default Skeleton;
