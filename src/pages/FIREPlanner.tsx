import { useState } from "react";
import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLayout } from "@/components/ToolLayout";
import { FormField } from "@/components/FormField";
import { AIResponse } from "@/components/AIResponse";
import { useAIStream } from "@/hooks/use-ai-stream";
import { TOOL_PROMPTS } from "@/lib/tool-prompts";

export default function FIREPlanner() {
  const { response, isLoading, generate } = useAIStream();
  const [form, setForm] = useState({
    age: "", retireAge: "", monthlyIncome: "", monthlyExpenses: "",
    currentSavings: "", existingInvestments: "", riskTolerance: "moderate",
  });

  const update = (key: string) => (val: string) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = () => {
    if (!form.age || !form.monthlyIncome || !form.monthlyExpenses) return;
    generate(TOOL_PROMPTS.fire, `My details:
- Age: ${form.age}, Target retirement age: ${form.retireAge || "45"}
- Monthly income: ₹${form.monthlyIncome}
- Monthly expenses: ₹${form.monthlyExpenses}
- Current savings: ₹${form.currentSavings || "0"}
- Existing investments: ₹${form.existingInvestments || "0"}
- Risk tolerance: ${form.riskTolerance}

Please create my FIRE roadmap.`);
  };

  return (
    <ToolLayout title="FIRE Path Planner" description="Plan your Financial Independence journey" icon={<Flame className="h-5 w-5 text-primary-foreground" />}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Current Age" id="age" type="number" placeholder="28" value={form.age} onChange={update("age")} suffix="years" />
        <FormField label="Target Retirement Age" id="retireAge" type="number" placeholder="45" value={form.retireAge} onChange={update("retireAge")} suffix="years" />
        <FormField label="Monthly Income" id="income" type="number" placeholder="150000" value={form.monthlyIncome} onChange={update("monthlyIncome")} prefix="₹" />
        <FormField label="Monthly Expenses" id="expenses" type="number" placeholder="60000" value={form.monthlyExpenses} onChange={update("monthlyExpenses")} prefix="₹" />
        <FormField label="Current Savings" id="savings" type="number" placeholder="500000" value={form.currentSavings} onChange={update("currentSavings")} prefix="₹" />
        <FormField label="Existing Investments" id="investments" type="number" placeholder="1000000" value={form.existingInvestments} onChange={update("existingInvestments")} prefix="₹" />
      </div>
      <div className="mt-4 space-y-2">
        <label className="text-sm font-medium text-foreground/80">Risk Tolerance</label>
        <div className="flex gap-2">
          {["conservative", "moderate", "aggressive"].map((r) => (
            <Button key={r} variant={form.riskTolerance === r ? "gold" : "secondary"} size="sm" onClick={() => update("riskTolerance")(r)} className="capitalize">
              {r}
            </Button>
          ))}
        </div>
      </div>
      <Button variant="gold" size="lg" className="mt-6 w-full" onClick={handleSubmit} disabled={isLoading || !form.age || !form.monthlyIncome}>
        {isLoading ? "Generating FIRE Roadmap..." : "Generate FIRE Roadmap"}
      </Button>
      <AIResponse content={response} isLoading={isLoading} />
    </ToolLayout>
  );
}
