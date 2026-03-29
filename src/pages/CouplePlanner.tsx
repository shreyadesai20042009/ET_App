import { useState } from "react";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLayout } from "@/components/ToolLayout";
import { FormField } from "@/components/FormField";
import { AIResponse } from "@/components/AIResponse";
import { useAIStream } from "@/hooks/use-ai-stream";
import { TOOL_PROMPTS } from "@/lib/tool-prompts";

export default function CouplePlanner() {
  const { response, isLoading, generate } = useAIStream();
  const [p1, setP1] = useState({ name: "", income: "", hra: "", rent: "", sip: "", section80C: "", nps: "" });
  const [p2, setP2] = useState({ name: "", income: "", hra: "", rent: "", sip: "", section80C: "", nps: "" });
  const [shared, setShared] = useState({ monthlyExpenses: "", goals: "" });

  const u1 = (key: string) => (val: string) => setP1((p) => ({ ...p, [key]: val }));
  const u2 = (key: string) => (val: string) => setP2((p) => ({ ...p, [key]: val }));
  const us = (key: string) => (val: string) => setShared((p) => ({ ...p, [key]: val }));

  const handleSubmit = () => {
    if (!p1.income || !p2.income) return;
    generate(TOOL_PROMPTS.couplePlanner, `Partner 1 (${p1.name || "Partner 1"}):
- Monthly income: ₹${p1.income}, HRA: ₹${p1.hra || "0"}, Monthly SIP: ₹${p1.sip || "0"}
- 80C used: ₹${p1.section80C || "0"}, NPS: ₹${p1.nps || "0"}

Partner 2 (${p2.name || "Partner 2"}):
- Monthly income: ₹${p2.income}, HRA: ₹${p2.hra || "0"}, Monthly SIP: ₹${p2.sip || "0"}
- 80C used: ₹${p2.section80C || "0"}, NPS: ₹${p2.nps || "0"}

Household:
- Monthly rent: ₹${p1.rent || "0"}
- Combined monthly expenses: ₹${shared.monthlyExpenses || "0"}
- Financial goals: ${shared.goals || "General wealth building"}

Optimize our combined finances.`);
  };

  const renderPartner = (label: string, data: typeof p1, updater: (key: string) => (val: string) => void) => (
    <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
      <h3 className="font-display font-semibold text-primary">{label}</h3>
      <FormField label="Name" id={`${label}-name`} placeholder="Name" value={data.name} onChange={updater("name")} />
      <FormField label="Monthly Income" id={`${label}-income`} type="number" placeholder="100000" value={data.income} onChange={updater("income")} prefix="₹" />
      <FormField label="HRA (Monthly)" id={`${label}-hra`} type="number" placeholder="20000" value={data.hra} onChange={updater("hra")} prefix="₹" />
      <FormField label="Monthly SIP" id={`${label}-sip`} type="number" placeholder="15000" value={data.sip} onChange={updater("sip")} prefix="₹" />
      <FormField label="80C Used" id={`${label}-80c`} type="number" placeholder="150000" value={data.section80C} onChange={updater("section80C")} prefix="₹" />
      <FormField label="NPS Contribution" id={`${label}-nps`} type="number" placeholder="50000" value={data.nps} onChange={updater("nps")} prefix="₹" />
    </div>
  );

  return (
    <ToolLayout title="Couple's Money Planner" description="Optimize finances for two-income households" icon={<Users className="h-5 w-5 text-primary-foreground" />}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderPartner("Partner 1", p1, u1)}
        {renderPartner("Partner 2", p2, u2)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <FormField label="Monthly Rent" id="rent" type="number" placeholder="25000" value={p1.rent} onChange={u1("rent")} prefix="₹" />
        <FormField label="Combined Monthly Expenses" id="expenses" type="number" placeholder="80000" value={shared.monthlyExpenses} onChange={us("monthlyExpenses")} prefix="₹" />
      </div>
      <FormField label="Financial Goals" id="goals" placeholder="Home purchase, children's education, retirement..." value={shared.goals} onChange={us("goals")} />
      <Button variant="gold" size="lg" className="mt-6 w-full" onClick={handleSubmit} disabled={isLoading || !p1.income || !p2.income}>
        {isLoading ? "Optimizing..." : "Optimize Our Finances"}
      </Button>
      <AIResponse content={response} isLoading={isLoading} />
    </ToolLayout>
  );
}
