import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

function ContentWrapper({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1920px] px-4 md:px-[62px] xl:px-[120px]", className)}
      {...props}
    />
  );
}

export default ContentWrapper;
