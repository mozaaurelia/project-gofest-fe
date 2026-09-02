import Sidebar from "../../components/admin/dashboard/sidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[var(--gf-bg)]">
      <Sidebar />
      <div className="flex-1">{children}</div>
    </div>
  );
}