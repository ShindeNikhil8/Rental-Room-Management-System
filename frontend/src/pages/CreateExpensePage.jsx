import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useGetPropertiesQuery, useGetPropertyRoomsQuery, useGetTenantsQuery, useCreateExpenseMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const CreateExpensePage = () => {
  const { data: propsData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data: tenantData } = useGetTenantsQuery({ page: 1, limit: 200 });
  const [selectedProperty, setSelectedProperty] = useState('');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    selectedProperty ? { propertyId: selectedProperty, params: { page: 1, limit: 200 } } : skipToken
  );
  const properties = propsData?.data?.items || [];
  const tenants = tenantData?.data?.items || [];
  const rooms = roomsData?.items || [];
  const [createExpense] = useCreateExpenseMutation();

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      property: form.property.value,
      room: form.room.value,
      tenant: form.tenant.value,
      category: form.category.value,
      amount: Number(form.amount.value),
      paidDate: form.paidDate.value,
      vendor: form.vendor.value,
      status: form.status.value,
      notes: form.notes.value
    };
    try {
      await createExpense(payload).unwrap();
      toast.success('Expense recorded');
      form.reset();
      setSelectedProperty('');
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to save expense');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Add Expense</h1>
        <p className="mt-2 text-slate-600">Log property expenses for accounting and reporting.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Property</label>
              <select name="property" onChange={(e) => setSelectedProperty(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select property</option>
                {properties.map((property) => (
                  <option key={property._id} value={property._id}>{property.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Room</label>
              <select name="room" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select room</option>
                {rooms.map((room) => (
                  <option key={room._id} value={room._id}>{room.roomNumber}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Tenant</label>
              <select name="tenant" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select tenant</option>
                {tenants.map((tenant) => (
                  <option key={tenant._id} value={tenant._id}>{tenant.fullName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Category</label>
              <select name="category" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="other">Other</option>
                <option value="utility">Utility</option>
                <option value="repair">Repair</option>
                <option value="supplies">Supplies</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Amount</label>
              <input name="amount" type="number" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Paid Date</label>
              <input name="paidDate" type="date" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Vendor</label>
              <input name="vendor" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Status</label>
              <select name="status" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Notes</label>
            <textarea name="notes" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" rows="4" />
          </div>

          <button type="submit" className="rounded-2xl bg-slate-900 px-5 py-3 text-white">Save Expense</button>
        </form>
      </section>
    </div>
  );
};

export default CreateExpensePage;
