import ReactMarkdown from "react-markdown";

interface AIResponseProps {
  content: string;
  isLoading: boolean;
}

export function AIResponse({ content, isLoading }: AIResponseProps) {
  if (!content && !isLoading) return null;

  return (
    <div className="mt-6 rounded-lg border border-border bg-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-2 w-2 rounded-full gradient-gold" />
        <h3 className="font-display font-semibold text-primary">AI Analysis</h3>
        {isLoading && (
          <span className="text-xs text-muted-foreground animate-pulse-gold ml-2">
            Generating...
          </span>
        )}
      </div>
      <div className="prose-finance text-foreground/90 text-sm">
        <ReactMarkdown>{content || "Thinking..."}</ReactMarkdown>
      </div>
    </div>
  );
}
