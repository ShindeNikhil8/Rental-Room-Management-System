import { useGetPropertiesQuery, useCreateElectricityMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const CreateElectricityPage = () => {
  const { data: propsData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const properties = propsData?.items || [];
  const [createElectricity] = useCreateElectricityMutation();

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = {
      property: form.property.value,
      month: form.month.value,
      totalAmount: Number(form.totalAmount.value),
      details: form.details.value
    };
    try {
      await createElectricity(body).unwrap();
      toast.success('Electricity bill created');
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Create Electricity Bill</h1>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Property</label>
            <select name="property" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
              <option value="">Select property</option>
              {properties.map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Month</label>
              <input name="month" type="month" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Total Amount</label>
              <input name="totalAmount" type="number" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Details</label>
            <textarea name="details" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
          </div>

          <div>
            <button className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Create</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CreateElectricityPage;
