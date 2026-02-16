import { NavLink } from "react-router-dom";

function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Register Patient", path: "/patients/register" },
    { name: "Patients", path: "/patients" },
    { name: "Doctors", path: "/doctors" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <aside className="fixed left-0 top-0 w-64 h-screen bg-white shadow-md">
      <div className="p-6 font-bold text-blue-600 text-xl">
        VoCare
      </div>

      <nav className="px-4 space-y-2 overflow-y-auto h-[calc(100vh-96px)]">
        {links.map(link => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded transition
               ${
                 isActive
                   ? "bg-blue-100 text-blue-600 font-medium"
                   : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
               }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
