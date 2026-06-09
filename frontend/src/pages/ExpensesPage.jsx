import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetExpensesQuery, useGetPropertiesQuery } from '../store/apiSlice';

const ExpensesPage = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [propertyId, setPropertyId] = useState('');
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const { data, isLoading } = useGetExpensesQuery({
    page: 1,
    limit: 50,
    search: search || undefined,
    category: category !== 'all' ? category : undefined,
    status: status !== 'all' ? status : undefined,
    propertyId: propertyId || undefined
  });
  const expenses = data?.data?.items || [];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Expenses</h1>
            <p className="mt-2 text-slate-600">Track property expenses and supplier payments.</p>
          </div>
          <Link to="/expenses/create" className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-800">
            Add Expense
          </Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search expenses"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            <option value="all">All categories</option>
            <option value="utility">Utility</option>
            <option value="repair">Repair</option>
            <option value="supplies">Supplies</option>
            <option value="other">Other</option>
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            <option value="all">All status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
          </select>
          <select value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
            <option value="">All properties</option>
            {propertiesData?.data?.items?.map((property) => (
              <option key={property._id} value={property._id}>{property.name}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div className="col-span-full rounded-3xl bg-white p-8 text-slate-600 shadow-sm">Loading expenses…</div>
        ) : expenses.length === 0 ? (
          <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600 shadow-sm">No expenses found.</div>
        ) : (
          expenses.map((expense) => (
            <div key={expense._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">₹{expense.amount}</h3>
                  <p className="text-sm text-slate-600">{expense.category}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wide text-slate-600">{expense.status}</span>
              </div>
              <div className="mt-4 text-sm text-slate-600">Property: {expense.property?.name || 'N/A'}</div>
              <div className="text-sm text-slate-600">Room: {expense.room?.roomNumber || 'N/A'}</div>
              <div className="mt-3 text-sm text-slate-600">Vendor: {expense.vendor || '—'}</div>
              <div className="mt-2 text-sm text-slate-600">{expense.notes || 'No notes provided.'}</div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default ExpensesPage;
