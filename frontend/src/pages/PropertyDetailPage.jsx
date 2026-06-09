import { useParams } from 'react-router-dom';
import { useGetPropertyQuery, useGetPropertyRoomsQuery } from '../store/apiSlice';
import RoomCard from '../components/RoomCard';

const PropertyDetailPage = () => {
  const { propertyId } = useParams();
  const { data: propertyData, isLoading: propertyLoading, error: propertyError } = useGetPropertyQuery(propertyId);
  const { data: roomData, isLoading: roomsLoading, error: roomsError } = useGetPropertyRoomsQuery({ propertyId, params: { page: 1, limit: 12 } });

  if (propertyLoading) {
    return <div className="rounded-3xl bg-white p-8 shadow-md">Loading property details…</div>;
  }

  if (propertyError || !propertyData?.data) {
    return <div className="rounded-3xl bg-rose-50 p-8 text-rose-700 shadow-sm">Unable to load property details.</div>;
  }

  const property = propertyData.data;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">{property.name}</h1>
            <p className="mt-2 text-slate-600">{property.alias || 'No alias available'}</p>
          </div>
          <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-slate-700">
            {property.status}
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Rooms</div>
            <div className="mt-2 text-2xl">{property.totalRooms}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">City</div>
            <div className="mt-2">{property.address?.city || 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">State</div>
            <div className="mt-2">{property.address?.state || 'N/A'}</div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Postal Code</div>
            <div className="mt-2">{property.address?.postalCode || 'N/A'}</div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900">Rooms</h2>
          <span className="text-sm text-slate-500">{roomData?.items?.length || 0} rooms found</span>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {roomsLoading && <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600">Loading rooms…</div>}
          {roomsError && <div className="col-span-full rounded-3xl bg-rose-50 p-8 text-rose-700">Unable to load rooms.</div>}
          {roomData?.items?.length === 0 && !roomsLoading && (
            <div className="col-span-full rounded-3xl bg-slate-50 p-8 text-slate-600">No rooms registered yet.</div>
          )}
          {roomData?.items?.map((room) => (
            <RoomCard key={room._id} room={room} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default PropertyDetailPage;
