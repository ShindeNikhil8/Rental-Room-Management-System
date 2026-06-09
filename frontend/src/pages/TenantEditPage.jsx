import TenantForm from '../components/TenantForm';
import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { useGetTenantQuery, useGetPropertiesQuery, useGetPropertyRoomsQuery, useUpdateTenantMutation } from '../store/apiSlice';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

const TenantEditPage = () => {
  const { tenantId } = useParams();
  const { data } = useGetTenantQuery(tenantId);
  const tenant = data?.item || {};
  const { data: propsData } = useGetPropertiesQuery({ page: 1, limit: 100 });
  const properties = propsData?.items || [];
  const [updateTenant] = useUpdateTenantMutation();
  const [selectedProperty, setSelectedProperty] = useState(tenant.property?._id || tenant.property || '');
  const { data: roomsData } = useGetPropertyRoomsQuery(
    selectedProperty ? { propertyId: selectedProperty, params: { page: 1, limit: 200 } } : skipToken
  );
  const rooms = roomsData?.items || [];

  const onSubmit = async (values) => {
    try {
      await updateTenant({ id: tenantId, body: values }).unwrap();
      toast.success('Tenant updated');
    } catch (err) {
      toast.error(err.data?.message || err.message || 'Failed to update tenant');
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Edit Tenant</h1>
        <p className="mt-2 text-slate-600">Update tenant details and credentials.</p>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-md">
        <TenantForm defaultValues={tenant} properties={properties} rooms={rooms} onSubmit={onSubmit} onPropertyChange={(val) => setSelectedProperty(val)} />
      </section>
    </div>
  );
};

export default TenantEditPage;
