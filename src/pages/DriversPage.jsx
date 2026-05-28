import { useState } from 'react';
import { Plus, Pencil, Search } from 'lucide-react';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from '../components/ui/Table';
import StatusBadge from '../components/ui/StatusBadge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import { mockDrivers as initialDrivers } from '../data/mockData';

const emptyDriver = { name: '', license: '', phone: '', address: '' };

export default function DriversPage() {
  const [drivers, setDrivers] = useState(initialDrivers);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);
  const [form, setForm] = useState(emptyDriver);

  const filtered = drivers.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.license.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setEditingDriver(null); setForm(emptyDriver); setModalOpen(true); };
  const openEdit = (driver) => { setEditingDriver(driver); setForm({ name: driver.name, license: driver.license, phone: driver.phone, address: driver.address }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.name || !form.license || !form.phone || !form.address) return;
    if (editingDriver) {
      setDrivers((prev) => prev.map((d) => d.id === editingDriver.id ? { ...d, ...form } : d));
    } else {
      setDrivers((prev) => [...prev, { id: Date.now(), ...form, active: true }]);
    }
    setModalOpen(false);
  };

  const toggleActive = (id) => {
    setDrivers((prev) => prev.map((d) => d.id === id ? { ...d, active: !d.active } : d));
  };

  const handleChange = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Driver Management</h1>
          <p className="text-sm text-slate-500 mt-1">{drivers.length} drivers registered</p>
        </div>
        <Button id="add-driver-btn" icon={Plus} onClick={openAdd}>Add Driver</Button>
      </div>

      <div className="mb-4 max-w-sm">
        <Input id="driver-search" placeholder="Search by name or license…" value={search} onChange={(e) => setSearch(e.target.value)} icon={Search} />
      </div>

      <Table>
        <TableHead>
          <TableHeader>Name</TableHeader>
          <TableHeader>License</TableHeader>
          <TableHeader className="hidden md:table-cell">Phone</TableHeader>
          <TableHeader className="hidden lg:table-cell">Address</TableHeader>
          <TableHeader>Status</TableHeader>
          <TableHeader>Actions</TableHeader>
        </TableHead>
        <TableBody>
          {filtered.map((driver) => (
            <TableRow key={driver.id}>
              <TableCell className="font-medium text-slate-900">{driver.name}</TableCell>
              <TableCell className="font-mono text-xs">{driver.license}</TableCell>
              <TableCell className="hidden md:table-cell">{driver.phone}</TableCell>
              <TableCell className="hidden lg:table-cell text-sm">{driver.address}</TableCell>
              <TableCell>
                <StatusBadge status={driver.active ? 'Active' : 'Locked'} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(driver)} className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer" title="Edit">
                    <Pencil size={15} />
                  </button>
                  <button id={`toggle-driver-${driver.id}`} onClick={() => toggleActive(driver.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${driver.active ? 'bg-emerald-500' : 'bg-red-500'}`}>
                    <span className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform ${driver.active ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
          {filtered.length === 0 && (
            <TableRow>
              <TableCell className="text-center text-slate-400 py-8" colSpan={6}>No drivers found.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingDriver ? 'Edit Driver' : 'Add New Driver'}>
        <div className="space-y-4">
          <Input id="driver-name" label="Full Name" placeholder="John Doe" value={form.name} onChange={handleChange('name')} required />
          <Input id="driver-license" label="License Number" placeholder="DL-2024-XXX" value={form.license} onChange={handleChange('license')} required />
          <Input id="driver-phone" label="Phone" placeholder="(555) 123-4567" value={form.phone} onChange={handleChange('phone')} required />
          <Input id="driver-address" label="Address" placeholder="123 Main St, City" value={form.address} onChange={handleChange('address')} required />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button id="save-driver-btn" onClick={handleSave} disabled={!form.name || !form.license || !form.phone || !form.address}>
              {editingDriver ? 'Save Changes' : 'Add Driver'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
