import { useParams } from 'react-router-dom';
import { useGetRentQuery, useUpdateRentMutation } from '../store/apiSlice';
import { useState } from 'react';
import toast from 'react-hot-toast';

const RentDetailPage = () => {
  const { rentId } = useParams();
  const { data, isLoading } = useGetRentQuery(rentId);
  const rent = data?.item;
  const [updateRent] = useUpdateRentMutation();
  const [paidAmount, setPaidAmount] = useState(rent?.paidAmount || 0);

  if (isLoading) return <div>Loading...</div>;
  if (!rent) return <div>Rent not found</div>;

  const onUpdate = async () => {
    try {
      await updateRent({ id: rentId, body: { paidAmount } }).unwrap();
      toast.success('Rent updated');
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to update rent');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Rent Details</h1>
        <p className="mt-2 text-slate-600">View and update rent payment.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="text-sm text-slate-500">Month</div>
            <div className="mt-1 text-lg font-semibold">{rent.rentMonth}</div>
            <div className="mt-2 text-sm">Tenant: {rent.tenant?.fullName}</div>
            <div className="mt-1 text-sm">Room: {rent.room?.roomNumber}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500">Amount</div>
            <div className="mt-1 text-lg font-semibold">₹{rent.rentAmount}</div>
            <div className="mt-2 text-sm">Paid: ₹{rent.paidAmount}</div>
            <div className="mt-2 text-sm">Remaining: ₹{rent.remainingAmount}</div>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-slate-700">Update Paid Amount</label>
          <input type="number" value={paidAmount} onChange={(e) => setPaidAmount(Number(e.target.value))} className="mt-2 w-48 rounded-2xl border border-slate-200 px-4 py-2" />
          <button onClick={onUpdate} className="ml-4 rounded-2xl bg-slate-900 px-4 py-2 text-white">Save</button>
        </div>
      </section>
    </div>
  );
};

export default RentDetailPage;
