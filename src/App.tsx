import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

// Components
import Login from "./Components/Auth/Login";
import MobileHeader from "./Components/UI/MobileHeader";
import Sidebar from "./Components/UI/Sidebar";

// Context
import { AlertProvider } from "./Context/AlertContext";
import { AuthProvider, useAuth } from "./Context/AuthContext";

// Pages
import DashboardPage from "./Pages/DashboardPage";
import SettingPage from "./Pages/SettingPage";

import AppUsers from "./Pages/AppUsers/AppIndex";
import Feedbacks from "./Pages/Feedbacks/Feedbacks";
import Staffs from "./Pages/Staffs/Staffs";
import Travelers from "./Pages/Travelers/TravelersIndex";

// Roles
import AddRole from "./Pages/RolesPermissions/AddRole";
import EditRole from "./Pages/RolesPermissions/EditRole";
import RolesPermissions from "./Pages/RolesPermissions/RolesPermissions";
import ViewRole from "./Pages/RolesPermissions/ViewRole";
import { initialRoles, Role } from "./Pages/RolesPermissions/types";

// Beacon
import AddBeaconDevice from "./Pages/BeaconDevices/AddBeaconDevice";
import BeaconDevices from "./Pages/BeaconDevices/BeaconDevices";
import EditBeaconDevice from "./Pages/BeaconDevices/EditBeaconDevice";
import ViewBeaconDevice from "./Pages/BeaconDevices/ViewBeaconDevice";

// GPS
import AddGpsDevice from "./Pages/GpsDevices/AddGpsDevice";
import EditGpsDevice from "./Pages/GpsDevices/EditGpsDevice";
import GpsDevices from "./Pages/GpsDevices/GpsDevices";
import ViewGpsDevice from "./Pages/GpsDevices/ViewGpsDevice";

// Plans
import AddPlan from "./Pages/Plans/AddPlan";
import EditPlan from "./Pages/Plans/EditPlan";
import Plans from "./Pages/Plans/Plans";
import ViewPlan from "./Pages/Plans/ViewPlan";

// Organisations
import OrgCreatePage from "./Pages/Organisations/OrgCreatePage";
import OrgEditPage from "./Pages/Organisations/OrgEditPage";
import Organisations from "./Pages/Organisations/OrgIndexPage";
import OrgShowPage from "./Pages/Organisations/OrgShowPage";
import {
  initialOrganisations,
  Organisation,
} from "./Pages/Organisations/Organisation.types";

//users
import EditUser from "./Pages/AppUsers/EditUser";
import ViewUser from "./Pages/AppUsers/ViewUser";

//travellers
import AddTraveler from "./Pages/Travelers/AddTraveler";
import EditTraveler from "./Pages/Travelers/EditTraveler";
import TravelersIndex from "./Pages/Travelers/TravelersIndex";
import ViewTraveler from "./Pages/Travelers/ViewTraveler";

const ProtectedLayout = () => {
  const { isAuthenticated } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [roles, setRoles] = useState<Role[]>(initialRoles);

  const [organisations] = useState<Organisation[]>(initialOrganisations);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const handleAddRole = (newRole: Omit<Role, "id" | "createdAt">) => {
    const role: Role = {
      ...newRole,
      id: roles.length > 0 ? Math.max(...roles.map((r) => r.id)) + 1 : 1,
      createdAt: new Date().toISOString(),
    };

    setRoles((prev) => [...prev, role]);
  };

  const handleEditRole = (
    id: number,
    updated: Omit<Role, "id" | "createdAt">,
  ) => {
    setRoles((prev) =>
      prev.map((role) => (role.id === id ? { ...role, ...updated } : role)),
    );
  };

  const handleDeleteRole = (id: number) => {
    setRoles((prev) => prev.filter((role) => role.id !== id));
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <Sidebar />
      </div>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Layout */}
      <div className="app-main">
        <MobileHeader onMenuToggle={() => setSidebarOpen((o) => !o)} />

        <div className="app-content">
          <Routes>
            {/* Dashboard */}
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Roles */}
            <Route
              path="/roles-permissions"
              element={
                <RolesPermissions roles={roles} onDelete={handleDeleteRole} />
              }
            />
            <Route
              path="/roles-permissions/add"
              element={<AddRole onAdd={handleAddRole} />}
            />
            <Route
              path="/roles-permissions/edit/:id"
              element={<EditRole roles={roles} onEdit={handleEditRole} />}
            />
            <Route
              path="/roles-permissions/view/:id"
              element={<ViewRole roles={roles} />}
            />

            {/* Beacon Devices */}
            <Route path="/masters/beacon-devices" element={<BeaconDevices />} />
            <Route
              path="/masters/beacon-devices/add"
              element={<AddBeaconDevice />}
            />
            <Route
              path="/masters/beacon-devices/edit/:id"
              element={<EditBeaconDevice />}
            />
            <Route
              path="/masters/beacon-devices/view/:id"
              element={<ViewBeaconDevice />}
            />

            {/* GPS Devices */}
            <Route path="/masters/gps-devices" element={<GpsDevices />} />
            <Route path="/masters/gps-devices/add" element={<AddGpsDevice />} />
            <Route
              path="/masters/gps-devices/edit/:id"
              element={<EditGpsDevice />}
            />
            <Route
              path="/masters/gps-devices/view/:id"
              element={<ViewGpsDevice />}
            />

            {/* Plans */}
            <Route path="/plans" element={<Plans />} />
            <Route path="/plans/add" element={<AddPlan />} />
            <Route path="/plans/edit/:id" element={<EditPlan />} />
            <Route path="/plans/:id" element={<ViewPlan />} />

            {/* Organisations */}
            <Route
              path="/organisations"
              element={<Organisations organisations={organisations} />}
            />
            <Route path="/organisations/create" element={<OrgCreatePage />} />
            <Route path="/organisations/edit/:id" element={<OrgEditPage />} />
            <Route
              path="/organisations/view/:id"
              element={<OrgShowPage organisations={organisations} />}
            />
            {/*users */}
            <Route path="/app-users/view/:id" element={<ViewUser />} />
            <Route path="/app-users/edit/:id" element={<EditUser />} />

            {/* Other Pages */}
            <Route path="/staffs" element={<Staffs />} />
            <Route path="/app-users" element={<AppUsers />} />
            <Route path="/travelers" element={<Travelers />} />
            <Route path="/feedbacks" element={<Feedbacks />} />
            <Route path="/settings" element={<SettingPage />} />

            {/* Travellers */}
            <Route path="/travelers" element={<TravelersIndex />} />
            <Route path="/travelers/add" element={<AddTraveler />} />
            <Route path="/travelers/view/:id" element={<ViewTraveler />} />
            <Route path="/travelers/edit/:id" element={<EditTraveler />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
        }
      />

      <Route path="/*" element={<ProtectedLayout />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AlertProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </AlertProvider>
    </BrowserRouter>
  );
}

export default App;
