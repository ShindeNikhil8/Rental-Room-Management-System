import { useState } from 'react';
import { useGetRentsQuery } from '../store/apiSlice';
import RentCard from '../components/RentCard';
import { Link } from 'react-router-dom';

const RentsPage = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [archived, setArchived] = useState('false');
  const { data, isLoading } = useGetRentsQuery({
    page: 1,
    limit: 50,
    search: search || undefined,
    status: status !== 'all' ? status : undefined,
    archived: archived !== 'all' ? archived : undefined
  });
  const rents = data?.items || [];

  const exportCSV = () => {
    const rows = rents.map((r) => ({
      rentMonth: r.rentMonth,
      rentAmount: r.rentAmount,
      paidAmount: r.paidAmount,
      remainingAmount: r.remainingAmount,
      status: r.status,
      tenant: r.tenant?.fullName || '',
      room: r.room?.roomNumber || '',
      property: r.property?.name || '',
      paidDate: r.paidDate || '',
      transactionId: r.transactionId || '',
      remarks: r.remarks || ''
    }));
    const keys = Object.keys(rows[0] || {});
    const csv = [keys.join(',')].concat(rows.map((row) => keys.map((k) => `"${(row[k] ?? '')}"`).join(','))).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rents_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Rents</h1>
            <p className="mt-2 text-slate-600">Recent rent records and status.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search rents"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
              <option value="all">All status</option>
              <option value="pending">Pending</option>
              <option value="partial">Partial</option>
              <option value="paid">Paid</option>
            </select>
            <select value={archived} onChange={(e) => setArchived(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
              <option value="false">Active rents</option>
              <option value="true">Archived rents</option>
              <option value="all">All rents</option>
            </select>
            <button onClick={exportCSV} className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Export CSV</button>
          </div>
        </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          rents.map((r) => (
            <Link key={r._id} to={`/rents/${r._id}`} className="block">
              <RentCard rent={r} />
            </Link>
          ))
        )}
      </section>
    </div>
  );
};

export default RentsPage;
