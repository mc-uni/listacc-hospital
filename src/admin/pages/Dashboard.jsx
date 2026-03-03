import StatCard from "../../components/ui/StatCard"
import {
  UserGroupIcon,
  CalendarDaysIcon,
  UserIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h2 className="text-xl md:text-2xl font-semibold">Dashboard Overview</h2>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Doctors" value="24" icon={<UserGroupIcon className="w-6 h-6" />} />
        <StatCard title="Patients" value="120" icon={<UserIcon className="w-6 h-6" />} />
        <StatCard title="Appointments" value="18" icon={<CalendarDaysIcon className="w-6 h-6" />} />
        <StatCard title="Revenue" value="₦450k" icon={<CurrencyDollarIcon className="w-6 h-6" />} />
      </div>

      {/* Middle Section */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        {/* Chart Placeholder */}
        <div className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border lg:col-span-2">
          <h3 className="font-semibold mb-3">Appointments Analytics</h3>
          <div className="h-56 md:h-72 bg-gray-100 rounded-xl flex items-center justify-center">
            Chart here
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border">
          <h3 className="font-semibold mb-3">Quick Actions</h3>

          <div className="flex flex-col gap-2">
            <button className="btn-primary">Add Doctor</button>
            <button className="btn-primary">Add Service</button>
            <button className="btn-primary">View Appointments</button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border overflow-x-auto">
        <h3 className="font-semibold mb-3">Recent Appointments</h3>

        <table className="min-w-full text-sm">
          <thead className="text-left border-b">
            <tr>
              <th className="py-2">Patient</th>
              <th className="py-2">Doctor</th>
              <th className="py-2">Date</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-2">John Doe</td>
              <td className="py-2">Dr. Sarah</td>
              <td className="py-2">12 Feb</td>
              <td className="py-2 text-green-600">Confirmed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
//69968af8db0f060b656ffc6f
// "listing": "69968af8db0f060b656ffc6f",
//     "buyer": "69a0115b4652729975cf5318",
//     "seller": "69968814db0f060b656ffc64"