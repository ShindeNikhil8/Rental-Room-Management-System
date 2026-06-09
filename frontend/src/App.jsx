import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import SearchPage from './pages/SearchPage';
import HistoryPage from './pages/HistoryPage';
import TenantsPage from './pages/TenantsPage';
import TenantDetailPage from './pages/TenantDetailPage';
import TenantCreatePage from './pages/TenantCreatePage';
import TenantEditPage from './pages/TenantEditPage';
import DepositsPage from './pages/DepositsPage';
import CreateDepositPage from './pages/CreateDepositPage';
import ElectricityPage from './pages/ElectricityPage';
import CreateElectricityPage from './pages/CreateElectricityPage';
import RentsPage from './pages/RentsPage';
import ReceiveRentPage from './pages/ReceiveRentPage';
import RentDetailPage from './pages/RentDetailPage';
import DocumentsPage from './pages/DocumentsPage';
import CreateDocumentPage from './pages/CreateDocumentPage';
import VehiclesPage from './pages/VehiclesPage';
import CreateVehiclePage from './pages/CreateVehiclePage';
import ExpensesPage from './pages/ExpensesPage';
import CreateExpensePage from './pages/CreateExpensePage';
import MaintenancePage from './pages/MaintenancePage';
import CreateMaintenancePage from './pages/CreateMaintenancePage';
import VisitorsPage from './pages/VisitorsPage';
import CreateVisitorPage from './pages/CreateVisitorPage';
import ComplaintsPage from './pages/ComplaintsPage';
import CreateComplaintPage from './pages/CreateComplaintPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="properties" element={<PropertiesPage />} />
          <Route path="properties/:propertyId" element={<PropertyDetailPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="tenants" element={<TenantsPage />} />
          <Route path="tenants/create" element={<TenantCreatePage />} />
          <Route path="tenants/:tenantId" element={<TenantDetailPage />} />
          <Route path="tenants/:tenantId/edit" element={<TenantEditPage />} />
          <Route path="deposits" element={<DepositsPage />} />
          <Route path="deposits/create" element={<CreateDepositPage />} />
          <Route path="electricity" element={<ElectricityPage />} />
          <Route path="electricity/create" element={<CreateElectricityPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="documents/create" element={<CreateDocumentPage />} />
          <Route path="vehicles" element={<VehiclesPage />} />
          <Route path="vehicles/create" element={<CreateVehiclePage />} />
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="expenses/create" element={<CreateExpensePage />} />
          <Route path="maintenance" element={<MaintenancePage />} />
          <Route path="maintenance/create" element={<CreateMaintenancePage />} />
          <Route path="visitors" element={<VisitorsPage />} />
          <Route path="visitors/create" element={<CreateVisitorPage />} />
          <Route path="complaints" element={<ComplaintsPage />} />
          <Route path="complaints/create" element={<CreateComplaintPage />} />
          <Route path="rents" element={<RentsPage />} />
          <Route path="rents/receive" element={<ReceiveRentPage />} />
          <Route path="rents/:rentId" element={<RentDetailPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
