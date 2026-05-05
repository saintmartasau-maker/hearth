import { todayActions } from "@/data/mock";
import {
  Package,
  Sparkles,
  Receipt,
  Lightbulb,
  ChevronRight,
} from "lucide-react";

const iconMap = {
  ship: Package,
  social: Sparkles,
  billing: Receipt,
  insight: Lightbulb,
};

const urgencyStyle = {
  high: "bg-terracotta-50 text-terracotta-700",
  medium: "bg-cream-200 text-ink-700",
  low: "bg-sage-100 text-sage-700",
};

const urgencyLabel = {
  high: "Now",
  medium: "Soon",
  low: "FYI",
};

export function ActionList() {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">
            What needs you
          </div>
          <h3 className="font-display text-xl text-ink-900">
            {todayActions.length} things today
          </h3>
        </div>
      </div>

      <ul className="flex flex-col gap-2">
        {todayActions.map((action) => {
          const Icon = iconMap[action.type];
          return (
            <li
              key={action.id}
              className="group flex items-start gap-3 p-3 -mx-2 rounded-soft hover:bg-cream-100 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 shrink-0 rounded-soft bg-cream-100 grid place-items-center mt-0.5">
                <Icon className="w-4 h-4 text-terracotta-700" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className={`pill ${urgencyStyle[action.urgency]}`}
                  >
                    {urgencyLabel[action.urgency]}
                  </span>
                </div>
                <div className="text-sm font-medium text-ink-900">
                  {action.title}
                </div>
                <div className="text-xs text-ink-500 mt-0.5 leading-relaxed">
                  {action.detail}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-ink-500 mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
