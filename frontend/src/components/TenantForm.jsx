import { useForm } from 'react-hook-form';

const TenantForm = ({ defaultValues = {}, onSubmit, properties = [], rooms = [], onPropertyChange }) => {
  const formattedDefaults = { ...defaultValues };
  if (formattedDefaults.moveInDate) {
    try {
      formattedDefaults.moveInDate = new Date(formattedDefaults.moveInDate).toISOString().slice(0, 10);
    } catch (e) {}
  }
  if (formattedDefaults.moveOutDate) {
    try {
      formattedDefaults.moveOutDate = new Date(formattedDefaults.moveOutDate).toISOString().slice(0, 10);
    } catch (e) {}
  }

  const { register, handleSubmit } = useForm({ defaultValues: formattedDefaults });
  const propertyRegister = register('property');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Full Name</label>
          <input {...register('fullName')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Phone Number</label>
          <input {...register('phoneNumber')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Property</label>
          <select {...propertyRegister} onChange={(e) => { propertyRegister.onChange(e); if (onPropertyChange) onPropertyChange(e.target.value); }} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
            <option value="">Select property</option>
            {properties.map((p) => (
              <option key={p._id} value={p._id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Room</label>
          <select {...register('room')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
            <option value="">Select room</option>
            {rooms.map((r) => (
              <option key={r._id} value={r._id}>{r.roomNumber}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Move-in Date</label>
          <input type="date" {...register('moveInDate')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Move-out Date (optional)</label>
          <input type="date" {...register('moveOutDate')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Password (set for tenant)</label>
        <input type="password" {...register('password')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
      </div>

      <div>
        <button type="submit" className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Save Tenant</button>
      </div>
    </form>
  );
};

export default TenantForm;
