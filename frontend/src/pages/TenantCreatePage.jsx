import TenantForm from '../components/TenantForm';
import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useGetPropertiesQuery, useGetPropertyRoomsQuery, useCreateTenantMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';

const TenantCreatePage = () => {
  const { data: propsData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const properties = propsData?.items || [];
  const [createTenant, { isLoading }] = useCreateTenantMutation();
  const [selectedProperty, setSelectedProperty] = useState('');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    selectedProperty ? { propertyId: selectedProperty, params: { page: 1, limit: 200 } } : skipToken
  );
  const rooms = roomsData?.items || [];

  const onSubmit = async (values) => {
    try {
      await createTenant(values).unwrap();
      toast.success('Tenant created');
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to create tenant');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Add Tenant</h1>
        <p className="mt-2 text-slate-600">Create a tenant and assign to a room.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <TenantForm properties={properties} rooms={rooms} onSubmit={onSubmit} onPropertyChange={(val) => setSelectedProperty(val)} />
      </section>
    </div>
  );
};

export default TenantCreatePage;
