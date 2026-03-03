import { Bars3Icon } from "@heroicons/react/24/outline";
import AuthContext from "../../providers/AuthProvider";

export default function Topbar({ setOpen }) {
  const { auth } = useContext(AuthContext);
  console.log(auth);

  return (
    <header className="bg-white border-b px-4 md:px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Hamburger */}
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Bars3Icon className="w-6 h-6" />
        </button>

        <h1 className="font-semibold">Admin Dashboard</h1>
      </div>
      <div>
        <span className="text-sm text-slate-600">{auth?.user.firstname}</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="admin"
          className="w-8 h-8 rounded-full"
        />
      </div>
    </header>
  );
}
