export function Footer() {
  return (
    <footer id="about" className="py-12 px-6 border-t border-slate-200 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="SwiftWaitlist" className="h-6 w-6" />
            <span className="text-sm font-semibold text-slate-600 dark:text-zinc-400">SwiftWaitlist</span>
          </div>
          <p className="text-xs text-slate-400 dark:text-zinc-600">
            &copy; {new Date().getFullYear()} SwiftWaitlist. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
