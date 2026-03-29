import { useState } from "react";
import { PieChart, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToolLayout } from "@/components/ToolLayout";
import { FormField } from "@/components/FormField";
import { AIResponse } from "@/components/AIResponse";
import { useAIStream } from "@/hooks/use-ai-stream";
import { TOOL_PROMPTS } from "@/lib/tool-prompts";

interface Fund {
  id: string;
  name: string;
  amount: string;
  sipAmount: string;
  holdingYears: string;
}

export default function PortfolioXray() {
  const { response, isLoading, generate } = useAIStream();
  const [funds, setFunds] = useState<Fund[]>([
    { id: "1", name: "", amount: "", sipAmount: "", holdingYears: "" },
  ]);

  const addFund = () => setFunds((p) => [...p, { id: Date.now().toString(), name: "", amount: "", sipAmount: "", holdingYears: "" }]);
  const removeFund = (id: string) => setFunds((p) => p.filter((f) => f.id !== id));
  const updateFund = (id: string, key: keyof Fund, val: string) =>
    setFunds((p) => p.map((f) => (f.id === id ? { ...f, [key]: val } : f)));

  const handleSubmit = () => {
    const validFunds = funds.filter((f) => f.name && f.amount);
    if (validFunds.length === 0) return;
    const fundList = validFunds
      .map((f, i) => `${i + 1}. ${f.name} — Current value: ₹${f.amount}, Monthly SIP: ₹${f.sipAmount || "0"}, Held for: ${f.holdingYears || "1"} years`)
      .join("\n");
    generate(TOOL_PROMPTS.portfolioXray, `My Mutual Fund Portfolio:\n${fundList}\n\nPlease perform a complete portfolio X-Ray analysis.`);
  };

  return (
    <ToolLayout title="MF Portfolio X-Ray" description="Deep analysis of your mutual fund portfolio" icon={<PieChart className="h-5 w-5 text-primary-foreground" />}>
      <div className="space-y-4">
        {funds.map((fund, idx) => (
          <div key={fund.id} className="p-4 rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-primary">Fund {idx + 1}</span>
              {funds.length > 1 && (
                <Button variant="ghost" size="icon" onClick={() => removeFund(fund.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="md:col-span-2">
                <Input placeholder="Fund name (e.g., Parag Parikh Flexi Cap)" value={fund.name} onChange={(e) => updateFund(fund.id, "name", e.target.value)} className="bg-secondary/50 border-border" />
              </div>
              <FormField label="Current Value" id={`val-${fund.id}`} type="number" placeholder="100000" value={fund.amount} onChange={(v) => updateFund(fund.id, "amount", v)} prefix="₹" />
              <FormField label="Monthly SIP" id={`sip-${fund.id}`} type="number" placeholder="5000" value={fund.sipAmount} onChange={(v) => updateFund(fund.id, "sipAmount", v)} prefix="₹" />
              <FormField label="Holding Period" id={`yrs-${fund.id}`} type="number" placeholder="2" value={fund.holdingYears} onChange={(v) => updateFund(fund.id, "holdingYears", v)} suffix="years" />
            </div>
          </div>
        ))}
      </div>
      <Button variant="secondary" onClick={addFund} className="mt-4 w-full border-dashed border-2 border-border hover:border-primary/30">
        <Plus className="h-4 w-4 mr-2" /> Add Another Fund
      </Button>
      <Button variant="gold" size="lg" className="mt-6 w-full" onClick={handleSubmit} disabled={isLoading || !funds.some((f) => f.name && f.amount)}>
        {isLoading ? "Analyzing Portfolio..." : "Run Portfolio X-Ray"}
      </Button>
      <AIResponse content={response} isLoading={isLoading} />
    </ToolLayout>
  );
}
