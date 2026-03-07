import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminLayout from "./Layouts/adminlayout";

import Dashboard from "./Pages/DashboardPage";

import AddPlan from "./Pages/Plans/AddPlan";
import EditPlan from "./Pages/Plans/EditPlan";
import Plans from "./Pages/Plans/Plans";
import ViewPlan from "./Pages/Plans/ViewPlan";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AdminLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/plans" element={<Plans />} />
          <Route path="/plans/add" element={<AddPlan />} />
          <Route path="/plans/:id" element={<ViewPlan />} />
          <Route path="/plans/edit/:id" element={<EditPlan />} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
};

export default AppRoutes;
