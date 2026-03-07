import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./Components/Auth/Login";
import MobileHeader from "./Components/UI/MobileHeader";
import Sidebar from "./Components/UI/Sidebar";
import { AlertProvider } from "./Context/AlertContext";
import { AuthProvider, useAuth } from "./Context/AuthContext";
import AppUsers from "./Pages/AppUsers/AppUsers";
import BeaconDevices from "./Pages/BeaconDevices/BeaconDevices";
import DashboardPage from "./Pages/DashboardPage";
import Feedbacks from "./Pages/Feedbacks/Feedbacks";
import GpsDevices from "./Pages/GpsDevices/GpsDevices";
import Organisations from "./Pages/Organisations/OrgIndexPage";
import OrgShowPage from "./Pages/Organisations/OrgShowPage";
import {
  initialOrganisations,
  Organisation,
} from "./Pages/Organisations/Organisation.types";
import Plans from "./Pages/Plans/Plans";
import AddRole from "./Pages/RolesPermissions/AddRole";
import EditRole from "./Pages/RolesPermissions/EditRole";
import RolesPermissions from "./Pages/RolesPermissions/RolesPermissions";
import ViewRole from "./Pages/RolesPermissions/ViewRole";
import { initialRoles, Role } from "./Pages/RolesPermissions/types";
import SettingPage from "./Pages/SettingPage";
import Staffs from "./Pages/Staffs/Staffs";
import Travelers from "./Pages/Travelers/Travelers";

const ProtectedLayout = () => {
  const { isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [organisations, setOrganisations] =
    useState<Organisation[]>(initialOrganisations);

  const handleAddRole = (newRole: Omit<Role, "id" | "createdAt">) => {
    const role: Role = {
      ...newRole,
      id: Math.max(...roles.map((r) => r.id)) + 1,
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

  const handleDeleteOrganisation = (id: number) => {
    setOrganisations((prev) => prev.filter((org) => org.id !== id));
  };

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="app-layout">
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <Sidebar />
      </div>
      {sidebarOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 99,
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="app-main">
        <MobileHeader onMenuToggle={() => setSidebarOpen((o) => !o)} />
        <div className="app-content">
          <Routes>
            <Route path="/dashboard" element={<DashboardPage />} />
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
            <Route path="/masters/beacon-devices" element={<BeaconDevices />} />
            <Route path="/masters/gps-devices" element={<GpsDevices />} />
            <Route path="/plans" element={<Plans />} />
            <Route
              path="/organisations"
              element={<Organisations organisations={organisations} />}
            />
            <Route
              path="/organisations/view/:id"
              element={
                <OrgShowPage
                  organisations={organisations}
                  onDelete={handleDeleteOrganisation}
                />
              }
            />
            <Route path="/staffs" element={<Staffs />} />
            <Route path="/app-users" element={<AppUsers />} />
            <Route path="/travelers" element={<Travelers />} />
            <Route path="/feedbacks" element={<Feedbacks />} />
            <Route path="/settings" element={<SettingPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

const LoginGuard = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginGuard />} />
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
