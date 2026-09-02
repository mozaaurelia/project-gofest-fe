import Header from "../../../components/admin/dashboard/header";
import StatsGrid from "../../../components/admin/dashboard/stats-grid";
import SalesChart from "../../../components/admin/dashboard/sales-chart";
import RecentOrders from "../../../components/admin/dashboard/recent-orders";

export const metadata = {
  title: "Dashboard — Admin Go fest!",
};

export default function AdminDashboardPage() {
  return (
    <>
      <Header title="Dashboard" subtitle="Ringkasan performa Go fest! hari ini" />

      <main className="space-y-6 p-6 lg:p-8">
        <StatsGrid />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SalesChart />
          </div>
        </div>

        <RecentOrders />
      </main>
    </>
  );
}