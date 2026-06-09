const RentCard = ({ rent }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-slate-500">{rent.rentMonth}</div>
          <div className="mt-1 text-lg font-semibold text-slate-900">₹{rent.rentAmount}</div>
          <div className="mt-1 text-sm text-slate-600">Paid: ₹{rent.paidAmount} • Remaining: ₹{rent.remainingAmount}</div>
        </div>
        <div className="text-sm font-medium uppercase text-slate-700">{rent.status}</div>
      </div>
      <div className="mt-4 text-sm text-slate-600">Tenant: {rent.tenant?.fullName || 'N/A'}</div>
      <div className="mt-2 text-sm text-slate-600">Room: {rent.room?.roomNumber || 'N/A'}</div>
    </div>
  );
};

export default RentCard;
