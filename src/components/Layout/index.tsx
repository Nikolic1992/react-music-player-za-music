import type { ReactNode } from "react";
import Player from "@/components/Player";
import Header from "@/components/ui/Header";
import ContentWrapper from "./ContentWrapper";

function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <ContentWrapper className="pb-[calc(var(--player-height)+50px)]">
        <main>{children}</main>
      </ContentWrapper>
      <Player />
    </>
  );
}

export default Layout;
