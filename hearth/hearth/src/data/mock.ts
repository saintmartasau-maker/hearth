// Mock data for the Hearth dashboard prototype.
// Shaped to mirror what real Etsy/Shopify/social APIs return,
// so wiring up real integrations later is mostly a swap.

export type Channel = "etsy" | "shopify";
export type OrderStatus = "paid" | "shipped" | "delivered" | "refunded";

export interface Order {
  id: string;
  channel: Channel;
  orderNumber: string;
  buyer: string;
  product: string;
  quantity: number;
  revenue: number;
  fees: number;
  cogs: number;
  shipping: number;
  adSpend: number;
  profit: number; // computed: revenue - fees - cogs - shipping - adSpend
  status: OrderStatus;
  createdAt: string; // ISO
  country: string;
}

export const orders: Order[] = [
  {
    id: "rcpt_3422",
    channel: "etsy",
    orderNumber: "#3422",
    buyer: "Maya R.",
    product: "Hand-thrown speckled mug",
    quantity: 2,
    revenue: 78.0,
    fees: 6.24,
    cogs: 18.0,
    shipping: 9.5,
    adSpend: 4.2,
    profit: 40.06,
    status: "shipped",
    createdAt: "2026-05-04T09:12:00Z",
    country: "US",
  },
  {
    id: "shop_1188",
    channel: "shopify",
    orderNumber: "#1188",
    buyer: "Tomás L.",
    product: "Linen apron — sage",
    quantity: 1,
    revenue: 64.0,
    fees: 3.8,
    cogs: 22.0,
    shipping: 7.0,
    adSpend: 11.5,
    profit: 19.7,
    status: "paid",
    createdAt: "2026-05-05T03:48:00Z",
    country: "AU",
  },
  {
    id: "rcpt_3421",
    channel: "etsy",
    orderNumber: "#3421",
    buyer: "Priya S.",
    product: "Custom name necklace",
    quantity: 1,
    revenue: 52.0,
    fees: 4.16,
    cogs: 14.0,
    shipping: 4.5,
    adSpend: 2.0,
    profit: 27.34,
    status: "delivered",
    createdAt: "2026-05-03T18:30:00Z",
    country: "UK",
  },
  {
    id: "shop_1187",
    channel: "shopify",
    orderNumber: "#1187",
    buyer: "Jenna K.",
    product: "Beeswax candle set",
    quantity: 3,
    revenue: 96.0,
    fees: 5.6,
    cogs: 36.0,
    shipping: 12.0,
    adSpend: 8.0,
    profit: 34.4,
    status: "shipped",
    createdAt: "2026-05-03T14:11:00Z",
    country: "US",
  },
  {
    id: "rcpt_3420",
    channel: "etsy",
    orderNumber: "#3420",
    buyer: "Aiden W.",
    product: "Personalized leather journal",
    quantity: 1,
    revenue: 88.0,
    fees: 7.04,
    cogs: 26.0,
    shipping: 6.5,
    adSpend: 3.5,
    profit: 44.96,
    status: "paid",
    createdAt: "2026-05-04T22:05:00Z",
    country: "CA",
  },
  {
    id: "shop_1186",
    channel: "shopify",
    orderNumber: "#1186",
    buyer: "Lucia M.",
    product: "Linen apron — terracotta",
    quantity: 2,
    revenue: 128.0,
    fees: 7.6,
    cogs: 44.0,
    shipping: 9.0,
    adSpend: 18.0,
    profit: 49.4,
    status: "paid",
    createdAt: "2026-05-05T01:20:00Z",
    country: "US",
  },
  {
    id: "rcpt_3419",
    channel: "etsy",
    orderNumber: "#3419",
    buyer: "Hana O.",
    product: "Hand-thrown speckled mug",
    quantity: 1,
    revenue: 39.0,
    fees: 3.12,
    cogs: 9.0,
    shipping: 6.0,
    adSpend: 2.1,
    profit: 18.78,
    status: "delivered",
    createdAt: "2026-05-02T11:45:00Z",
    country: "JP",
  },
  {
    id: "shop_1185",
    channel: "shopify",
    orderNumber: "#1185",
    buyer: "Marcus B.",
    product: "Beeswax candle set",
    quantity: 1,
    revenue: 32.0,
    fees: 1.9,
    cogs: 12.0,
    shipping: 5.5,
    adSpend: 9.0,
    profit: 3.6,
    status: "refunded",
    createdAt: "2026-05-01T19:15:00Z",
    country: "US",
  },
];

// 14 days of revenue/profit (most recent last)
export interface DayMetric {
  date: string; // "May 1"
  revenue: number;
  profit: number;
  orders: number;
}

export const last14Days: DayMetric[] = [
  { date: "Apr 22", revenue: 312, profit: 98, orders: 6 },
  { date: "Apr 23", revenue: 287, profit: 84, orders: 5 },
  { date: "Apr 24", revenue: 401, profit: 142, orders: 8 },
  { date: "Apr 25", revenue: 356, profit: 119, orders: 7 },
  { date: "Apr 26", revenue: 489, profit: 168, orders: 9 },
  { date: "Apr 27", revenue: 522, profit: 191, orders: 10 },
  { date: "Apr 28", revenue: 378, profit: 112, orders: 7 },
  { date: "Apr 29", revenue: 612, profit: 224, orders: 12 },
  { date: "Apr 30", revenue: 555, profit: 198, orders: 10 },
  { date: "May 1", revenue: 698, profit: 261, orders: 13 },
  { date: "May 2", revenue: 472, profit: 152, orders: 9 },
  { date: "May 3", revenue: 581, profit: 207, orders: 11 },
  { date: "May 4", revenue: 644, profit: 234, orders: 12 },
  { date: "May 5", revenue: 412, profit: 158, orders: 8 },
];

