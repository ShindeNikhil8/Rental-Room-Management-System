import { useState } from 'react';
import { useGetVehiclesQuery, useGetPropertiesQuery } from '../store/apiSlice';

const VehiclesPage = () => {
  const [search, setSearch] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data, isLoading } = useGetVehiclesQuery({
    page: 1,
    limit: 50,
    search: search || undefined,
    propertyId: propertyId || undefined
  });
  const vehicles = data?.items || [];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Vehicles</h1>
            <p className="mt-2 text-slate-600">Manage tenant vehicle registrations.</p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search vehicles"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
          />
          <select value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            <option value="">All properties</option>
            {propertiesData?.items?.map((property) => (
              <option key={property._id} value={property._id}>{property.name}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          vehicles.map((vehicle) => (
            <div key={vehicle._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-lg font-semibold">{vehicle.vehicleNumber}</div>
              <div className="mt-2 text-sm text-slate-600">Type: {vehicle.type}</div>
              <div className="mt-1 text-sm text-slate-600">Driver: {vehicle.driverName || '—'}</div>
              <div className="mt-1 text-sm text-slate-600">Property: {vehicle.property?.name || '—'}</div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default VehiclesPage;
