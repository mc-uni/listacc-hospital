export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-lg md:text-xl font-semibold">{value}</h3>
      </div>

      <div className="text-primary">{icon}</div>
    </div>
  );
}