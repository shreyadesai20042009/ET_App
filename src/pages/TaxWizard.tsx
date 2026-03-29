import { useState } from "react";
import { Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLayout } from "@/components/ToolLayout";
import { FormField } from "@/components/FormField";
import { AIResponse } from "@/components/AIResponse";
import { useAIStream } from "@/hooks/use-ai-stream";
import { TOOL_PROMPTS } from "@/lib/tool-prompts";

export default function TaxWizard() {
  const { response, isLoading, generate } = useAIStream();
  const [form, setForm] = useState({
    basic: "", hra: "", special: "", lta: "",
    rentPaid: "", metro: "yes",
    section80C: "", ppf: "", elss: "", nps80ccd: "",
    healthSelf: "", healthParents: "", homeLoanInterest: "",
  });

  const update = (key: string) => (val: string) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = () => {
    if (!form.basic) return;
    generate(TOOL_PROMPTS.taxWizard, `Salary Structure FY 2025-26:
- Basic Salary: ₹${form.basic}/month
- HRA: ₹${form.hra || "0"}/month
- Special Allowance: ₹${form.special || "0"}/month
- LTA: ₹${form.lta || "0"}/year

Housing:
- Monthly Rent Paid: ₹${form.rentPaid || "0"}
- Metro city: ${form.metro}

Deductions:
- 80C investments: ₹${form.section80C || "0"} (PPF: ₹${form.ppf || "0"}, ELSS: ₹${form.elss || "0"})
- NPS 80CCD(1B): ₹${form.nps80ccd || "0"}
- Health Insurance 80D - Self: ₹${form.healthSelf || "0"}, Parents: ₹${form.healthParents || "0"}
- Home Loan Interest (Sec 24b): ₹${form.homeLoanInterest || "0"}

Compare Old Regime vs New Regime with exact calculations.`);
  };

  return (
    <ToolLayout title="Tax Wizard" description="Old vs New Regime comparison for FY 2025-26" icon={<Receipt className="h-5 w-5 text-primary-foreground" />}>
      <h3 className="font-display font-semibold text-foreground mb-3">Salary Structure (Monthly)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <FormField label="Basic Salary" id="basic" type="number" placeholder="50000" value={form.basic} onChange={update("basic")} prefix="₹" />
        <FormField label="HRA" id="hra" type="number" placeholder="20000" value={form.hra} onChange={update("hra")} prefix="₹" />
        <FormField label="Special Allowance" id="special" type="number" placeholder="30000" value={form.special} onChange={update("special")} prefix="₹" />
        <FormField label="LTA (Yearly)" id="lta" type="number" placeholder="25000" value={form.lta} onChange={update("lta")} prefix="₹" />
      </div>

      <h3 className="font-display font-semibold text-foreground mb-3">Housing</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <FormField label="Monthly Rent" id="rent" type="number" placeholder="25000" value={form.rentPaid} onChange={update("rentPaid")} prefix="₹" />
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground/80">Metro City?</label>
          <div className="flex gap-2">
            {["yes", "no"].map((v) => (
              <Button key={v} variant={form.metro === v ? "gold" : "secondary"} size="sm" onClick={() => update("metro")(v)} className="capitalize">{v}</Button>
            ))}
          </div>
        </div>
      </div>

      <h3 className="font-display font-semibold text-foreground mb-3">Tax-Saving Investments</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <FormField label="Total 80C" id="80c" type="number" placeholder="150000" value={form.section80C} onChange={update("section80C")} prefix="₹" />
        <FormField label="PPF" id="ppf" type="number" placeholder="50000" value={form.ppf} onChange={update("ppf")} prefix="₹" />
        <FormField label="ELSS" id="elss" type="number" placeholder="50000" value={form.elss} onChange={update("elss")} prefix="₹" />
        <FormField label="NPS 80CCD(1B)" id="nps" type="number" placeholder="50000" value={form.nps80ccd} onChange={update("nps80ccd")} prefix="₹" />
        <FormField label="Health Ins (Self)" id="healthSelf" type="number" placeholder="25000" value={form.healthSelf} onChange={update("healthSelf")} prefix="₹" />
        <FormField label="Health Ins (Parents)" id="healthParents" type="number" placeholder="50000" value={form.healthParents} onChange={update("healthParents")} prefix="₹" />
        <FormField label="Home Loan Interest" id="homeLoan" type="number" placeholder="200000" value={form.homeLoanInterest} onChange={update("homeLoanInterest")} prefix="₹" />
      </div>

      <Button variant="gold" size="lg" className="mt-6 w-full" onClick={handleSubmit} disabled={isLoading || !form.basic}>
        {isLoading ? "Comparing Regimes..." : "Compare Old vs New Regime"}
      </Button>
      <AIResponse content={response} isLoading={isLoading} />
    </ToolLayout>
  );
}
