import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useGetPropertiesQuery, useGetPropertyRoomsQuery, useCreateVisitorMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const CreateVisitorPage = () => {
  const { data: propsData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const [propertyId, setPropertyId] = useState('');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    propertyId ? { propertyId, params: { page: 1, limit: 200 } } : skipToken
  );
  const properties = propsData?.data?.items || [];
  const rooms = roomsData?.items || [];
  const [createVisitor] = useCreateVisitorMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      name: form.name.value,
      contact: form.contact.value,
      property: form.property.value,
      room: form.room.value,
      purpose: form.purpose.value,
      checkIn: form.checkIn.value,
      checkOut: form.checkOut.value,
      status: form.status.value,
      notes: form.notes.value
    };

    try {
      await createVisitor(payload).unwrap();
      toast.success('Visitor registered');
      form.reset();
      setPropertyId('');
    } catch (error) {
      toast.error(error.data?.message || error.message || 'Failed to register visitor');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Register Visitor</h1>
        <p className="mt-2 text-slate-600">Create a visitor entry for property access control.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Visitor Name</label>
              <input name="name" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Contact</label>
              <input name="contact" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Property</label>
              <select name="property" onChange={(e) => setPropertyId(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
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
              <label className="block text-sm font-medium text-slate-700">Purpose</label>
              <input name="purpose" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" placeholder="e.g. delivery, guest" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Status</label>
              <select name="status" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="entered">Entered</option>
                <option value="left">Left</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Check-in</label>
              <input name="checkIn" type="datetime-local" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Check-out</label>
              <input name="checkOut" type="datetime-local" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Notes</label>
            <textarea name="notes" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" rows="4" />
          </div>

          <button type="submit" className="rounded-2xl bg-slate-900 px-5 py-3 text-white">Save Visitor</button>
        </form>
      </section>
    </div>
  );
};

export default CreateVisitorPage;
