import { Link } from "react-router-dom";
import { FiBell } from "react-icons/fi";

function TopNavbar() {
  return (
    <header className="fixed top-0 left-64 right-0 z-40 flex items-center justify-between bg-white px-6 py-4 shadow-sm">
      <h1 className="text-lg font-semibold">Dashboard</h1>

      <div className="flex items-center gap-4">
        <Link
          to="/notifications"
          className="text-gray-500 hover:text-gray-700 transition"
          aria-label="Notification history"
        >
          <FiBell className="text-xl" />
        </Link>
        <img
          src="https://via.placeholder.com/32"
          alt="profile"
          className="rounded-full"
        />
      </div>
    </header>
  );
}

export default TopNavbar;
