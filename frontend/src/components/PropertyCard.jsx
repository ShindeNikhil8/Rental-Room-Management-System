import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  return (
    <Link to={`/properties/${property._id}`} className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{property.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{property.alias || 'No alias provided'}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          {property.status}
        </span>
      </div>
      <div className="mt-4 text-sm text-slate-600">
        <p>{property.address?.city ? `${property.address.city}, ${property.address.state}` : 'Address not available'}</p>
        <p className="mt-2">Rooms: {property.totalRooms}</p>
      </div>
    </Link>
  );
};

export default PropertyCard;
