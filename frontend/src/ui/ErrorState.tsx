import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "./button";

interface IErrorProps {
  message: string;
  refetch: () => void;
  isLoading: boolean;
}

function ErrorState({ message, refetch, isLoading }: IErrorProps) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="border-subtle bg-card rounded-14 flex max-w-xl flex-1 flex-col items-center justify-center gap-3 border border-dashed p-8 text-center">
        <AlertTriangle size={40} className="mb-4" />
        <p className="text-ink text-sm font-medium">{message}</p>
        <Button
          variant="outline"
          size="sm"
          onClick={refetch}
          disabled={isLoading}
        >
          {isLoading ? <Loader2 className="size-4 animate-spin" /> : null}
          Try again
        </Button>
      </div>
    </div>
  );
}

export default ErrorState;
