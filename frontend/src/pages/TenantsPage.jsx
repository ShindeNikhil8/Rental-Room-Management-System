import { useState } from 'react';
import TenantCard from '../components/TenantCard';
import { useGetTenantsQuery } from '../store/apiSlice';

const TenantsPage = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [archived, setArchived] = useState('false');
  const { data, error, isLoading } = useGetTenantsQuery({
    page: 1,
    limit: 12,
    status: status !== 'all' ? status : undefined,
    search: search || undefined,
    archived: archived !== 'all' ? archived : undefined
  });

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Tenants</h1>
            <p className="mt-2 text-slate-600">Review tenants, manage assignments, and open tenant profiles.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tenant"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
              <option value="all">All status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <select value={archived} onChange={(e) => setArchived(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
              <option value="false">Current tenants</option>
              <option value="true">Archived tenants</option>
              <option value="all">All tenants</option>
            </select>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {isLoading && <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600 shadow-sm">Loading tenants…</div>}
        {error && <div className="col-span-full rounded-3xl bg-rose-50 p-8 text-rose-700 shadow-sm">Unable to load tenants.</div>}
        {data?.items?.length === 0 && !isLoading && (
          <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600 shadow-sm">No tenants found.</div>
        )}
        {data?.items?.map((tenant) => (
          <TenantCard key={tenant._id} tenant={tenant} />
        ))}
      </div>
    </div>
  );
};

export default TenantsPage;
