import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  tenant: z.string().min(1),
  property: z.string().min(1),
  room: z.string().min(1),
  rentMonth: z.string().min(1),
  rentAmount: z.number().min(0),
  paidAmount: z.number().min(0).optional(),
  paymentMethod: z.string().optional(),
  transactionId: z.string().optional(),
  remarks: z.string().optional()
});

const RentForm = ({ defaultValues = {}, onSubmit, tenants = [], properties = [], rooms = [], onPropertyChange }) => {
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues });
  const propertyRegister = register('property');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Tenant</label>
          <select {...register('tenant')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
            <option value="">Select tenant</option>
            {tenants.map((t) => (
              <option key={t._id} value={t._id}>
                {t.fullName} — {t.phoneNumber}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Property</label>
          <select {...propertyRegister} onChange={(e) => { propertyRegister.onChange(e); if (onPropertyChange) onPropertyChange(e.target.value); }} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
            <option value="">Select property</option>
            {properties.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
          
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Room</label>
          <select {...register('room')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
            <option value="">Select room</option>
            {rooms.map((r) => (
              <option key={r._id} value={r._id}>
                {r.roomNumber}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Rent Month</label>
          <input type="month" {...register('rentMonth')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Rent Amount</label>
          <input type="number" step="0.01" {...register('rentAmount', { valueAsNumber: true })} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Paid Amount</label>
          <input type="number" step="0.01" {...register('paidAmount', { valueAsNumber: true })} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Payment Method</label>
          <select {...register('paymentMethod')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2">
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Transaction ID</label>
          <input {...register('transactionId')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Remarks</label>
        <textarea {...register('remarks')} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2" rows={3} />
      </div>

      <div>
        <button type="submit" className="rounded-2xl bg-slate-900 px-4 py-2 text-white">Record Payment</button>
      </div>
    </form>
  );
};

export default RentForm;
