import { motion } from "framer-motion";

interface LogoPlaceholderProps {
  name: string;
}

function LogoPlaceholder({ name }: LogoPlaceholderProps) {
  return (
    <div className="flex items-center gap-2 text-slate-400 dark:text-zinc-600 select-none">
      <div className="h-6 w-6 rounded-md bg-slate-200 dark:bg-zinc-800/80" />
      <span className="text-sm font-medium tracking-wide">{name}</span>
    </div>
  );
}

const companies = ["Vercel", "Linear", "Raycast", "Supabase", "Resend", "Clerk"] as const;

export function SocialProof() {
  return (
    <section className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-5xl text-center"
      >
        <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-zinc-500 mb-10">
          Trusted by teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {companies.map((company) => (
            <LogoPlaceholder key={company} name={company} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
