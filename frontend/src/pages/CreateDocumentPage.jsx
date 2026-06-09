import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useGetPropertiesQuery, useGetTenantsQuery, useGetPropertyRoomsQuery, useCreateDocumentMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const CreateDocumentPage = () => {
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data: tenantsData } = useGetTenantsQuery({ page: 1, limit: 200 });
  const [selectedProperty, setSelectedProperty] = useState('');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    selectedProperty ? { propertyId: selectedProperty, params: { page: 1, limit: 200 } } : skipToken
  );
  const properties = propertiesData?.items || [];
  const tenants = tenantsData?.items || [];
  const rooms = roomsData?.items || [];
  const [createDocument] = useCreateDocumentMutation();

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = {
      title: form.title.value,
      type: form.type.value,
      tenant: form.tenant.value || undefined,
      property: form.property.value || undefined,
      room: form.room.value || undefined,
      fileUrl: form.fileUrl.value,
      notes: form.notes.value
    };

    try {
      await createDocument(body).unwrap();
      toast.success('Document created');
      form.reset();
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to create document');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Upload Document</h1>
        <p className="mt-2 text-slate-600">Attach a tenant or property document using a file URL.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Title</label>
              <input name="title" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Type</label>
              <select name="type" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="agreement">Agreement</option>
                <option value="id_proof">ID Proof</option>
                <option value="bill">Bill</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Property</label>
              <select name="property" onChange={(e) => setSelectedProperty(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select property</option>
                {properties.map((p) => (
                  <option key={p._id} value={p._id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Tenant</label>
              <select name="tenant" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select tenant</option>
                {tenants.map((t) => (
                  <option key={t._id} value={t._id}>{t.fullName}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Room</label>
            <select name="room" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
              <option value="">Select room</option>
              {rooms.map((r) => (
                <option key={r._id} value={r._id}>{r.roomNumber}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">File URL</label>
            <input name="fileUrl" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" placeholder="https://..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Notes</label>
            <textarea name="notes" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
          </div>

          <div>
            <button className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Save Document</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CreateDocumentPage;
