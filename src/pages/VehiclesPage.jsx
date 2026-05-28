import { useState } from 'react';
import { Search } from 'lucide-react';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from '../components/ui/Table';
import StatusBadge from '../components/ui/StatusBadge';
import Input from '../components/ui/Input';
import { mockVehicles as initialVehicles } from '../data/mockData';

const statusOptions = ['Ready', 'Maintenance', 'Broken'];

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [search, setSearch] = useState('');

  const filtered = vehicles.filter((v) =>
    v.plateNumber.toLowerCase().includes(search.toLowerCase()) ||
    v.model.toLowerCase().includes(search.toLowerCase())
  );

  const changeStatus = (id, newStatus) => {
    setVehicles((prev) => prev.map((v) => v.id === id ? { ...v, status: newStatus } : v));
  };

  const statusCounts = {
    Ready: vehicles.filter((v) => v.status === 'Ready').length,
    Maintenance: vehicles.filter((v) => v.status === 'Maintenance').length,
    Broken: vehicles.filter((v) => v.status === 'Broken').length,
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Vehicle Management</h1>
        <p className="text-sm text-slate-500 mt-1">{vehicles.length} vehicles in fleet</p>
      </div>

      {/* Status Summary Cards */}
      <div className="grid grid-cols-3 gap-3 lg:gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-500 uppercase">Ready</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{statusCounts.Ready}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-xs font-medium text-slate-500 uppercase">Maintenance</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{statusCounts.Maintenance}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-xs font-medium text-slate-500 uppercase">Broken</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{statusCounts.Broken}</p>
        </div>
      </div>

      <div className="mb-4 max-w-sm">
        <Input id="vehicle-search" placeholder="Search by plate or model…" value={search} onChange={(e) => setSearch(e.target.value)} icon={Search} />
      </div>

      <Table>
        <TableHead>
          <TableHeader>Plate</TableHeader>
          <TableHeader>Model</TableHeader>
          <TableHeader className="hidden md:table-cell">Year</TableHeader>
          <TableHeader className="hidden lg:table-cell">Assigned Driver</TableHeader>
          <TableHeader>Status</TableHeader>
          <TableHeader>Update Status</TableHeader>
        </TableHead>
        <TableBody>
          {filtered.map((vehicle) => (
            <TableRow key={vehicle.id}>
              <TableCell className="font-mono font-semibold text-slate-900">{vehicle.plateNumber}</TableCell>
              <TableCell>{vehicle.model}</TableCell>
              <TableCell className="hidden md:table-cell">{vehicle.year}</TableCell>
              <TableCell className="hidden lg:table-cell">{vehicle.assignedDriver || <span className="text-slate-400 italic">Unassigned</span>}</TableCell>
              <TableCell><StatusBadge status={vehicle.status} /></TableCell>
              <TableCell>
                <select
                  id={`vehicle-status-${vehicle.id}`}
                  value={vehicle.status}
                  onChange={(e) => changeStatus(vehicle.id, e.target.value)}
                  className="text-sm border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none cursor-pointer transition-all"
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </TableCell>
            </TableRow>
          ))}
          {filtered.length === 0 && (
            <TableRow>
              <TableCell className="text-center text-slate-400 py-8" colSpan={6}>No vehicles found.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
