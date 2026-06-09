const RoomCard = ({ room }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">Room {room.roomNumber}</h4>
          <p className="mt-1 text-sm text-slate-500">Type: {room.roomType === 'family' ? 'Family' : 'Bachelor'}</p>
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          {room.status.replace('_', ' ')}
        </div>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <div>Floor: {room.floor || 'N/A'}</div>
        <div>Capacity: {room.currentOccupancy}/{room.maximumCapacity}</div>
        <div>Rent: ₹{room.currentRent || room.defaultRent || 0}</div>
        <div>Negotiated: ₹{room.negotiatedRent || '—'}</div>
      </div>
    </div>
  );
};

export default RoomCard;
