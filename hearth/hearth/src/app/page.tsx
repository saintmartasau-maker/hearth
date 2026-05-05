import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { SummaryCard } from "@/components/SummaryCard";
import { ActionList } from "@/components/ActionList";
import { OrdersTable } from "@/components/OrdersTable";
import { SocialCard } from "@/components/SocialCard";
import { SubscriptionsCard } from "@/components/SubscriptionsCard";

export default function Page() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 px-5 md:px-10 py-7 max-w-[1400px] mx-auto w-full relative z-10">
        <TopBar />

        {/* Hero row: summary + actions */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5 rise"
          style={{ animationDelay: "60ms" }}
        >
          <div className="lg:col-span-2">
            <SummaryCard />
          </div>
          <div>
            <ActionList />
          </div>
        </div>

        {/* Orders */}
        <div
          className="mb-5 rise"
          style={{ animationDelay: "140ms" }}
        >
          <OrdersTable />
        </div>

        {/* Social + bills */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-10 rise"
          style={{ animationDelay: "220ms" }}
        >
          <SocialCard />
          <SubscriptionsCard />
        </div>

        <footer className="text-center text-xs text-ink-500 py-6 border-t border-cream-200">
          Hearth · v0.1 prototype · all data is mock data
        </footer>
      </main>
    </div>
  );
}
