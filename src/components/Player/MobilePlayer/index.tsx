import { useRouter } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import ContentWrapper from "@/components/Layout/ContentWrapper";
import Button from "@/components/ui/Button";
import CoverImage from "@/components/ui/CoverImage";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/Sheet";
import { SubText, Text } from "@/components/ui/Typography";
import PlaybackControls, { PlayButton } from "../PlaybackControls";
import ProgressBar from "../ProgressBar";
import TrackInfo from "../TrackInfo";
import type { PlayerLayoutProps } from "../types";
import VolumeControl from "../VolumeControl";

/** Compact bar that expands into a full-screen player. */
function MobilePlayer({ track, ...controls }: PlayerLayoutProps) {
  const router = useRouter();
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => router.subscribe("onBeforeNavigate", () => setIsOpened(false)), [router]);

  return (
    <Sheet open={isOpened} onOpenChange={setIsOpened}>
      <ContentWrapper className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <SheetTrigger
            aria-label={`Open player: ${track.title} by ${track.artist.name}`}
            className="min-w-0 grow rounded-xl text-left"
          >
            <TrackInfo track={track} />
          </SheetTrigger>
          <PlayButton {...controls} />
        </div>
        <ProgressBar {...controls} />
      </ContentWrapper>

      <SheetContent aria-describedby={undefined}>
        <ContentWrapper className="flex min-h-full max-w-xl flex-col gap-8 pt-6 pb-10">
          <SheetClose asChild>
            <Button variant="ghost" size="sm" className="-ml-3 gap-2 self-start">
              <ChevronDown className="size-5" />
              Back
            </Button>
          </SheetClose>
          <CoverImage
            src={track.album.cover_big}
            alt={`${track.album.title}'s cover`}
            loading="eager"
            className="mx-auto aspect-square w-full max-w-[min(311px,45dvh)] rounded-[10px]"
          />
          <div className="flex flex-col gap-1">
            <SheetTitle asChild>
              <h2>
                <Text className="line-clamp-2">{track.title}</Text>
              </h2>
            </SheetTitle>
            <SubText className="line-clamp-1 text-muted-foreground">{track.artist.name}</SubText>
          </div>
          <ProgressBar {...controls} />
          <PlaybackControls {...controls} className="mx-auto" />
          <VolumeControl {...controls} className="mx-auto w-2/3" />
        </ContentWrapper>
      </SheetContent>
    </Sheet>
  );
}

export default MobilePlayer;
