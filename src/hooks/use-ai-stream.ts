import { useState, useCallback } from "react";
import { streamFinanceAI, type Message } from "@/lib/stream-ai";
import { toast } from "@/hooks/use-toast";

export function useAIStream() {
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const generate = useCallback(async (systemPrompt: string, userMessage: string) => {
    setResponse("");
    setIsLoading(true);

    const messages: Message[] = [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ];

    await streamFinanceAI({
      messages,
      onDelta: (text) => setResponse((prev) => prev + text),
      onDone: () => setIsLoading(false),
      onError: (error) => {
        setIsLoading(false);
        toast({ title: "Error", description: error, variant: "destructive" });
      },
    });
  }, []);

  const reset = useCallback(() => {
    setResponse("");
    setIsLoading(false);
  }, []);

  return { response, isLoading, generate, reset };
}
