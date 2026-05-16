import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext.jsx";
import { AppLayout } from "@/components/layout/AppLayout.jsx";
import { ProtectedRoute } from "@/components/routes/ProtectedRoute.jsx";
import { AdminDashboard } from "@/pages/AdminDashboard.jsx";
import { Analytics } from "@/pages/Analytics.jsx";
import { Attendance } from "@/pages/Attendance.jsx";
import { Login } from "@/pages/Login.jsx";
import { Reports } from "@/pages/Reports.jsx";
import { Settings } from "@/pages/Settings.jsx";
import { Students } from "@/pages/Students.jsx";
import { TeacherDashboard } from "@/pages/TeacherDashboard.jsx";
import { Teachers } from "@/pages/Teachers.jsx";

function DashboardSwitch() {
  const { user } = useAuth();
  if (!user) return <Login />;
  return user.role === "teacher" ? <TeacherDashboard /> : <AdminDashboard />;
}

export default function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          <p className="mt-4 text-white font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardSwitch />} />
        <Route path="students" element={<ProtectedRoute roles={["admin"]}><Students /></ProtectedRoute>} />
        <Route path="teachers" element={<ProtectedRoute roles={["admin"]}><Teachers /></ProtectedRoute>} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="reports" element={<Reports />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
