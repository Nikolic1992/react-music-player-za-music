import {
  Pause as PauseIcon,
  Play as PlayIcon,
  SkipBack,
  SkipForward,
  type LucideProps,
} from "lucide-react";

/** Lucide draws outlines, while the player controls use solid shapes. */
export function Play(props: LucideProps) {
  return <PlayIcon fill="currentColor" {...props} />;
}

export function Pause(props: LucideProps) {
  return <PauseIcon fill="currentColor" {...props} />;
}

export function SkipLeft(props: LucideProps) {
  return <SkipBack fill="currentColor" {...props} />;
}

export function SkipRight(props: LucideProps) {
  return <SkipForward fill="currentColor" {...props} />;
}
