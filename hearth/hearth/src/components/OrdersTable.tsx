"use client";

import { orders, type Order } from "@/data/mock";
import { useState } from "react";

const statusStyle: Record<string, string> = {
  paid: "bg-butter/30 text-ink-900",
  shipped: "bg-sage-100 text-sage-700",
  delivered: "bg-sage-300/40 text-sage-700",
  refunded: "bg-rose/20 text-terracotta-700",
};

function ChannelBadge({ channel }: { channel: Order["channel"] }) {
  const style =
    channel === "etsy"
      ? "bg-terracotta-50 text-terracotta-700 border-terracotta-100"
      : "bg-sage-100 text-sage-700 border-sage-300/30";
  const label = channel === "etsy" ? "Etsy" : "Shopify";
  return (
    <span
      className={`pill border ${style}`}
      style={{ fontFamily: "DM Sans" }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

function ProfitBar({ profit, revenue }: { profit: number; revenue: number }) {
  const pct = revenue > 0 ? (profit / revenue) * 100 : 0;
  const positive = profit > 0;
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="text-sm tabular font-medium text-ink-900">
        ${profit.toFixed(2)}
      </div>
      <div className="text-xs text-ink-500 tabular">
        {pct.toFixed(0)}%
      </div>
      <div className="flex-1 h-1.5 bg-cream-200 rounded-full overflow-hidden min-w-[40px]">
        <div
          className={`h-full rounded-full ${
            positive ? "bg-sage-500" : "bg-terracotta-500"
          }`}
          style={{ width: `${Math.min(Math.max(pct, 0), 100)}%` }}
        />
      </div>
    </div>
  );
}

export function OrdersTable() {
  const [filter, setFilter] = useState<"all" | "etsy" | "shopify">("all");
  const filtered =
    filter === "all" ? orders : orders.filter((o) => o.channel === filter);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">
            Recent orders
          </div>
          <h3 className="font-display text-xl text-ink-900">
            Across all your shops
          </h3>
        </div>
        <div className="flex gap-1 p-1 bg-cream-100 rounded-full text-xs font-medium">
          {(["all", "etsy", "shopify"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full transition-colors capitalize ${
                filter === f
                  ? "bg-cream-50 text-ink-900 shadow-soft"
                  : "text-ink-500 hover:text-ink-900"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto -mx-2">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ink-500 text-xs uppercase tracking-wider">
              <th className="font-medium px-2 py-2">Order</th>
              <th className="font-medium px-2 py-2">Product</th>
              <th className="font-medium px-2 py-2">Buyer</th>
              <th className="font-medium px-2 py-2 text-right">Revenue</th>
              <th className="font-medium px-2 py-2">Profit</th>
              <th className="font-medium px-2 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr
                key={o.id}
                className="border-t border-cream-200 hover:bg-cream-50 transition-colors"
              >
                <td className="px-2 py-3">
                  <div className="flex flex-col gap-1.5">
                    <ChannelBadge channel={o.channel} />
                    <span className="text-xs text-ink-500 font-mono">
                      {o.orderNumber}
                    </span>
                  </div>
                </td>
                <td className="px-2 py-3 text-ink-900 max-w-[220px] truncate">
                  {o.product}
                  {o.quantity > 1 && (
                    <span className="text-ink-500 text-xs ml-1">
                      ×{o.quantity}
                    </span>
                  )}
                </td>
                <td className="px-2 py-3 text-ink-700">{o.buyer}</td>
                <td className="px-2 py-3 text-right tabular text-ink-900 font-medium">
                  ${o.revenue.toFixed(2)}
                </td>
                <td className="px-2 py-3 min-w-[180px]">
                  <ProfitBar profit={o.profit} revenue={o.revenue} />
                </td>
                <td className="px-2 py-3">
                  <span className={`pill ${statusStyle[o.status]}`}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 pt-4 border-t border-cream-200 flex items-center justify-between text-xs text-ink-500">
        <span>
          Showing {filtered.length} of {orders.length} recent orders
        </span>
        <button className="text-terracotta-700 hover:text-terracotta-900 font-medium">
          View all →
        </button>
      </div>
    </div>
  );
}
