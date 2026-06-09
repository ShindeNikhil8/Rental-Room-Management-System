import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useGetPropertiesQuery, useGetPropertyRoomsQuery, useGetTenantsQuery, useCreateMaintenanceMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const CreateMaintenancePage = () => {
  const { data: propsData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data: tenantData } = useGetTenantsQuery({ page: 1, limit: 200 });
  const [propertyId, setPropertyId] = useState('');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    propertyId ? { propertyId, params: { page: 1, limit: 200 } } : skipToken
  );
  const properties = propsData?.data?.items || [];
  const tenants = tenantData?.data?.items || [];
  const rooms = roomsData?.items || [];
  const [createMaintenance] = useCreateMaintenanceMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      property: form.property.value,
      room: form.room.value,
      tenant: form.tenant.value,
      issueType: form.issueType.value,
      description: form.description.value,
      reportedDate: form.reportedDate.value,
      assignedTo: form.assignedTo.value,
      status: form.status.value
    };

    try {
      await createMaintenance(payload).unwrap();
      toast.success('Maintenance request created');
      form.reset();
      setPropertyId('');
    } catch (error) {
      toast.error(error.data?.message || error.message || 'Failed to create request');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">New Maintenance Request</h1>
        <p className="mt-2 text-slate-600">Record a repair or service request for a property.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4">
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
              <label className="block text-sm font-medium text-slate-700">Tenant</label>
              <select name="tenant" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="">Select tenant</option>
                {tenants.map((tenant) => (
                  <option key={tenant._id} value={tenant._id}>{tenant.fullName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Issue Type</label>
              <input name="issueType" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" placeholder="e.g. plumbing, electrical" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Reported Date</label>
              <input name="reportedDate" type="date" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Assigned To</label>
              <input name="assignedTo" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" placeholder="Technician or vendor" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Description</label>
            <textarea name="description" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" rows="4" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Status</label>
            <select name="status" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <button type="submit" className="rounded-2xl bg-slate-900 px-5 py-3 text-white">Create Request</button>
        </form>
      </section>
    </div>
  );
};

export default CreateMaintenancePage;
