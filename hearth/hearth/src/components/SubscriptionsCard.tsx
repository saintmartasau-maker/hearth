import { subscriptions, summary } from "@/data/mock";
import { Calendar } from "lucide-react";

const categoryStyle: Record<string, string> = {
  tools: "bg-cream-200 text-ink-700",
  platform: "bg-terracotta-50 text-terracotta-700",
  marketing: "bg-rose/20 text-terracotta-700",
  shipping: "bg-sage-100 text-sage-700",
  other: "bg-cream-100 text-ink-500",
};

function daysUntil(iso: string) {
  const d = new Date(iso);
  const today = new Date("2026-05-05");
  return Math.ceil((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function SubscriptionsCard() {
  const sorted = [...subscriptions].sort(
    (a, b) =>
      new Date(a.nextChargeISO).getTime() -
      new Date(b.nextChargeISO).getTime(),
  );

  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-5 gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">
            Bills & subscriptions
          </div>
          <h3 className="font-display text-xl text-ink-900">
            <span className="tabular">${summary.monthlyBills.toFixed(0)}</span>{" "}
            / month in tools
          </h3>
        </div>
        <div className="text-right text-xs text-ink-500">
          {subscriptions.length} active
          <br />
          <span className="text-terracotta-700 font-medium">
            {(
              (summary.monthlyBills / (summary.profit7d * (30 / 7))) *
              100
            ).toFixed(0)}
            % of monthly profit
          </span>
        </div>
      </div>

      <ul className="flex flex-col gap-1.5">
        {sorted.map((sub) => {
          const days = daysUntil(sub.nextChargeISO);
          const soon = days <= 5;
          return (
            <li
              key={sub.id}
              className="flex items-center gap-3 p-2.5 -mx-2 rounded-soft hover:bg-cream-100 transition-colors"
            >
              <div className="w-9 h-9 shrink-0 rounded-soft bg-cream-100 grid place-items-center text-base">
                {sub.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-ink-900">
                    {sub.name}
                  </span>
                  <span
                    className={`pill ${categoryStyle[sub.category]} text-[10px]`}
                  >
                    {sub.category}
                  </span>
                </div>
                <div className="text-xs text-ink-500 flex items-center gap-1 mt-0.5">
                  <Calendar className="w-3 h-3" />
                  {soon ? (
                    <span className="text-terracotta-700 font-medium">
                      in {days} {days === 1 ? "day" : "days"}
                    </span>
                  ) : (
                    <>in {days} days</>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-medium text-ink-900 tabular">
                  ${sub.amount.toFixed(2)}
                </div>
                <div className="text-[10px] text-ink-500 uppercase tracking-wider">
                  {sub.cadence === "yearly" ? "/yr" : "/mo"}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
