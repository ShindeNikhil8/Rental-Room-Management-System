import { useState } from 'react';
import { useGetDepositsQuery, useGetPropertiesQuery } from '../store/apiSlice';

const DepositsPage = () => {
  const [search, setSearch] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data, isLoading } = useGetDepositsQuery({
    page: 1,
    limit: 50,
    search: search || undefined,
    propertyId: propertyId || undefined
  });
  const deposits = data?.items || [];

  const exportCSV = () => {
    const rows = deposits.map((d) => ({
      paidDate: d.paidDate || d.createdAt || '',
      amount: d.amount,
      tenant: d.tenant?.fullName || '',
      property: d.property?.name || '',
      room: d.room?.roomNumber || '',
      remarks: d.remarks || ''
    }));
    const keys = Object.keys(rows[0] || {});
    const csv = [keys.join(',')].concat(rows.map((row) => keys.map((k) => `"${(row[k] ?? '')}"`).join(','))).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deposits_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Deposits</h1>
            <p className="mt-2 text-slate-600">Tenant deposit records.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search deposits"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
            />
            <select value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
              <option value="">All properties</option>
              {propertiesData?.items?.map((property) => (
                <option key={property._id} value={property._id}>{property.name}</option>
              ))}
            </select>
            <button onClick={exportCSV} className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Export CSV</button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          deposits.map((d) => (
            <div key={d._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-lg font-semibold">₹{d.amount}</div>
              <div className="text-sm text-slate-600">Tenant: {d.tenant?.fullName}</div>
              <div className="text-sm text-slate-600">Property: {d.property?.name}</div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default DepositsPage;
