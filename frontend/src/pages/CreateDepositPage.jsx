import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useGetPropertiesQuery, useGetTenantsQuery, useGetPropertyRoomsQuery, useCreateDepositMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const CreateDepositPage = () => {
  const { data: propsData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data: tenantData } = useGetTenantsQuery({ page: 1, limit: 200 });
  const properties = propsData?.items || [];
  const tenants = tenantData?.items || [];
  const [createDeposit] = useCreateDepositMutation();
  const [selectedProperty, setSelectedProperty] = useState('');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    selectedProperty ? { propertyId: selectedProperty, params: { page: 1, limit: 200 } } : skipToken
  );
  const rooms = roomsData?.items || [];

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = {
      tenant: form.tenant.value,
      property: form.property.value,
      room: form.room.value,
      amount: Number(form.amount.value),
      remarks: form.remarks.value
    };
    try {
      await createDeposit(body).unwrap();
      toast.success('Deposit recorded');
      form.reset();
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to record deposit');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Record Deposit</h1>
        <p className="mt-2 text-slate-600">Record tenant security deposit.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Tenant</label>
              <select name="tenant" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select tenant</option>
                {tenants.map((t) => (
                  <option key={t._id} value={t._id}>{t.fullName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Property</label>
              <select name="property" onChange={(e) => setSelectedProperty(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select property</option>
                {properties.map((p) => (
                  <option key={p._id} value={p._id}>{p.name}</option>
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
            <label className="block text-sm font-medium text-slate-700">Amount</label>
            <input name="amount" type="number" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Remarks</label>
            <textarea name="remarks" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
          </div>

          <div>
            <button className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Record</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CreateDepositPage;
