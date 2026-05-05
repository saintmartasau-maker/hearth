import { socials } from "@/data/mock";
import { TrendingUp, TrendingDown, Heart, Bookmark, Eye } from "lucide-react";

const platformLabel: Record<string, { name: string; color: string }> = {
  instagram: { name: "Instagram", color: "from-rose to-terracotta-500" },
  tiktok: { name: "TikTok", color: "from-ink-900 to-ink-700" },
  pinterest: { name: "Pinterest", color: "from-terracotta-700 to-terracotta-500" },
};

function fmt(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return n.toString();
}

export function SocialCard() {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-500 mb-1">
            Social pulse
          </div>
          <h3 className="font-display text-xl text-ink-900">
            What's reaching people
          </h3>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {socials.map((s) => {
          const positive = s.followerDelta7d >= 0;
          const engPositive = s.engagementDelta >= 0;
          const meta = platformLabel[s.platform];
          return (
            <div
              key={s.platform}
              className="card-tight p-4 hover:bg-cream-50 transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${meta.color} grid place-items-center text-cream-50 font-display font-semibold text-sm shrink-0`}
                >
                  {meta.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-sm font-medium text-ink-900">
                      {meta.name}
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1 text-ink-500">
                        <span className="tabular text-ink-900 font-medium">
                          {fmt(s.followers)}
                        </span>{" "}
                        followers
                      </div>
                      <div
                        className={`flex items-center gap-0.5 font-medium ${
                          positive ? "text-sage-700" : "text-terracotta-700"
                        }`}
                      >
                        {positive ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        +{s.followerDelta7d}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5">{s.handle}</div>
                </div>
              </div>

              {/* Engagement + top post */}
              <div className="flex items-center gap-4 mt-3 pl-12">
                <div className="text-xs">
                  <span className="text-ink-500">Engagement</span>{" "}
                  <span className="tabular font-medium text-ink-900">
                    {s.engagement7d.toFixed(1)}%
                  </span>{" "}
                  <span
                    className={
                      engPositive ? "text-sage-700" : "text-terracotta-700"
                    }
                  >
                    ({engPositive ? "+" : ""}
                    {s.engagementDelta.toFixed(1)}pp)
                  </span>
                </div>
              </div>

              {/* Top post */}
              <div className="mt-3 pl-12 border-l-2 border-terracotta-100 ml-4 -ml-0">
                <div className="pl-4 border-l-2 border-terracotta-100">
                  <div className="text-[11px] uppercase tracking-wider text-ink-500 mb-1">
                    Top post
                  </div>
                  <div className="text-sm text-ink-900 italic font-display mb-2">
                    "{s.topPost.caption}"
                  </div>
                  <div className="flex items-center gap-4 text-xs text-ink-500 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" /> {fmt(s.topPost.impressions)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" /> {fmt(s.topPost.likes)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bookmark className="w-3 h-3" /> {fmt(s.topPost.saves)}
                    </span>
                    {s.topPost.correlatedSales > 0 && (
                      <span className="pill bg-sage-100 text-sage-700">
                        ~{s.topPost.correlatedSales} likely sales
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
