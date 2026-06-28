import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  derivado?: boolean;
  error?: boolean;
}

export function ChatMessage({ role, content, derivado, error }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[80%] rounded-xl px-4 py-2 text-sm",
          isUser
            ? "bg-primary text-primary-foreground"
            : error
              ? "bg-destructive/10 text-destructive border border-destructive/20"
              : "bg-muted text-foreground"
        )}
      >
        {error && (
          <div className="flex items-center gap-2 mb-1 font-medium">
            <AlertCircle className="w-4 h-4" />
            <span>Error</span>
          </div>
        )}
        <p className="whitespace-pre-wrap">{content}</p>
        {derivado && (
          <div className="mt-2 rounded-lg bg-amber-100 px-3 py-2 text-xs text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            Su consulta ha sido derivada a un asesor especializado para su seguimiento.
          </div>
        )}
      </div>
    </div>
  );
}
