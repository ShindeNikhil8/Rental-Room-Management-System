import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  useGetHistoryQuery,
  useUpdateTenantMutation,
  useUpdateRentMutation,
  useUpdateDepositMutation,
  useUpdateElectricityMutation,
  useUpdateDocumentMutation,
  useUpdateVehicleMutation,
  useUpdateExpenseMutation,
  useUpdateMaintenanceMutation,
  useUpdateVisitorMutation,
  useUpdateComplaintMutation
} from '../store/apiSlice';

const HistoryPage = () => {
  const [category, setCategory] = useState('all');
  const { data, isLoading, error, refetch } = useGetHistoryQuery({ type: category });
  const [updateTenant] = useUpdateTenantMutation();
  const [updateRent] = useUpdateRentMutation();
  const [updateDeposit] = useUpdateDepositMutation();
  const [updateElectricity] = useUpdateElectricityMutation();
  const [updateDocument] = useUpdateDocumentMutation();
  const [updateVehicle] = useUpdateVehicleMutation();
  const [updateExpense] = useUpdateExpenseMutation();
  const [updateMaintenance] = useUpdateMaintenanceMutation();
  const [updateVisitor] = useUpdateVisitorMutation();
  const [updateComplaint] = useUpdateComplaintMutation();
  const history = data?.data || data || {};

  const restoreItem = async (mutation, itemId, label) => {
    try {
      await mutation({ id: itemId, body: { archived: false } }).unwrap();
      toast.success(`${label} restored.`);
      refetch();
    } catch (err) {
      toast.error(`Unable to restore ${label.toLowerCase()}.`);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">History & Archive</h1>
            <p className="mt-2 text-slate-600">Review archived records and restore them when needed.</p>
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
          >
            <option value="all">All archived</option>
            <option value="tenants">Tenants</option>
            <option value="rents">Rents</option>
            <option value="deposits">Deposits</option>
            <option value="electricity">Electricity</option>
            <option value="documents">Documents</option>
            <option value="vehicles">Vehicles</option>
            <option value="expenses">Expenses</option>
            <option value="maintenance">Maintenance</option>
            <option value="visitors">Visitors</option>
            <option value="complaints">Complaints</option>
          </select>
        </div>
      </section>

      {isLoading && (
        <section className="rounded-3xl bg-white p-8 shadow-sm text-slate-600">Loading archived records…</section>
      )}
      {error && (
        <section className="rounded-3xl bg-rose-50 p-8 shadow-sm text-rose-700">Unable to load archive data.</section>
      )}

      <section className="grid gap-6 xl:grid-cols-2">
        {(category === 'all' || category === 'tenants') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Tenants</h2>
            {!history.tenants?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived tenants found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.tenants?.map((tenant) => (
                  <div key={tenant._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{tenant.fullName}</div>
                        <div className="text-sm text-slate-600">{tenant.phoneNumber} • {tenant.property?.name || 'No property'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateTenant, tenant._id, 'Tenant')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'rents') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Rents</h2>
            {!history.rents?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived rent records found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.rents?.map((rent) => (
                  <div key={rent._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{rent.rentMonth} • ₹{rent.rentAmount}</div>
                        <div className="text-sm text-slate-600">{rent.tenant?.fullName || 'No tenant'} • {rent.property?.name || 'No property'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateRent, rent._id, 'Rent')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'deposits') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Deposits</h2>
            {!history.deposits?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived deposit records found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.deposits?.map((deposit) => (
                  <div key={deposit._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">₹{deposit.amount} • {deposit.transactionId || 'Deposit'}</div>
                        <div className="text-sm text-slate-600">{deposit.tenant?.fullName || 'No tenant'} • {deposit.property?.name || 'No property'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateDeposit, deposit._id, 'Deposit')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'electricity') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Electricity Bills</h2>
            {!history.electricity?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived electricity records found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.electricity?.map((bill) => (
                  <div key={bill._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{bill.month} • ₹{bill.amount}</div>
                        <div className="text-sm text-slate-600">{bill.property?.name || 'No property'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateElectricity, bill._id, 'Electricity bill')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'documents') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Documents</h2>
            {!history.documents?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived documents found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.documents?.map((doc) => (
                  <div key={doc._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{doc.title || doc.type}</div>
                        <div className="text-sm text-slate-600">{doc.tenant?.fullName || doc.property?.name || doc.room?.roomNumber || 'No related record'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateDocument, doc._id, 'Document')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'vehicles') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Vehicles</h2>
            {!history.vehicles?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived vehicle records found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.vehicles?.map((vehicle) => (
                  <div key={vehicle._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{vehicle.vehicleNumber} • {vehicle.model}</div>
                        <div className="text-sm text-slate-600">{vehicle.driverName || 'No driver'} • {vehicle.property?.name || 'No property'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateVehicle, vehicle._id, 'Vehicle')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'expenses') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Expenses</h2>
            {!history.expenses?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived expense records found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.expenses?.map((expense) => (
                  <div key={expense._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{expense.category || 'Expense'} • ₹{expense.amount}</div>
                        <div className="text-sm text-slate-600">{expense.vendor || 'No vendor'} • {expense.property?.name || 'No property'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateExpense, expense._id, 'Expense')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'maintenance') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Maintenance</h2>
            {!history.maintenance?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived maintenance records found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.maintenance?.map((item) => (
                  <div key={item._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{item.title || 'Maintenance'}</div>
                        <div className="text-sm text-slate-600">{item.property?.name || 'No property'} • {item.tenant?.fullName || 'No tenant'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateMaintenance, item._id, 'Maintenance')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'visitors') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Visitors</h2>
            {!history.visitors?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived visitor records found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.visitors?.map((visitor) => (
                  <div key={visitor._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{visitor.name}</div>
                        <div className="text-sm text-slate-600">{visitor.purpose || 'No purpose'} • {visitor.property?.name || 'No property'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateVisitor, visitor._id, 'Visitor')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {(category === 'all' || category === 'complaints') && (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Archived Complaints</h2>
            {!history.complaints?.length && !isLoading ? (
              <p className="mt-4 text-sm text-slate-500">No archived complaints found.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {history.complaints?.map((complaint) => (
                  <div key={complaint._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-slate-900">{complaint.title || complaint.category}</div>
                        <div className="text-sm text-slate-600">{complaint.property?.name || 'No property'} • {complaint.tenant?.fullName || 'No tenant'}</div>
                      </div>
                      <button
                        onClick={() => restoreItem(updateComplaint, complaint._id, 'Complaint')}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800"
                      >
                        Restore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default HistoryPage;
