import { useState } from "react";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLayout } from "@/components/ToolLayout";
import { FormField } from "@/components/FormField";
import { AIResponse } from "@/components/AIResponse";
import { useAIStream } from "@/hooks/use-ai-stream";
import { TOOL_PROMPTS } from "@/lib/tool-prompts";

const EVENTS = [
  { id: "bonus", label: "Got a Bonus", emoji: "💰" },
  { id: "marriage", label: "Getting Married", emoji: "💍" },
  { id: "baby", label: "Having a Baby", emoji: "👶" },
  { id: "job_loss", label: "Job Loss", emoji: "📉" },
  { id: "home_purchase", label: "Buying a Home", emoji: "🏠" },
  { id: "promotion", label: "Got a Promotion", emoji: "📈" },
];

export default function LifeEventAdvisor() {
  const { response, isLoading, generate } = useAIStream();
  const [selectedEvent, setSelectedEvent] = useState("");
  const [form, setForm] = useState({ amount: "", monthlyIncome: "", currentSavings: "", details: "" });

  const update = (key: string) => (val: string) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = () => {
    if (!selectedEvent || !form.monthlyIncome) return;
    const event = EVENTS.find((e) => e.id === selectedEvent);
    generate(TOOL_PROMPTS.lifeEvent, `Life Event: ${event?.label}
- Related amount: ₹${form.amount || "N/A"}
- Monthly income: ₹${form.monthlyIncome}
- Current savings: ₹${form.currentSavings || "0"}
- Additional context: ${form.details || "None"}

Provide a detailed ₹-specific action plan for this life event.`);
  };

  return (
    <ToolLayout title="Life Event Advisor" description="Navigate financial decisions during life changes" icon={<Calendar className="h-5 w-5 text-primary-foreground" />}>
      <div className="space-y-2 mb-6">
        <label className="text-sm font-medium text-foreground/80">Select Life Event</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {EVENTS.map((event) => (
            <button
              key={event.id}
              onClick={() => setSelectedEvent(event.id)}
              className={`p-4 rounded-lg border text-left transition-all ${
                selectedEvent === event.id
                  ? "border-primary bg-primary/10 glow-gold"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <span className="text-2xl">{event.emoji}</span>
              <p className="mt-2 text-sm font-medium text-foreground">{event.label}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Related Amount" id="amount" type="number" placeholder="500000" value={form.amount} onChange={update("amount")} prefix="₹" />
        <FormField label="Monthly Income" id="income" type="number" placeholder="150000" value={form.monthlyIncome} onChange={update("monthlyIncome")} prefix="₹" />
        <FormField label="Current Savings" id="savings" type="number" placeholder="500000" value={form.currentSavings} onChange={update("currentSavings")} prefix="₹" />
        <FormField label="Additional Details" id="details" placeholder="Any specific concerns..." value={form.details} onChange={update("details")} />
      </div>
      <Button variant="gold" size="lg" className="mt-6 w-full" onClick={handleSubmit} disabled={isLoading || !selectedEvent || !form.monthlyIncome}>
        {isLoading ? "Generating Plan..." : "Get Action Plan"}
      </Button>
      <AIResponse content={response} isLoading={isLoading} />
    </ToolLayout>
  );
}
