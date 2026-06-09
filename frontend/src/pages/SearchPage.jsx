import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSearchAllQuery } from '../store/apiSlice';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const { data, isLoading, error } = useSearchAllQuery({ q: query, type: category });
  const results = data?.data || data || {};

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Global Search</h1>
            <p className="mt-2 text-slate-600">Search across properties, tenants, rents, deposits, electricity, documents, vehicles, expenses, maintenance, visitors, and complaints.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter search term"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm"
            >
              <option value="all">All categories</option>
              <option value="properties">Properties</option>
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
        </div>
      </section>

      {isLoading && (
        <section className="rounded-3xl bg-white p-8 shadow-sm text-slate-600">Searching…</section>
      )}
      {error && (
        <section className="rounded-3xl bg-rose-50 p-8 shadow-sm text-rose-700">Unable to perform search. Please try again.</section>
      )}

      <section className="grid gap-6 xl:grid-cols-2">
        {category === 'all' || category === 'properties' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Properties</h2>
            {results.properties?.length ? (
              <div className="mt-4 space-y-3">
                {results.properties.map((property) => (
                  <Link key={property._id} to={`/properties/${property._id}`} className="block rounded-2xl border border-slate-200 p-4 hover:bg-slate-50">
                    <div className="font-semibold text-slate-900">{property.name}</div>
                    <div className="text-sm text-slate-600">{property.address?.city || ''}, {property.address?.state || ''}</div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching properties found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'tenants' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Tenants</h2>
            {results.tenants?.length ? (
              <div className="mt-4 space-y-3">
                {results.tenants.map((tenant) => (
                  <Link key={tenant._id} to={`/tenants/${tenant._id}`} className="block rounded-2xl border border-slate-200 p-4 hover:bg-slate-50">
                    <div className="font-semibold text-slate-900">{tenant.fullName}</div>
                    <div className="text-sm text-slate-600">{tenant.phoneNumber} • {tenant.property?.name || 'No property'}</div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching tenants found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'rents' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Rents</h2>
            {results.rents?.length ? (
              <div className="mt-4 space-y-3">
                {results.rents.map((rent) => (
                  <Link key={rent._id} to={`/rents/${rent._id}`} className="block rounded-2xl border border-slate-200 p-4 hover:bg-slate-50">
                    <div className="font-semibold text-slate-900">{rent.rentMonth} • ₹{rent.rentAmount}</div>
                    <div className="text-sm text-slate-600">{rent.tenant?.fullName || 'Unknown tenant'} • {rent.property?.name || 'Unknown property'}</div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching rent records found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'deposits' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Deposits</h2>
            {results.deposits?.length ? (
              <div className="mt-4 space-y-3">
                {results.deposits.map((deposit) => (
                  <div key={deposit._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">₹{deposit.amount}</div>
                    <div className="text-sm text-slate-600">{deposit.tenant?.fullName || 'No tenant'} • {deposit.property?.name || 'No property'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching deposits found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'electricity' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Electricity</h2>
            {results.electricity?.length ? (
              <div className="mt-4 space-y-3">
                {results.electricity.map((bill) => (
                  <div key={bill._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">{bill.month} • ₹{bill.totalAmount}</div>
                    <div className="text-sm text-slate-600">{bill.property?.name || 'No property'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching electricity records found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'documents' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Documents</h2>
            {results.documents?.length ? (
              <div className="mt-4 space-y-3">
                {results.documents.map((doc) => (
                  <div key={doc._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">{doc.title}</div>
                    <div className="text-sm text-slate-600">{doc.type} • {doc.property?.name || doc.tenant?.fullName || 'No owner'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching documents found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'vehicles' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Vehicles</h2>
            {results.vehicles?.length ? (
              <div className="mt-4 space-y-3">
                {results.vehicles.map((vehicle) => (
                  <div key={vehicle._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">{vehicle.vehicleNumber}</div>
                    <div className="text-sm text-slate-600">{vehicle.driverName || 'No driver'} • {vehicle.property?.name || 'No property'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching vehicles found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'expenses' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Expenses</h2>
            {results.expenses?.length ? (
              <div className="mt-4 space-y-3">
                {results.expenses.map((expense) => (
                  <div key={expense._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">₹{expense.amount} • {expense.category}</div>
                    <div className="text-sm text-slate-600">{expense.vendor || 'No vendor'} • {expense.property?.name || 'No property'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching expenses found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'maintenance' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Maintenance</h2>
            {results.maintenance?.length ? (
              <div className="mt-4 space-y-3">
                {results.maintenance.map((item) => (
                  <div key={item._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">{item.title} • {item.status}</div>
                    <div className="text-sm text-slate-600">{item.property?.name || 'No property'} • {item.assignedTo || 'Unassigned'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching maintenance records found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'visitors' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Visitors</h2>
            {results.visitors?.length ? (
              <div className="mt-4 space-y-3">
                {results.visitors.map((visitor) => (
                  <div key={visitor._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">{visitor.name}</div>
                    <div className="text-sm text-slate-600">{visitor.purpose || 'No purpose'} • {visitor.property?.name || 'No property'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching visitors found.</p>
            )}
          </div>
        ) : null}

        {category === 'all' || category === 'complaints' ? (
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Complaints</h2>
            {results.complaints?.length ? (
              <div className="mt-4 space-y-3">
                {results.complaints.map((complaint) => (
                  <div key={complaint._id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">{complaint.title} • {complaint.status}</div>
                    <div className="text-sm text-slate-600">{complaint.property?.name || 'No property'} • {complaint.tenant?.fullName || 'No tenant'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">No matching complaints found.</p>
            )}
          </div>
        ) : null}
      </section>
    </div>
  );
};

export default SearchPage;
