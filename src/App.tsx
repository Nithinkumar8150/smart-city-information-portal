import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import MainLayout from "@/components/MainLayout";
import ProtectedRoute from "@/components/ProtectedRoute";

// Page Imports
import Index from "./pages/Index";
import Login from "./pages/Login";
import Map from "./pages/Map";
import ReportIssue from "./pages/ReportIssue";
import Announcements from "./pages/Announcements";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Community from "./pages/Community";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Service Module Imports
import Transport from "./pages/services/Transport";
import Healthcare from "./pages/services/Healthcare";
import Utilities from "./pages/services/Utilities";
import Parks from "./pages/services/Parks";
import Waste from "./pages/services/Waste";
import Emergency from "./pages/services/Emergency";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/map" element={<Map />} />
              <Route path="/announcements" element={<Announcements />} />
              <Route path="/community" element={<Community />} />
              
              {/* Protected Routes */}
              <Route path="/report" element={<ProtectedRoute allowedRoles={['citizen']}><ReportIssue /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin', 'official']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              
              {/* Service Sub-routes */}
              <Route path="/services/transport" element={<Transport />} />
              <Route path="/services/healthcare" element={<Healthcare />} />
              <Route path="/services/utilities" element={<Utilities />} />
              <Route path="/services/parks" element={<Parks />} />
              <Route path="/services/waste" element={<Waste />} />
              <Route path="/services/emergency" element={<Emergency />} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

