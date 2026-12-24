import Button, { type ButtonProps } from "../Button";

interface IconButtonProps extends Omit<ButtonProps, "variant" | "size"> {
  /** Icon-only buttons have no text, so they always need an accessible name. */
  "aria-label": string;
  withBackground?: boolean;
  size?: "icon" | "icon-lg";
}

function IconButton({ withBackground = false, size = "icon", ...props }: IconButtonProps) {
  return <Button variant={withBackground ? "secondary" : "ghost"} size={size} {...props} />;
}

export default IconButton;
