import Sidebar from "./Sidebar";
import TopNavbar from "./Navbar";

function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />

      <div className="flex-1 ml-64">
        <TopNavbar />
        <main className="h-screen overflow-y-auto pt-20 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
