import type { CSSProperties } from "react";
import { Toaster as Sonner } from "sonner";

const offset = { bottom: "calc(var(--player-height) + 16px)" };

const style = {
  "--normal-bg": "var(--popover)",
  "--normal-text": "var(--popover-foreground)",
  "--normal-border": "var(--border)",
} as CSSProperties;

function Toaster() {
  return (
    <Sonner
      theme="dark"
      position="bottom-left"
      closeButton
      offset={offset}
      mobileOffset={offset}
      style={style}
    />
  );
}

export default Toaster;
