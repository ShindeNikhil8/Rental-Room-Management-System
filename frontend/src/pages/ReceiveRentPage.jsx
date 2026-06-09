import { useGetTenantsQuery, useGetPropertiesQuery, useGetPropertyRoomsQuery, useCreateRentMutation } from '../store/apiSlice';
import RentForm from '../components/RentForm';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ReceiveRentPage = () => {
  const { data: tenantsData } = useGetTenantsQuery({ page: 1, limit: 100 });
  const { data: propertiesData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const [createRent, { isLoading }] = useCreateRentMutation();

  const tenants = tenantsData?.items || [];
  const properties = propertiesData?.items || [];
  const [selectedProperty, setSelectedProperty] = useState('');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    selectedProperty ? { propertyId: selectedProperty, params: { page: 1, limit: 200 } } : skipToken
  );
  const rooms = roomsData?.items || [];

  const onSubmit = async (values) => {
    try {
      await createRent(values).unwrap();
      toast.success('Rent recorded');
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to record rent');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Receive Rent</h1>
        <p className="mt-2 text-slate-600">Record rent payments for tenants.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <RentForm
          tenants={tenants}
          properties={properties}
          rooms={rooms}
          onSubmit={onSubmit}
          onPropertyChange={(val) => setSelectedProperty(val)}
        />
      </section>
    </div>
  );
};

export default ReceiveRentPage;
