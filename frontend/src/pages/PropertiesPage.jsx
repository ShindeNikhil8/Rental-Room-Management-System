import { useState } from 'react';
import { useGetPropertiesQuery } from '../store/apiSlice';
import PropertyCard from '../components/PropertyCard';

const PropertiesPage = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const { data, error, isLoading } = useGetPropertiesQuery({
    page: 1,
    limit: 12,
    search: search || undefined,
    status: status !== 'all' ? status : undefined
  });

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Properties</h1>
            <p className="mt-2 text-slate-600">Manage your properties, review occupancy, and navigate to room details.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search properties"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {isLoading && <div className="col-span-full rounded-3xl bg-white p-8 text-slate-600 shadow-sm">Loading properties…</div>}
        {error && <div className="col-span-full rounded-3xl bg-rose-50 p-8 text-rose-700 shadow-sm">Unable to load properties.</div>}
        {data?.items?.length === 0 && !isLoading && (
          <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600 shadow-sm">No properties found.</div>
        )}
        {data?.items?.map((property) => (
          <PropertyCard key={property._id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default PropertiesPage;
