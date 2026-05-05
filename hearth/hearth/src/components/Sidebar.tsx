"use client";

import {
  Home,
  Package,
  Sparkles,
  Receipt,
  TrendingUp,
  Settings,
  Flame,
} from "lucide-react";

const nav = [
  { icon: Home, label: "Today", active: true },
  { icon: Package, label: "Orders" },
  { icon: TrendingUp, label: "Profit" },
  { icon: Sparkles, label: "Social" },
  { icon: Receipt, label: "Bills" },
];

export function Sidebar() {
  return (
    <aside className="w-60 shrink-0 px-5 py-7 hidden lg:flex flex-col gap-8 relative z-10">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-terracotta-500 grid place-items-center shadow-soft">
          <Flame className="w-5 h-5 text-cream-50" strokeWidth={2.2} />
        </div>
        <div>
          <div className="font-display text-xl text-ink-900 leading-none">
            Hearth
          </div>
          <div className="text-[11px] text-ink-500 mt-0.5 tracking-wide uppercase">
            for clay & kin
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1">
        {nav.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-soft text-sm font-medium transition-colors ${
              item.active
                ? "bg-terracotta-50 text-terracotta-700"
                : "text-ink-700 hover:bg-cream-100"
            }`}
          >
            <item.icon className="w-4 h-4" strokeWidth={2} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer card */}
      <div className="mt-auto card-tight p-4 text-xs leading-relaxed text-ink-700">
        <div className="font-display text-base text-ink-900 mb-1">
          Tip of the day
        </div>
        Your TikTok posts on Wednesdays drive 2× more saves. Worth a
        repeat?
      </div>

      <button className="flex items-center gap-2 text-xs text-ink-500 hover:text-ink-900 transition-colors">
        <Settings className="w-3.5 h-3.5" /> Settings
      </button>
    </aside>
  );
}
