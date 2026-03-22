import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, Sparkles, Clock, Loader2 } from "lucide-react";
import { useToast } from "@/context/AppContext";

export function HeroSection() {
  const { addToast } = useToast();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email é obrigatório.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Por favor, insira um e-mail válido.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
      const response = await fetch(`${baseUrl}/api/waitlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setError("Este e-mail já está na fila de espera.");
        } else {
          setError(data.message || "Erro ao enviar o e-mail. Tente novamente.");
        }
        return;
      }

      setSubmitted(true);
      addToast("success", "Você entrou na fila de espera!");
    } catch {
      addToast("error", "Erro de conexão. Verifique o servidor.");
      setError("Erro de conexão. Verifique o servidor e tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="waitlist"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full dark:bg-amber-500/5 bg-amber-400/10 blur-3xl" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full dark:bg-orange-500/5 bg-orange-400/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Badge className="mb-6 gap-1.5">
            <Sparkles size={12} />
            Early Access — Limited Spots
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-zinc-900 dark:text-zinc-100"
        >
          Analytics that{" "}
          <span className="gradient-text">actually move</span>
          <br />
          the needle.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Stop drowning in dashboards. Sinistro surfaces the insights that
          matter — so you can ship faster and grow smarter.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
                className="h-12 rounded-xl text-base"
              />
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto gap-2 shrink-0"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    Entrar na fila
                    <ArrowRight size={16} />
                  </>
                )}
              </Button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 glass-card px-6 py-5 max-w-md mx-auto"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 size={24} className="text-emerald-500 dark:text-emerald-400 shrink-0" />
                <div className="text-left">
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Você entrou na fila de espera!
                  </p>
                  <p className="text-xs text-slate-500 dark:text-zinc-500">
                    Entraremos em contato em <strong className="text-zinc-700 dark:text-zinc-300">{email}</strong>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-3 py-1.5 rounded-full">
                <Clock size={12} />
                <span>Aguarde sua vez na fila</span>
              </div>
            </motion.div>
          )}

          {error && (
            <p className="mt-4 text-sm text-red-600 dark:text-red-400">{error}</p>
          )}

          <p className="mt-4 text-xs text-slate-500 dark:text-zinc-500">
            Junte-se a outros fundadores na fila. Sem spam, nunca.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
