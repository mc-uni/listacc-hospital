import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useContext } from "react";
import AuthContext from "../../providers/AuthProvider";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const {auth} = useContext(AuthContext)
  console.log(auth)

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col">
        <Topbar setOpen={setOpen} />

        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}