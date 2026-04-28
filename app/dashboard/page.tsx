import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { 
  ShieldCheck, 
  FileText, 
  AlertCircle, 
  MessageSquare, 
  PlusCircle, 
  Clock, 
  TrendingUp,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

/**
 * VideshFlow Dashboard Page
 * High-performance Server Component for compliance monitoring and agent orchestration access.
 */

interface ComplianceCase {
  id: string;
  user_id: string;
  status: "Draft" | "Analyzing" | "Verified";
  case_type: "FEMA" | "Customs";
  summary: string;
  risk_score: number;
  created_at: string;
}

interface UserProfile {
  company_name: string;
  iec_code: string;
}

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Parallel data fetching for performance
  const [profileResponse, casesResponse] = await Promise.all([
    supabase
      .from("users")
      .select("company_name, iec_code")
      .eq("id", user.id)
      .single(),
    supabase
      .from("compliance_cases")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const profile = profileResponse.data as UserProfile;
  const recentCases = (casesResponse.data as ComplianceCase[]) || [];

  // Aggregated Stats
  const activeAudits = recentCases.filter((c) => c.status === "Analyzing").length;
  const avgRiskScore = recentCases.length > 0 
    ? Math.round(recentCases.reduce((acc, curr) => acc + (curr.risk_score || 0), 0) / recentCases.length) 
    : 0;

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {profile?.company_name || "Exporters"}
          </h2>
          <p className="text-muted-foreground">
            IEC Code: <span className="font-mono font-medium">{profile?.iec_code || "N/A"}</span> | 
            Monitoring Indian Customs & FEMA Compliance.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Link href="/dashboard/chat">
            <button className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700 transition-colors">
              <MessageSquare className="mr-2 h-4 w-4" />
              Ask VideshAgent
            </button>
          </Link>
          <Link href="/dashboard/upload">
            <button className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-sm hover:bg-slate-50 transition-colors">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Compliance Audit
            </button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-slate-500">Total Filings</h3>
            <FileText className="h-4 w-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{recentCases.length}</div>
          <p className="text-xs text-muted-foreground mt-1">+2 since last month</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-slate-500">Active Agent Analysis</h3>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{activeAudits}</div>
          <p className="text-xs text-muted-foreground mt-1">Real-time FEMA cross-check</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-slate-500">Avg Compliance Score</h3>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{100 - avgRiskScore}%</div>
          <p className="text-xs text-emerald-600 mt-1">Excellent Standing</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-row items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-slate-500">Risk Alerts</h3>
            <AlertCircle className="h-4 w-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">0</div>
          <p className="text-xs text-muted-foreground mt-1">No pending circular violations</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-slate-900">Recent Cases</h3>
            <p className="text-sm text-muted-foreground">Detailed view of your recent regulatory audits.</p>
          </div>
          <div className="border-t border-slate-100">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-xs font-medium uppercase text-slate-500 border-b border-slate-100">
                  <th className="px-6 py-3">Case Type</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Risk</th>
                  <th className="px-6 py-3">Created</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentCases.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">{item.case_type}</span>
                        <span className="text-xs text-slate-500 truncate max-w-[150px]">{item.summary || "Pending evaluation..."}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                        item.status === 'Verified' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' :
                        item.status === 'Analyzing' ? 'bg-amber-50 text-amber-700 ring-amber-600/20' :
                        'bg-slate-50 text-slate-700 ring-slate-600/20'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="h-1.5 w-12 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${item.risk_score > 70 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                            style={{ width: `${item.risk_score}%` }} 
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-600">{item.risk_score}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {format(new Date(item.created_at), "MMM d, yyyy")}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/dashboard/cases/${item.id}`} className="text-indigo-600 hover:text-indigo-900 transition-colors">
                        <ArrowRight className="h-4 w-4 ml-auto" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {recentCases.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500">
                No recent activity found. Start a new audit to see results here.
              </div>
            )}
          </div>
        </div>

        <div className="col-span-3 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Regulatory Feed</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded bg-indigo-50 flex items-center justify-center shrink-0">
                  <TrendingUp className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">New FEMA Circular A-14</p>
                  <p className="text-xs text-slate-500">Related to export data processing. Agent updated.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded bg-amber-50 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-4 w-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Customs Tariff Amendment</p>
                  <p className="text-xs text-slate-500">Budget 2024 implications for IT hardware.</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 text-sm font-medium text-indigo-600 hover:underline">
              View knowledge base →
            </button>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 shadow-md text-white">
            <h3 className="text-lg font-semibold mb-2">Agent Insights</h3>
            <p className="text-sm text-indigo-100 mb-4 opacity-90">
              VideshAgent is currently processing 428 Indian Gazettes to ensure your compliance logic is up to date.
            </p>
            <div className="flex items-center justify-between text-xs font-medium text-indigo-200 bg-white/10 rounded-lg p-3">
              <span>System Health</span>
              <span className="flex items-center">
                <span className="h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse" />
                Live Reasoning
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}