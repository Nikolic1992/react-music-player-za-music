import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

export function MainTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("font-heading text-3xl leading-normal font-semibold md:text-6xl", className)}
      {...props}
    />
  );
}

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-heading text-[22px] leading-normal font-semibold md:text-[35px]",
        className,
      )}
      {...props}
    />
  );
}

export function SectionSubtitle({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("font-heading text-xl leading-normal font-semibold md:text-[25px]", className)}
      {...props}
    />
  );
}

export function Text({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("text-lg font-medium md:text-[22px]", className)} {...props} />;
}

export function SubText({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("text-base md:text-lg", className)} {...props} />;
}
