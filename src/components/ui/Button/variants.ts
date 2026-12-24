import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-3.5 font-semibold transition-[background-color,opacity,scale] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-lg shadow-black/20 hover:bg-primary/85",
        secondary: "bg-secondary text-secondary-foreground hover:bg-primary",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "rounded-[20px] px-9 py-4 text-xl",
        sm: "rounded-xl px-4 py-2 text-base",
        icon: "size-10 rounded-full [&_svg]:size-5",
        "icon-lg": "size-14 rounded-full [&_svg]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
