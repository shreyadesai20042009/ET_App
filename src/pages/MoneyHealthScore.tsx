import { useState } from "react";
import { HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLayout } from "@/components/ToolLayout";
import { FormField } from "@/components/FormField";
import { AIResponse } from "@/components/AIResponse";
import { useAIStream } from "@/hooks/use-ai-stream";
import { TOOL_PROMPTS } from "@/lib/tool-prompts";

export default function MoneyHealthScore() {
  const { response, isLoading, generate } = useAIStream();
  const [form, setForm] = useState({
    monthlyIncome: "", monthlyExpenses: "", emergencyFund: "", termInsurance: "",
    healthInsurance: "", totalDebt: "", emiAmount: "", monthlySIP: "",
    section80C: "", section80D: "", totalInvestments: "", age: "",
  });

  const update = (key: string) => (val: string) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = () => {
    if (!form.monthlyIncome) return;
    generate(TOOL_PROMPTS.healthScore, `My financial details:
- Age: ${form.age || "30"}, Monthly income: ₹${form.monthlyIncome}, Monthly expenses: ₹${form.monthlyExpenses || "0"}
- Emergency fund: ₹${form.emergencyFund || "0"}
- Term insurance cover: ₹${form.termInsurance || "0"}, Health insurance: ₹${form.healthInsurance || "0"}
- Total outstanding debt: ₹${form.totalDebt || "0"}, Monthly EMI: ₹${form.emiAmount || "0"}
- Monthly SIP amount: ₹${form.monthlySIP || "0"}
- Section 80C utilized: ₹${form.section80C || "0"}, Section 80D utilized: ₹${form.section80D || "0"}
- Total investment corpus: ₹${form.totalInvestments || "0"}

Score my financial health across all 6 dimensions.`);
  };

  return (
    <ToolLayout title="Money Health Score" description="Get a comprehensive financial health checkup" icon={<HeartPulse className="h-5 w-5 text-primary-foreground" />}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <FormField label="Age" id="age" type="number" placeholder="30" value={form.age} onChange={update("age")} />
        <FormField label="Monthly Income" id="income" type="number" placeholder="150000" value={form.monthlyIncome} onChange={update("monthlyIncome")} prefix="₹" />
        <FormField label="Monthly Expenses" id="expenses" type="number" placeholder="60000" value={form.monthlyExpenses} onChange={update("monthlyExpenses")} prefix="₹" />
        <FormField label="Emergency Fund" id="emergency" type="number" placeholder="300000" value={form.emergencyFund} onChange={update("emergencyFund")} prefix="₹" />
        <FormField label="Term Life Cover" id="term" type="number" placeholder="10000000" value={form.termInsurance} onChange={update("termInsurance")} prefix="₹" />
        <FormField label="Health Insurance" id="health" type="number" placeholder="1000000" value={form.healthInsurance} onChange={update("healthInsurance")} prefix="₹" />
        <FormField label="Total Debt" id="debt" type="number" placeholder="0" value={form.totalDebt} onChange={update("totalDebt")} prefix="₹" />
        <FormField label="Monthly EMIs" id="emi" type="number" placeholder="0" value={form.emiAmount} onChange={update("emiAmount")} prefix="₹" />
        <FormField label="Monthly SIP" id="sip" type="number" placeholder="25000" value={form.monthlySIP} onChange={update("monthlySIP")} prefix="₹" />
        <FormField label="80C Used" id="80c" type="number" placeholder="150000" value={form.section80C} onChange={update("section80C")} prefix="₹" />
        <FormField label="80D Used" id="80d" type="number" placeholder="25000" value={form.section80D} onChange={update("section80D")} prefix="₹" />
        <FormField label="Total Investments" id="corpus" type="number" placeholder="1000000" value={form.totalInvestments} onChange={update("totalInvestments")} prefix="₹" />
      </div>
      <Button variant="gold" size="lg" className="mt-6 w-full" onClick={handleSubmit} disabled={isLoading || !form.monthlyIncome}>
        {isLoading ? "Calculating Score..." : "Get My Money Health Score"}
      </Button>
      <AIResponse content={response} isLoading={isLoading} />
    </ToolLayout>
  );
}
