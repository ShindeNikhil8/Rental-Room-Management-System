import { useGetDashboardSummaryQuery } from '../store/apiSlice';

const statCards = [
  { label: 'Total Properties', field: 'totalProperties', color: 'bg-indigo-500' },
  { label: 'Total Rooms', field: 'totalRooms', color: 'bg-sky-500' },
  { label: 'Occupied Rooms', field: 'occupiedRooms', color: 'bg-emerald-500' },
  { label: 'Vacant Rooms', field: 'vacantRooms', color: 'bg-rose-500' },
  { label: 'Total Tenants', field: 'totalTenants', color: 'bg-violet-500' },
  { label: 'Active Tenants', field: 'activeTenants', color: 'bg-lime-500' },
  { label: 'Inactive Tenants', field: 'inactiveTenants', color: 'bg-orange-500' }
];

const DashboardPage = () => {
  const { data, isLoading, error } = useGetDashboardSummaryQuery();
  const summary = data?.data;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Owner Dashboard</h1>
            <p className="mt-2 text-slate-600">Fast overview of properties, rooms, and tenant occupancy.</p>
          </div>
          <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-slate-700">
            Analytics snapshot
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading && <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600 shadow-sm">Loading dashboard metrics…</div>}
        {error && <div className="col-span-full rounded-3xl bg-rose-50 p-8 text-rose-700 shadow-sm">Unable to load dashboard data.</div>}
        {summary &&
          statCards.map((card) => (
            <div key={card.field} className={`rounded-3xl p-6 text-white shadow-lg ${card.color}`}>
              <div className="text-sm uppercase tracking-[0.2em] opacity-80">{card.label}</div>
              <div className="mt-4 text-4xl font-semibold">{summary[card.field] ?? 0}</div>
            </div>
          ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl bg-white p-8 shadow-md">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">Recent Properties</h2>
            <span className="text-sm text-slate-500">Latest added</span>
          </div>
          <div className="mt-6 space-y-4">
            {summary?.recentProperties?.length > 0 ? (
              summary.recentProperties.map((property) => (
                <div key={property._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-semibold text-slate-900">{property.name}</div>
                  <div className="mt-1 text-sm text-slate-600">{property.alias || 'No alias provided'}</div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl bg-slate-50 p-4 text-slate-600">No recent properties yet.</div>
            )}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-md">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">Recent Tenants</h2>
            <span className="text-sm text-slate-500">Latest entries</span>
          </div>
          <div className="mt-6 space-y-4">
            {summary?.recentTenants?.length > 0 ? (
              summary.recentTenants.map((tenant) => (
                <div key={tenant._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-semibold text-slate-900">{tenant.fullName}</div>
                  <div className="mt-1 text-sm text-slate-600">{tenant.phoneNumber}</div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl bg-slate-50 p-4 text-slate-600">No recent tenants yet.</div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
