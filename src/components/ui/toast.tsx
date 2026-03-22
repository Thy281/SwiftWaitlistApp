import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { useToast } from "@/context/AppContext";

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg backdrop-blur-xl border ${
              toast.type === "success"
                ? "bg-emerald-50/90 border-emerald-200 dark:bg-emerald-900/80 dark:border-emerald-700"
                : toast.type === "error"
                ? "bg-red-50/90 border-red-200 dark:bg-red-900/80 dark:border-red-700"
                : "bg-slate-50/90 border-slate-200 dark:bg-zinc-800/80 dark:border-zinc-700"
            }`}
          >
            {toast.type === "success" && (
              <CheckCircle size={20} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
            )}
            {toast.type === "error" && (
              <AlertCircle size={20} className="text-red-600 dark:text-red-400 shrink-0" />
            )}
            {toast.type === "info" && (
              <Info size={20} className="text-blue-600 dark:text-blue-400 shrink-0" />
            )}
            <p
              className={`text-sm font-medium ${
                toast.type === "success"
                  ? "text-emerald-800 dark:text-emerald-200"
                  : toast.type === "error"
                  ? "text-red-800 dark:text-red-200"
                  : "text-slate-800 dark:text-zinc-200"
              }`}
            >
              {toast.message}
            </p>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-2 p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <X size={16} className="text-slate-500 dark:text-zinc-400" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
