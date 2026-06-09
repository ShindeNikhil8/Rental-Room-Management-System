import { Link } from 'react-router-dom';

const TenantCard = ({ tenant }) => {
  return (
    <Link
      to={`/tenants/${tenant._id}`}
      className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{tenant.fullName}</h3>
          <p className="mt-1 text-sm text-slate-500">{tenant.phoneNumber}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          {tenant.status}
        </span>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <div>Room: {tenant.room ? tenant.room.roomNumber || tenant.room : 'N/A'}</div>
        <div>Property: {tenant.property?.name || 'N/A'}</div>
        <div>Occupation: {tenant.occupation || 'N/A'}</div>
        <div>Joined: {tenant.joiningDate ? new Date(tenant.joiningDate).toLocaleDateString() : 'N/A'}</div>
      </div>
    </Link>
  );
};

export default TenantCard;
