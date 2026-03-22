import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Zap,
  BarChart3,
  Shield,
  Layers,
  Globe,
  Sparkles,
} from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  span: string;
}

const features: Feature[] = [
  {
    icon: Zap,
    title: "Blazing Fast",
    description:
      "Sub-50ms queries on billions of rows. Built on a columnar engine optimized for analytical workloads.",
    span: "md:col-span-2",
  },
  {
    icon: BarChart3,
    title: "Smart Reports",
    description:
      "AI-generated summaries that highlight what changed and why — no more manual digging.",
    span: "md:col-span-1",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II, SSO, RBAC, and end-to-end encryption. Your data never leaves your VPC.",
    span: "md:col-span-1",
  },
  {
    icon: Layers,
    title: "Seamless Integrations",
    description:
      "200+ connectors out of the box. Plug into your existing stack in minutes, not weeks.",
    span: "md:col-span-2",
  },
  {
    icon: Globe,
    title: "Global Edge",
    description:
      "Dashboards served from 40+ PoPs worldwide. Fast for every team member, everywhere.",
    span: "md:col-span-1",
  },
  {
    icon: Sparkles,
    title: "AI Copilot",
    description:
      "Ask questions in plain English and get instant charts, forecasts, and anomaly alerts.",
    span: "md:col-span-2",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function BentoFeatures() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">
            Everything you need,{" "}
            <span className="gradient-text">nothing you don't</span>
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-lg max-w-xl mx-auto">
            Powerful features designed to keep you focused on growth.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`glass-card gradient-border p-6 md:p-8 group hover:bg-slate-50 dark:hover:bg-zinc-900/60 transition-colors ${feature.span}`}
            >
              <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-200 dark:group-hover:bg-amber-500/20 transition-colors">
                <feature.icon size={20} className="text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-100">{feature.title}</h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
