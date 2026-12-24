import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import logo from "@/assets/icons/logo.svg";
import ContentWrapper from "@/components/Layout/ContentWrapper";
import { buttonVariants } from "../Button/variants";
import { SectionSubtitle } from "../Typography";

function Header() {
  return (
    <header className="h-(--header-height) rounded-b-[25px] bg-card">
      <ContentWrapper className="flex h-full items-center justify-between">
        <Link to="/" className="flex items-center gap-4 rounded-lg md:gap-5">
          <img src={logo} alt="" className="h-11" />
          <SectionSubtitle>MusicPlayer</SectionSubtitle>
        </Link>
        <Link
          to="/search"
          aria-label="Search"
          className={buttonVariants({ variant: "secondary", size: "icon-lg" })}
        >
          <Search />
        </Link>
      </ContentWrapper>
    </header>
  );
}

export default Header;
