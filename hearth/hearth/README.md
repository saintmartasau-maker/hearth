# Hearth

> The home for your shop — one warm dashboard for orders, social, profit, and bills. Built for creator-sellers.

A v1 prototype dashboard for multi-channel ecommerce sellers. Shows mock data across four pillars:

1. **Orders** — unified view of Etsy + Shopify with profit-per-order
2. **Profit** — revenue, true profit, and margin trends across 14 days
3. **Social** — Instagram, TikTok, Pinterest engagement with sales correlation
4. **Bills** — subscription tracker with monthly burn vs. profit

Plus an **action layer** at the top: "what should I do today?"

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS with a custom warm palette (cream / terracotta / sage / ink)
- Recharts for the trend chart
- Lucide for icons
- Fraunces (display) + DM Sans (body) from Google Fonts

## Project structure

```
src/
  app/
    layout.tsx       — root layout
    page.tsx         — the dashboard (composes all 4 pillars)
    globals.css      — palette, grain texture, card styles
  components/
    Sidebar.tsx
    TopBar.tsx
    SummaryCard.tsx       — KPIs + 14d revenue/profit chart
    ActionList.tsx        — "what needs you" today
    OrdersTable.tsx       — multi-channel orders w/ profit bar
    SocialCard.tsx        — IG / TikTok / Pinterest snapshot
    SubscriptionsCard.tsx — bills tracker
  data/
    mock.ts          — typed mock data (shaped like real API responses)
```

## Next steps

- Wire up Etsy v3 and Shopify Admin APIs (real OAuth + token refresh)
- Replace `mock.ts` with server-side fetchers
- Add cross-channel correlation between social posts and sales spikes (the differentiator)
- Auth + multi-shop support
