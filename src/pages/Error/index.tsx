import Button from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/Typography";

interface ErrorPageProps {
  isErrorPage?: boolean;
}

function ErrorPage({ isErrorPage = false }: ErrorPageProps) {
  return (
    <div className="flex min-h-[calc(100dvh-var(--header-height)-var(--player-height)-50px)] flex-col items-center justify-center gap-10">
      <SectionTitle>{isErrorPage ? "Something went wrong" : "Page was not found :("}</SectionTitle>
      {isErrorPage && <Button onClick={() => window.location.reload()}>Try again</Button>}
    </div>
  );
}

export default ErrorPage;
