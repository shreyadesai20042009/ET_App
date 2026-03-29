import { useNavigate } from "react-router-dom";
import { Flame, HeartPulse, Calendar, Receipt, Users, PieChart } from "lucide-react";

const tools = [
  {
    id: "fire",
    title: "FIRE Path Planner",
    description: "Plan your Financial Independence journey with a month-by-month roadmap",
    icon: Flame,
    path: "/fire-planner",
    color: "from-orange-500 to-amber-600",
  },
  {
    id: "health",
    title: "Money Health Score",
    description: "Get a 360° financial health checkup across 6 dimensions",
    icon: HeartPulse,
    path: "/money-health",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "life",
    title: "Life Event Advisor",
    description: "Navigate finances during bonus, marriage, baby, or job changes",
    icon: Calendar,
    path: "/life-event",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "tax",
    title: "Tax Wizard",
    description: "Compare Old vs New Tax Regime for FY 2025-26 with exact numbers",
    icon: Receipt,
    path: "/tax-wizard",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "couple",
    title: "Couple's Money Planner",
    description: "Optimize HRA, NPS, SIP splits for two-income households",
    icon: Users,
    path: "/couple-planner",
    color: "from-rose-500 to-pink-600",
  },
  {
    id: "xray",
    title: "MF Portfolio X-Ray",
    description: "XIRR, overlap analysis & rebalancing for your mutual funds",
    icon: PieChart,
    path: "/portfolio-xray",
    color: "from-cyan-500 to-sky-600",
  },
];

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg gradient-gold flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">₹</span>
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold gradient-gold-text">
              ET Money Mentor
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-xl">
            AI-powered personal finance tools built for India. Get advice like a SEBI-registered CFP — with specific ₹ amounts and fund recommendations.
          </p>
        </div>
      </header>

      {/* Tools Grid */}
      <main className="container max-w-6xl mx-auto px-4 py-10">
        <h2 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
          Your Financial Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => navigate(tool.path)}
                className="group text-left p-6 rounded-xl border border-border bg-card card-hover"
              >
                <div className={`h-11 w-11 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <Icon className="h-5 w-5 text-foreground" style={{ color: 'white' }} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                  {tool.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
              </button>
            );
          })}
        </div>

        <footer className="mt-16 pb-8 text-center">
          <p className="text-xs text-muted-foreground">
            AI-generated advice is for educational purposes only. Consult a SEBI-registered advisor for personalized recommendations.
          </p>
        </footer>
      </main>
    </div>
  );
}
