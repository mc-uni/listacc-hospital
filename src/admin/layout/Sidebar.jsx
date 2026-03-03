import { NavLink } from "react-router-dom";

const menu = [
  { name: "Overview", path: "/admin" },
  { name: "Doctors", path: "/admin/doctors" },
  { name: "Services", path: "/admin/services" },
  { name: "Appointments", path: "/admin/appointments" },
  { name: "Settings", path: "/admin/settings" },
];

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-black text-white z-40 transform transition-transform md:hidden"
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-4 font-bold border-b">Hospital Admin</div>

        <nav className="p-4 space-y-2">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-gray-100 hover:text-black"
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-black text-white border-r p-4 flex-col">
        <h2 className="text-xl font-bold mb-6">Hospital Admin</h2>

        <nav className="space-y-2">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className="block px-3 py-2 rounded-lg hover:bg-gray-100 hover:text-black"
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}