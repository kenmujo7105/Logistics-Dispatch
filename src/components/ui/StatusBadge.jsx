const statusStyles = {
  Ready:       'bg-emerald-50 text-emerald-700 border-emerald-200',
  Maintenance: 'bg-amber-50 text-amber-700 border-amber-200',
  Broken:      'bg-red-50 text-red-700 border-red-200',
  Active:      'bg-emerald-50 text-emerald-700 border-emerald-200',
  Locked:      'bg-red-50 text-red-700 border-red-200',
};

const dotStyles = {
  Ready:       'bg-emerald-500',
  Maintenance: 'bg-amber-500',
  Broken:      'bg-red-500',
  Active:      'bg-emerald-500',
  Locked:      'bg-red-500',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border
        ${statusStyles[status] || 'bg-slate-50 text-slate-600 border-slate-200'}
      `}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${dotStyles[status] || 'bg-slate-400'}`}
        style={{ animation: status === 'Ready' || status === 'Active' ? 'pulse-dot 2s infinite' : 'none' }}
      />
      {status}
    </span>
  );
}
