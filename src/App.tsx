import { useState, useEffect } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { AdminProvider, useAdmin } from "@/context/AdminContext";
import { SurveyProvider } from "@/context/SurveyContext";
import { seedIfEmpty } from "@/utils/seed";

import { Sidebar } from "@/components/admin/Sidebar";

import Landing from "@/pages/Landing";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import SurveyList from "@/pages/SurveyList";
import SurveyBuilderPage from "@/pages/SurveyBuilder";
import SurveyDetail from "@/pages/SurveyDetail";
import SurveyEntry from "@/pages/SurveyEntry";
import SurveyActive from "@/pages/SurveyActive";
import SurveyComplete from "@/pages/SurveyComplete";

seedIfEmpty();

function AdminLayout() {
  const { isAuthenticated } = useAdmin();
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-[#080a12]">
      <Sidebar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <SurveyProvider>
        <AnimatePresence mode="wait">
          <Routes>
            {/* Public */}
            <Route path="/" element={<Landing />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/survey" element={<SurveyEntry />} />
            <Route path="/survey/:code" element={<SurveyActive />} />
            <Route path="/survey/:code/complete" element={<SurveyComplete />} />

            {/* Protected admin */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="surveys" element={<SurveyList />} />
              <Route path="surveys/new" element={<SurveyBuilderPage />} />
              <Route path="surveys/:id" element={<SurveyDetail />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </SurveyProvider>
    </AdminProvider>
  );
}
