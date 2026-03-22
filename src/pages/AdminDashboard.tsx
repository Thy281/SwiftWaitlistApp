import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/context/AppContext";
import { useToast } from "@/context/AppContext";
import { useTheme } from "@/context/ThemeContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Users,
  CheckCircle,
  XCircle,
  Clock,
  LogOut,
  RefreshCw,
  Check,
  X,
  RotateCcw,
  UsersRound,
  Loader2,
  Crown,
} from "lucide-react";

type FilterStatus = "all" | "pending" | "accepted" | "rejected";

interface Lead {
  id: string;
  email: string;
  status: string;
  position: number | null;
  acceptedAt?: string | null;
  acceptedBy?: string | null;
  createdAt: string;
}

interface Stats {
  total: number;
  pending: number;
  accepted: number;
  rejected: number;
  nextInQueue: Lead[];
}

interface Limit {
  enabled: boolean;
  max: number;
  used: number;
  remaining: number;
}

export function AdminDashboard() {
  const { logout, admin } = useAuth();
  const { addToast } = useToast();
  useTheme();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [limit, setLimit] = useState<Limit | null>(null);
  const [batchCount, setBatchCount] = useState(10);
  const [batchLoading, setBatchLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [showBatchInput, setShowBatchInput] = useState(false);

  const fetchData = useCallback(async () => {
    if (!admin) return;
    setLoading(true);
    try {
      const [statsData, leadsData] = await Promise.all([
        admin.getStats(),
        admin.getLeads(filter === "all" ? undefined : filter),
      ]);
      setStats(statsData.stats);
      setLimit(statsData.limit);
      setLeads(leadsData.leads);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Erro ao carregar dados";
      addToast("error", message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [admin, filter, addToast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAccept = async (id: string) => {
    if (!admin) return;
    setActionLoading(id);
    try {
      await admin.acceptLead(id);
      addToast("success", "Lead aceito com sucesso!");
      fetchData();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Erro ao aceitar lead";
      addToast("error", message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id: string) => {
    if (!admin) return;
    setActionLoading(id);
    try {
      await admin.rejectLead(id);
      addToast("success", "Lead rejeitado!");
      fetchData();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Erro ao rejeitar lead";
      addToast("error", message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleRevert = async (id: string) => {
    if (!admin) return;
    setActionLoading(id);
    try {
      await admin.revertLead(id);
      addToast("success", "Lead revertido para pending!");
      fetchData();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Erro ao reverter lead";
      addToast("error", message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleBatchAccept = async () => {
    if (!admin || batchCount <= 0) return;
    setBatchLoading(true);
    try {
      const result = await admin.acceptBatch(batchCount);
      addToast("success", `${result.accepted} leads aceitos!`);
      setShowBatchInput(false);
      fetchData();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Erro ao aceitar leads em lote";
      addToast("error", message);
    } finally {
      setBatchLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="outline" className="gap-1">
            <Clock size={12} />
            Pending
          </Badge>
        );
      case "accepted":
        return (
          <Badge className="gap-1 bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30">
            <CheckCircle size={12} />
            Accepted
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="gap-1 bg-red-100 text-red-700 border-red-200 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/30">
            <XCircle size={12} />
            Rejected
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  if (loading && !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950">
        <Loader2 size={40} className="animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  SwiftWaitlist
                </h1>
                <p className="text-xs text-slate-500 dark:text-zinc-500">Admin Panel</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="ghost" size="sm" onClick={fetchData} disabled={loading}>
                <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              </Button>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut size={16} />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<Users size={24} />}
            label="Total"
            value={stats?.total || 0}
            color="slate"
          />
          <StatCard
            icon={<Clock size={24} />}
            label="Pending"
            value={stats?.pending || 0}
            color="amber"
          />
          <StatCard
            icon={<CheckCircle size={24} />}
            label="Accepted"
            value={stats?.accepted || 0}
            color="emerald"
          />
          <StatCard
            icon={<XCircle size={24} />}
            label="Rejected"
            value={stats?.rejected || 0}
            color="red"
          />
        </div>

        {/* Limit Info */}
        {limit?.enabled && (
          <Card className="p-4 mb-8 border-amber-200 dark:border-amber-500/30 bg-amber-50/50 dark:bg-amber-500/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Crown size={20} className="text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="font-medium text-amber-800 dark:text-amber-200">
                    Limite de Aceitações
                  </p>
                  <p className="text-sm text-amber-600/70 dark:text-amber-400/70">
                    {limit.used} de {limit.max} utilizados ({limit.remaining} restantes)
                  </p>
                </div>
              </div>
              <div className="w-32 h-2 bg-amber-200 dark:bg-amber-500/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full"
                  style={{ width: `${(limit.used / limit.max) * 100}%` }}
                />
              </div>
            </div>
          </Card>
        )}

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 rounded-lg p-1 border border-slate-200 dark:border-zinc-800">
            {(["all", "pending", "accepted", "rejected"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  filter === status
                    ? "bg-amber-500 text-white shadow-sm"
                    : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {showBatchInput ? (
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={1}
                  max={stats?.pending || 1}
                  value={batchCount}
                  onChange={(e) => setBatchCount(parseInt(e.target.value) || 0)}
                  className="w-24"
                />
                <Button size="sm" onClick={handleBatchAccept} disabled={batchLoading}>
                  {batchLoading ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                  Aceitar
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setShowBatchInput(false)}>
                  Cancelar
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => setShowBatchInput(true)}
                disabled={filter !== "pending" && filter !== "all"}
                className="gap-2"
              >
                <UsersRound size={16} />
                Batch Accept
              </Button>
            )}
          </div>
        </div>

        {/* Leads Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-800/50">
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-600 dark:text-zinc-400">
                    Email
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-600 dark:text-zinc-400">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-600 dark:text-zinc-400">
                    Posição
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-600 dark:text-zinc-400">
                    Data
                  </th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600 dark:text-zinc-400">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-slate-500 dark:text-zinc-400">
                      Nenhum lead encontrado
                    </td>
                  </tr>
                ) : (
                  leads.map((lead, index) => (
                    <motion.tr
                      key={lead.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="border-b border-slate-100 dark:border-zinc-800/50 hover:bg-slate-50/50 dark:hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-zinc-900 dark:text-zinc-100">{lead.email}</p>
                      </td>
                      <td className="px-4 py-3">{getStatusBadge(lead.status)}</td>
                      <td className="px-4 py-3">
                        {lead.position ? (
                          <span className="text-sm font-medium text-amber-600 dark:text-amber-400">
                            #{lead.position}
                          </span>
                        ) : (
                          <span className="text-sm text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-slate-600 dark:text-zinc-400">
                          {formatDate(lead.createdAt)}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          {lead.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleAccept(lead.id)}
                                disabled={actionLoading === lead.id}
                                className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400"
                              >
                                {actionLoading === lead.id ? (
                                  <Loader2 size={16} className="animate-spin" />
                                ) : (
                                  <Check size={16} />
                                )}
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleReject(lead.id)}
                                disabled={actionLoading === lead.id}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400"
                              >
                                <X size={16} />
                              </Button>
                            </>
                          )}
                          {lead.status === "accepted" && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleRevert(lead.id)}
                              disabled={actionLoading === lead.id}
                              className="text-slate-600 hover:text-slate-700 hover:bg-slate-100 dark:text-zinc-400"
                            >
                              {actionLoading === lead.id ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <RotateCcw size={16} />
                              )}
                            </Button>
                          )}
                          {lead.status === "rejected" && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleRevert(lead.id)}
                              disabled={actionLoading === lead.id}
                              className="text-slate-600 hover:text-slate-700 hover:bg-slate-100 dark:text-zinc-400"
                            >
                              {actionLoading === lead.id ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <RotateCcw size={16} />
                              )}
                            </Button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Footer Info */}
        <div className="mt-6 flex items-center justify-between text-sm text-slate-500 dark:text-zinc-500">
          <p>Mostrando {leads.length} de {stats?.total || 0} leads</p>
          <p>Última atualização: {new Date().toLocaleTimeString("pt-BR")}</p>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: "slate" | "amber" | "emerald" | "red";
}) {
  const colors = {
    slate: "bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400",
    amber: "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
    emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
    red: "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400",
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colors[color]}`}>{icon}</div>
        <div>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{value}</p>
          <p className="text-sm text-slate-500 dark:text-zinc-500">{label}</p>
        </div>
      </div>
    </Card>
  );
}
