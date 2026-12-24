import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

interface InputProps extends ComponentProps<"input"> {
  startIcon?: LucideIcon;
}

function Input({ startIcon: StartIcon, className, ...props }: InputProps) {
  return (
    <div className="relative w-full">
      {StartIcon && (
        <StartIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2"
        />
      )}
      <input
        className={cn(
          "h-14 w-full rounded-[25px] border-2 border-transparent bg-input px-5 text-lg transition-colors outline-none placeholder:text-foreground/60 focus-visible:border-ring md:h-16 md:text-[22px]",
          StartIcon && "pl-14",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export default Input;
