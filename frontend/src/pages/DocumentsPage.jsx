import { useState } from 'react';
import { useGetDocumentsQuery, useGetPropertiesQuery } from '../store/apiSlice';

const DocumentsPage = () => {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data, isLoading } = useGetDocumentsQuery({
    page: 1,
    limit: 50,
    search: search || undefined,
    type: type || undefined,
    propertyId: propertyId || undefined
  });
  const documents = data?.items || [];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="grid gap-3 sm:grid-cols-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Documents</h1>
            <p className="mt-2 text-slate-600">Manage tenant and property documents.</p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
          />
          <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            <option value="">All types</option>
            <option value="lease">Lease</option>
            <option value="agreement">Agreement</option>
            <option value="id-proof">ID Proof</option>
            <option value="other">Other</option>
          </select>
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
          documents.map((doc) => (
            <div key={doc._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-lg font-semibold">{doc.title}</div>
              <div className="mt-2 text-sm text-slate-600">Type: {doc.type}</div>
              <div className="mt-1 text-sm text-slate-600">Property: {doc.property?.name || '—'}</div>
              <div className="mt-1 text-sm text-slate-600">Tenant: {doc.tenant?.fullName || '—'}</div>
              <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-slate-700 underline">View</a>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default DocumentsPage;
