"use client";

import { summary, last14Days } from "@/data/mock";
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function pctChange(current: number, prev: number) {
  if (prev === 0) return 0;
  return ((current - prev) / prev) * 100;
}

function Stat({
  label,
  value,
  prev,
  unit,
}: {
  label: string;
  value: number;
  prev: number;
  unit: "currency" | "number";
}) {
  const pct = pctChange(value, prev);
  const positive = pct >= 0;
  const display =
    unit === "currency"
      ? `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
      : value.toLocaleString();

  return (
    <div className="flex-1 min-w-0">
      <div className="text-xs text-ink-500 uppercase tracking-wider mb-2">
        {label}
      </div>
      <div className="font-display text-3xl text-ink-900 tabular leading-none">
        {display}
      </div>
      <div
        className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
          positive ? "text-sage-700" : "text-terracotta-700"
        }`}
      >
        {positive ? (
          <ArrowUpRight className="w-3.5 h-3.5" />
        ) : (
          <ArrowDownRight className="w-3.5 h-3.5" />
        )}
        {Math.abs(pct).toFixed(1)}% vs last week
      </div>
    </div>
  );
}

export function SummaryCard() {
  const margin =
    summary.revenue7d > 0 ? (summary.profit7d / summary.revenue7d) * 100 : 0;

  return (
    <div className="card p-7 lift">
      <div className="flex items-start justify-between mb-7 gap-6 flex-wrap">
        <div>
          <div className="flex items-center gap-2 text-sm text-ink-500 mb-1">
            <TrendingUp className="w-4 h-4 text-terracotta-500" />
            Last 7 days
          </div>
          <h2 className="font-display text-2xl text-ink-900">
            You kept{" "}
            <span className="text-terracotta-700">
              ${summary.profit7d.toFixed(0)}
            </span>{" "}
            of <span className="tabular">${summary.revenue7d.toFixed(0)}</span>{" "}
            this week
          </h2>
          <div className="text-sm text-ink-500 mt-1">
            That's a{" "}
            <span className="text-ink-900 font-medium">
              {margin.toFixed(1)}%
            </span>{" "}
            margin across {summary.orders7d} orders
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-8 mb-6">
        <Stat
          label="Revenue"
          value={summary.revenue7d}
          prev={summary.revenuePrev7d}
          unit="currency"
        />
        <Stat
          label="Profit"
          value={summary.profit7d}
          prev={summary.profitPrev7d}
          unit="currency"
        />
        <Stat
          label="Orders"
          value={summary.orders7d}
          prev={summary.ordersPrev7d}
          unit="number"
        />
      </div>

      {/* Chart */}
      <div className="h-44 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={last14Days}
            margin={{ top: 10, right: 8, left: 8, bottom: 0 }}
          >
            <defs>
              <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C97A4F" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#C97A4F" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7A8A6B" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#7A8A6B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              tick={{ fill: "#7A6A5C", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval={1}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: "#FFFDF8",
                border: "1px solid rgba(92,45,24,0.12)",
                borderRadius: 12,
                fontSize: 12,
                color: "#2A1F18",
                boxShadow: "0 4px 16px rgba(92,45,24,0.08)",
              }}
              formatter={(v: number, name: string) => [
                `$${v}`,
                name === "revenue" ? "Revenue" : "Profit",
              ]}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#C97A4F"
              strokeWidth={2}
              fill="url(#gRev)"
            />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="#7A8A6B"
              strokeWidth={2}
              fill="url(#gProfit)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
