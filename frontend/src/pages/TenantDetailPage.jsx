import { useParams } from 'react-router-dom';
import { useGetTenantQuery } from '../store/apiSlice';

const TenantDetailPage = () => {
  const { tenantId } = useParams();
  const { data, error, isLoading } = useGetTenantQuery(tenantId);

  if (isLoading) {
    return <div className="rounded-3xl bg-white p-8 shadow-md">Loading tenant details…</div>;
  }

  if (error || !data?.data) {
    return <div className="rounded-3xl bg-rose-50 p-8 text-rose-700 shadow-sm">Unable to load tenant details.</div>;
  }

  const tenant = data.data;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">{tenant.fullName}</h1>
            <p className="mt-2 text-slate-600">Tenant profile and rental details for owner review.</p>
          </div>
          <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-slate-700">
            {tenant.status}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Phone</div>
            <div className="mt-2">{tenant.phoneNumber}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Email</div>
            <div className="mt-2">{tenant.email || 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Room</div>
            <div className="mt-2">{tenant.room?.roomNumber || 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Property</div>
            <div className="mt-2">{tenant.property?.name || 'N/A'}</div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h2 className="text-2xl font-semibold text-slate-900">Profile details</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Occupation</div>
            <div className="mt-2">{tenant.occupation || 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Company</div>
            <div className="mt-2">{tenant.company || 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Joined</div>
            <div className="mt-2">{tenant.joiningDate ? new Date(tenant.joiningDate).toLocaleDateString() : 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Expected departure</div>
            <div className="mt-2">{tenant.expectedLeavingDate ? new Date(tenant.expectedLeavingDate).toLocaleDateString() : 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Emergency contact</div>
            <div className="mt-2">{tenant.emergencyContactName || 'N/A'} — {tenant.emergencyContact || 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Current address</div>
            <div className="mt-2">{tenant.currentAddress || 'N/A'}</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TenantDetailPage;
