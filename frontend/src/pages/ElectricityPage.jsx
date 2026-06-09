import { useState } from 'react';
import { useGetElectricitiesQuery, useGetPropertiesQuery } from '../store/apiSlice';

const ElectricityPage = () => {
  const [search, setSearch] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data, isLoading } = useGetElectricitiesQuery({
    page: 1,
    limit: 50,
    search: search || undefined,
    propertyId: propertyId || undefined
  });
  const bills = data?.items || [];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Electricity</h1>
            <p className="mt-2 text-slate-600">Electricity bills and splits.</p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bills"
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
          bills.map((b) => (
            <div key={b._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-lg font-semibold">{b.month} — ₹{b.totalAmount}</div>
              <div className="text-sm text-slate-600">Property: {b.property?.name}</div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default ElectricityPage;
