import { Users, Truck, AlertTriangle, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Total Drivers', value: '24', change: '+3 this month', icon: Users, color: 'bg-primary-50 text-primary-600' },
  { label: 'Active Vehicles', value: '18', change: '4 in maintenance', icon: Truck, color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Pending Alerts', value: '5', change: '2 critical', icon: AlertTriangle, color: 'bg-amber-50 text-amber-600' },
  { label: 'Deliveries Today', value: '47', change: '+12% vs yesterday', icon: TrendingUp, color: 'bg-violet-50 text-violet-600' },
];

export default function OverviewPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Welcome back, Sarah. Here&apos;s your fleet summary.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{stat.label}</p>
            <p className="text-xs text-slate-400 mt-2">{stat.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
