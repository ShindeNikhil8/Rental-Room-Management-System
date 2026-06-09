import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    credentials: 'include',
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    }
  }),
  endpoints: (builder) => ({
    getProperties: builder.query({
      query: (params) => ({ url: '/properties', params })
    }),
    getProperty: builder.query({
      query: (id) => `/properties/${id}`
    }),
    getPropertyRooms: builder.query({
      query: ({ propertyId, params }) => ({ url: `/properties/${propertyId}/rooms`, params })
    }),
    getTenants: builder.query({
      query: (params) => ({ url: '/tenants', params })
    }),
    getTenant: builder.query({
      query: (id) => `/tenants/${id}`
    })
    ,
    createTenant: builder.mutation({
      query: (body) => ({ url: '/tenants', method: 'POST', body })
    }),
    updateTenant: builder.mutation({
      query: ({ id, body }) => ({ url: `/tenants/${id}`, method: 'PUT', body })
    })
    ,
    getDashboardSummary: builder.query({
      query: () => '/dashboard/summary'
    })
    ,
    getRents: builder.query({
      query: (params) => ({ url: '/rents', params })
    }),
    getRent: builder.query({
      query: (id) => `/rents/${id}`
    }),
    createRent: builder.mutation({
      query: (body) => ({ url: '/rents', method: 'POST', body })
    }),
    updateRent: builder.mutation({
      query: ({ id, body }) => ({ url: `/rents/${id}`, method: 'PUT', body })
    })
    ,
    getDeposits: builder.query({
      query: (params) => ({ url: '/deposits', params })
    }),
    createDeposit: builder.mutation({
      query: (body) => ({ url: '/deposits', method: 'POST', body })
    }),
    updateDeposit: builder.mutation({
      query: ({ id, body }) => ({ url: `/deposits/${id}`, method: 'PUT', body })
    }),
    getElectricities: builder.query({
      query: (params) => ({ url: '/electricity', params })
    }),
    createElectricity: builder.mutation({
      query: (body) => ({ url: '/electricity', method: 'POST', body })
    }),
    updateElectricity: builder.mutation({
      query: ({ id, body }) => ({ url: `/electricity/${id}`, method: 'PUT', body })
    }),
    getDocuments: builder.query({
      query: (params) => ({ url: '/documents', params })
    }),
    createDocument: builder.mutation({
      query: (body) => ({ url: '/documents', method: 'POST', body })
    }),
    updateDocument: builder.mutation({
      query: ({ id, body }) => ({ url: `/documents/${id}`, method: 'PUT', body })
    }),
    getVehicles: builder.query({
      query: (params) => ({ url: '/vehicles', params })
    }),
    createVehicle: builder.mutation({
      query: (body) => ({ url: '/vehicles', method: 'POST', body })
    }),
    updateVehicle: builder.mutation({
      query: ({ id, body }) => ({ url: `/vehicles/${id}`, method: 'PUT', body })
    }),
    getExpenses: builder.query({
      query: (params) => ({ url: '/expenses', params })
    }),
    createExpense: builder.mutation({
      query: (body) => ({ url: '/expenses', method: 'POST', body })
    }),
    updateExpense: builder.mutation({
      query: ({ id, body }) => ({ url: `/expenses/${id}`, method: 'PUT', body })
    }),
    getMaintenances: builder.query({
      query: (params) => ({ url: '/maintenance', params })
    }),
    createMaintenance: builder.mutation({
      query: (body) => ({ url: '/maintenance', method: 'POST', body })
    }),
    updateMaintenance: builder.mutation({
      query: ({ id, body }) => ({ url: `/maintenance/${id}`, method: 'PUT', body })
    }),
    getVisitors: builder.query({
      query: (params) => ({ url: '/visitors', params })
    }),
    createVisitor: builder.mutation({
      query: (body) => ({ url: '/visitors', method: 'POST', body })
    }),
    updateVisitor: builder.mutation({
      query: ({ id, body }) => ({ url: `/visitors/${id}`, method: 'PUT', body })
    }),
    getComplaints: builder.query({
      query: (params) => ({ url: '/complaints', params })
    }),
    createComplaint: builder.mutation({
      query: (body) => ({ url: '/complaints', method: 'POST', body })
    }),
    updateComplaint: builder.mutation({
      query: ({ id, body }) => ({ url: `/complaints/${id}`, method: 'PUT', body })
    }),
    searchAll: builder.query({
      query: (params) => ({ url: '/search', params })
    }),
    getHistory: builder.query({
      query: (params) => ({ url: '/history', params })
    })
  })
});

export const {
  useGetPropertiesQuery,
  useGetPropertyQuery,
  useGetPropertyRoomsQuery,
  useGetTenantsQuery,
  useGetTenantQuery,
  useGetDashboardSummaryQuery,
  useGetRentsQuery,
  useGetRentQuery,
  useCreateRentMutation,
  useUpdateRentMutation,
  useCreateTenantMutation,
  useUpdateTenantMutation,
  useGetDepositsQuery,
  useCreateDepositMutation,
  useUpdateDepositMutation,
  useGetElectricitiesQuery,
  useCreateElectricityMutation,
  useUpdateElectricityMutation,
  useGetDocumentsQuery,
  useCreateDocumentMutation,
  useUpdateDocumentMutation,
  useGetVehiclesQuery,
  useCreateVehicleMutation,
  useUpdateVehicleMutation,
  useGetExpensesQuery,
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
  useGetMaintenancesQuery,
  useCreateMaintenanceMutation,
  useUpdateMaintenanceMutation,
  useGetVisitorsQuery,
  useCreateVisitorMutation,
  useUpdateVisitorMutation,
  useGetComplaintsQuery,
  useCreateComplaintMutation,
  useUpdateComplaintMutation,
  useSearchAllQuery,
  useGetHistoryQuery
} = apiSlice;
