import Button from "../Button";
import { SubText } from "../Typography";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div role="alert" className="flex flex-col items-start gap-4 py-6">
      <SubText className="text-muted-foreground">{message}</SubText>
      <Button size="sm" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

export default ErrorMessage;