// Social platform metrics
export interface SocialPlatform {
  platform: "instagram" | "tiktok" | "pinterest";
  handle: string;
  followers: number;
  followerDelta7d: number;
  engagement7d: number; // percentage as float, e.g. 4.2
  engagementDelta: number; // change in pp
  topPost: {
    caption: string;
    impressions: number;
    likes: number;
    saves: number;
    correlatedSales: number;
  };
}

export const socials: SocialPlatform[] = [
  {
    platform: "instagram",
    handle: "@clayandkin",
    followers: 12480,
    followerDelta7d: 184,
    engagement7d: 4.2,
    engagementDelta: 0.6,
    topPost: {
      caption: "New speckled mug drop — limited run of 24",
      impressions: 18420,
      likes: 1247,
      saves: 312,
      correlatedSales: 11,
    },
  },
  {
    platform: "tiktok",
    handle: "@clayandkin",
    followers: 8210,
    followerDelta7d: 422,
    engagement7d: 7.8,
    engagementDelta: 1.2,
    topPost: {
      caption: "Wheel-throwing 12 mugs in 4 minutes",
      impressions: 84200,
      likes: 9120,
      saves: 1840,
      correlatedSales: 18,
    },
  },
  {
    platform: "pinterest",
    handle: "Clay & Kin",
    followers: 3180,
    followerDelta7d: 24,
    engagement7d: 1.4,
    engagementDelta: -0.2,
    topPost: {
      caption: "Earthy tablescape — sage and terracotta",
      impressions: 6210,
      likes: 142,
      saves: 318,
      correlatedSales: 4,
    },
  },
];

// Subscriptions / recurring bills
export interface Subscription {
  id: string;
  name: string;
  category: "tools" | "platform" | "marketing" | "shipping" | "other";
  amount: number; // monthly normalized
  cadence: "monthly" | "yearly";
  nextChargeISO: string;
  icon: string; // emoji for prototype
}

export const subscriptions: Subscription[] = [
  {
    id: "sub_canva",
    name: "Canva Pro",
    category: "tools",
    amount: 12.99,
    cadence: "monthly",
    nextChargeISO: "2026-05-08",
    icon: "🎨",
  },
  {
    id: "sub_klaviyo",
    name: "Klaviyo",
    category: "marketing",
    amount: 45.0,
    cadence: "monthly",
    nextChargeISO: "2026-05-12",
    icon: "✉️",
  },
  {
    id: "sub_printful",
    name: "Printful Plus",
    category: "shipping",
    amount: 24.99,
    cadence: "monthly",
    nextChargeISO: "2026-05-19",
    icon: "📦",
  },
  {
    id: "sub_shopify",
    name: "Shopify Basic",
    category: "platform",
    amount: 39.0,
    cadence: "monthly",
    nextChargeISO: "2026-05-22",
    icon: "🛍",
  },
  {
    id: "sub_etsy",
    name: "Etsy Plus",
    category: "platform",
    amount: 10.0,
    cadence: "monthly",
    nextChargeISO: "2026-05-15",
    icon: "🧵",
  },
  {
    id: "sub_loomly",
    name: "Loomly",
    category: "tools",
    amount: 32.0,
    cadence: "monthly",
    nextChargeISO: "2026-05-26",
    icon: "📅",
  },
  {
    id: "sub_dns",
    name: "Domain (yearly)",
    category: "other",
    amount: 1.5,
    cadence: "yearly",
    nextChargeISO: "2026-09-14",
    icon: "🌐",
  },
];

// Today's action items (the "what should I do" layer)
export interface ActionItem {
  id: string;
  type: "ship" | "social" | "billing" | "insight";
  title: string;
  detail: string;
  urgency: "high" | "medium" | "low";
}

export const todayActions: ActionItem[] = [
  {
    id: "a1",
    type: "ship",
    title: "3 orders need shipping labels",
    detail: "Etsy #3422, Shopify #1188, Etsy #3420 — cutoff 5pm AEST",
    urgency: "high",
  },
  {
    id: "a2",
    type: "social",
    title: "TikTok post is outperforming average",
    detail: "‘Wheel-throwing 12 mugs’ at 84k views — 3.2× your usual reach",
    urgency: "medium",
  },
  {
    id: "a3",
    type: "billing",
    title: "Canva Pro renews in 3 days",
    detail: "$12.99 — your usage was 4 designs last month",
    urgency: "low",
  },
  {
    id: "a4",
    type: "insight",
    title: "Linen apron margin dropped 8%",
    detail: "Higher ad spend on Shopify is eating profit per unit",
    urgency: "medium",
  },
];

// Aggregations
export const summary = {
  revenue7d: last14Days.slice(7).reduce((s, d) => s + d.revenue, 0),
  profit7d: last14Days.slice(7).reduce((s, d) => s + d.profit, 0),
  orders7d: last14Days.slice(7).reduce((s, d) => s + d.orders, 0),
  revenuePrev7d: last14Days.slice(0, 7).reduce((s, d) => s + d.revenue, 0),
  profitPrev7d: last14Days.slice(0, 7).reduce((s, d) => s + d.profit, 0),
  ordersPrev7d: last14Days.slice(0, 7).reduce((s, d) => s + d.orders, 0),
  monthlyBills: subscriptions.reduce(
    (s, sub) => s + (sub.cadence === "monthly" ? sub.amount : sub.amount / 12),
    0,
  ),
};
