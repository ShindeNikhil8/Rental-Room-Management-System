import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetMaintenanceQuery, useGetPropertiesQuery } from '../store/apiSlice';

const MaintenancePage = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [propertyId, setPropertyId] = useState('');
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data, isLoading } = useGetMaintenanceQuery({
    page: 1,
    limit: 50,
    search: search || undefined,
    status: status !== 'all' ? status : undefined,
    propertyId: propertyId || undefined
  });
  const records = data?.data?.items || [];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Maintenance</h1>
            <p className="mt-2 text-slate-600">Manage maintenance requests and completed repairs.</p>
          </div>
          <Link to="/maintenance/create" className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-800">
            Add Request
          </Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search maintenance"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            <option value="all">All status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            <option value="">All properties</option>
            {propertiesData?.data?.items?.map((property) => (
              <option key={property._id} value={property._id}>{property.name}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div className="col-span-full rounded-3xl bg-white p-8 text-slate-600 shadow-sm">Loading maintenance requests…</div>
        ) : records.length === 0 ? (
          <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600 shadow-sm">No maintenance requests found.</div>
        ) : (
          records.map((record) => (
            <div key={record._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{record.issueType || 'Maintenance Issue'}</h3>
                  <p className="text-sm text-slate-600">{record.property?.name || 'Unknown property'}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide text-slate-600">{record.status}</span>
              </div>
              <div className="mt-4 text-sm text-slate-600">Room: {record.room?.roomNumber || 'N/A'}</div>
              <div className="mt-2 text-sm text-slate-600">Assigned crew: {record.assignedTo || 'Unassigned'}</div>
              <div className="mt-3 text-sm text-slate-600">{record.description || 'No description provided.'}</div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default MaintenancePage;
