import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, TrendingUp } from "lucide-react";

const chartData = [
  { month: "Jan", revenue: 2400, users: 1800 },
  { month: "Feb", revenue: 3200, users: 2200 },
  { month: "Mar", revenue: 2800, users: 2600 },
  { month: "Apr", revenue: 4100, users: 3100 },
  { month: "May", revenue: 4800, users: 3800 },
  { month: "Jun", revenue: 5400, users: 4200 },
  { month: "Jul", revenue: 6200, users: 4900 },
] as const;

interface Activity {
  id: number;
  user: string;
  action: string;
  time: string;
  status: "success" | "default";
}

const activities: Activity[] = [
  { id: 1, user: "Sarah K.", action: "Upgraded to Pro", time: "2m ago", status: "success" },
  { id: 2, user: "Marcus L.", action: "Created workspace", time: "5m ago", status: "default" },
  { id: 3, user: "Ana R.", action: "Invited 3 members", time: "12m ago", status: "default" },
  { id: 4, user: "James W.", action: "Exported report", time: "18m ago", status: "default" },
  { id: 5, user: "Priya D.", action: "Upgraded to Pro", time: "24m ago", status: "success" },
];

export function DashboardPreview() {
  return (
    <section id="pricing" className="py-24 px-6 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full dark:bg-amber-500/5 bg-amber-400/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full dark:bg-orange-500/5 bg-orange-400/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">Live Preview</Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">
            A dashboard you'll <span className="gradient-text">actually use</span>
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-xl mx-auto">
            Clean, fast, and built for teams who hate clutter.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-card glow p-1"
        >
          <div className="rounded-t-xl bg-slate-100/90 dark:bg-zinc-900/95 border-b border-slate-200/50 dark:border-zinc-800/50 px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-slate-400 dark:bg-zinc-700" />
              <div className="w-3 h-3 rounded-full bg-slate-400 dark:bg-zinc-700" />
              <div className="w-3 h-3 rounded-full bg-slate-400 dark:bg-zinc-700" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="bg-slate-200/70 dark:bg-zinc-800/80 rounded-md px-4 py-1 text-xs text-slate-600/80 dark:text-zinc-500">
                app.swiftwaitlist.io/dashboard
              </div>
            </div>
          </div>

          <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricCard label="Total Revenue" value="$48.2K" change="+12.5%" />
              <MetricCard label="Active Users" value="4,912" change="+8.2%" />
              <MetricCard label="Conversion" value="3.24%" change="+0.4%" />
              <MetricCard label="Churn Rate" value="1.2%" change="-0.3%" positive />
            </div>

            <Card className="lg:col-span-2 border-slate-200 dark:border-zinc-800/40">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Revenue Overview</CardTitle>
                    <CardDescription>Monthly recurring revenue</CardDescription>
                  </div>
                  <Badge variant="outline" className="gap-1 text-emerald-600 dark:text-emerald-400 border-emerald-300/50 dark:border-emerald-500/30">
                    <TrendingUp size={12} />
                    +24%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[...chartData]} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#fde68a dark:#27272a" />
                      <XAxis dataKey="month" stroke="#d97706" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#d97706" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fffbeb",
                          border: "1px solid #fde68a",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                        labelStyle={{ color: "#92400e" }}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        fill="url(#colorRevenue)"
                      />
                      <Area
                        type="monotone"
                        dataKey="users"
                        stroke="#ea580c"
                        strokeWidth={2}
                        fill="url(#colorUsers)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-zinc-800/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Recent Activity</CardTitle>
                <CardDescription>Latest user actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activities.map((a) => (
                    <div
                      key={a.id}
                      className="flex items-center gap-3 text-sm py-2 border-b border-slate-100 dark:border-zinc-800/30 last:border-0"
                    >
                      <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-medium text-slate-600 dark:text-zinc-400 shrink-0">
                        {a.user.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-zinc-700 dark:text-zinc-200 truncate">{a.user}</p>
                        <p className="text-xs text-slate-500 dark:text-zinc-500">{a.action}</p>
                      </div>
                      <span className="text-xs text-slate-400 dark:text-zinc-600 whitespace-nowrap">{a.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
}

function MetricCard({ label, value, change, positive }: MetricCardProps) {
  const isPositive = positive ?? !change.startsWith("-");
  return (
    <Card className="border-slate-200 dark:border-zinc-800/50 p-4">
      <p className="text-xs text-amber-600/70 dark:text-zinc-500 mb-1">{label}</p>
      <p className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{value}</p>
      <div className="flex items-center gap-1 mt-1">
        <ArrowUpRight
          size={12}
          className={isPositive ? "text-emerald-500 dark:text-emerald-400" : "text-red-500 dark:text-red-400 rotate-90"}
        />
        <span className={`text-xs font-medium ${isPositive ? "text-emerald-500 dark:text-emerald-400" : "text-red-500 dark:text-red-400"}`}>
          {change}
        </span>
      </div>
    </Card>
  );
}
