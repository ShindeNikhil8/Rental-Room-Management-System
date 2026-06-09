import { useGetPropertiesQuery, useGetTenantsQuery, useCreateVehicleMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const CreateVehiclePage = () => {
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data: tenantsData } = useGetTenantsQuery({ page: 1, limit: 200 });
  const properties = propertiesData?.items || [];
  const tenants = tenantsData?.items || [];
  const [createVehicle] = useCreateVehicleMutation();

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = {
      vehicleNumber: form.vehicleNumber.value,
      type: form.type.value,
      driverName: form.driverName.value,
      model: form.model.value,
      property: form.property.value || undefined,
      tenant: form.tenant.value || undefined,
      notes: form.notes.value
    };

    try {
      await createVehicle(body).unwrap();
      toast.success('Vehicle added');
      form.reset();
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to add vehicle');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Register Vehicle</h1>
        <p className="mt-2 text-slate-600">Track tenant vehicles and parking details.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Vehicle Number</label>
              <input name="vehicleNumber" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Type</label>
              <select name="type" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
                <option value="two_wheeler">Two Wheeler</option>
                <option value="four_wheeler">Four Wheeler</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Driver Name</label>
              <input name="driverName" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Model</label>
              <input name="model" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Property</label>
              <select name="property" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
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
            <label className="block text-sm font-medium text-slate-700">Notes</label>
            <textarea name="notes" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
          </div>

          <div>
            <button className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Save Vehicle</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CreateVehiclePage;
