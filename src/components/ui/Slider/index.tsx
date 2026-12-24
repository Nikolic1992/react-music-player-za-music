import { Slider as SliderPrimitive } from "radix-ui";
import { cn } from "@/utils/cn";

interface SliderProps {
  "aria-label": string;
  /** Human-readable value for screen readers, e.g. "1:05". */
  "aria-valuetext": string;
  value: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  className?: string;
}

function Slider({
  "aria-label": ariaLabel,
  "aria-valuetext": ariaValueText,
  value,
  onChange,
  className,
  ...props
}: SliderProps) {
  return (
    <SliderPrimitive.Root
      className={cn(
        "relative flex h-5 w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-default",
        className,
      )}
      value={[value]}
      onValueChange={([newValue = 0]) => onChange(newValue)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-muted">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-foreground" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        className="block size-4 rounded-full bg-foreground ring-foreground/30 transition-shadow outline-none hover:ring-4 focus-visible:ring-6 active:ring-6"
      />
    </SliderPrimitive.Root>
  );
}

export default Slider;
