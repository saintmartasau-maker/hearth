import { Bell, Search } from "lucide-react";

export function TopBar() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <div className="text-sm text-ink-500">
          {greeting}, <span className="text-ink-900 font-medium">Mira</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl text-ink-900 mt-1 tracking-tight">
          Today at <span className="wavy-underline">the hearth</span>
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 card-tight px-3.5 py-2 text-sm text-ink-500">
          <Search className="w-4 h-4" />
          <span>Search orders, products…</span>
          <kbd className="ml-2 text-[10px] bg-cream-200 px-1.5 py-0.5 rounded font-mono text-ink-700">
            ⌘K
          </kbd>
        </div>
        <button className="w-10 h-10 grid place-items-center rounded-full bg-cream-100 hover:bg-cream-200 transition-colors relative">
          <Bell className="w-4 h-4 text-ink-700" />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-terracotta-500" />
        </button>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta-300 to-terracotta-500 grid place-items-center text-cream-50 font-display font-semibold shadow-soft">
          M
        </div>
      </div>
    </header>
  );
}
