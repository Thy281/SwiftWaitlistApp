import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SocialProof } from "@/components/SocialProof";
import { DashboardPreview } from "@/components/DashboardPreview";
import { BentoFeatures } from "@/components/BentoFeatures";
import { Footer } from "@/components/Footer";
import { AdminLogin } from "@/pages/AdminLogin";
import { AdminDashboard } from "@/pages/AdminDashboard";
import { ToastContainer } from "@/components/ui/toast";
import { useAuth } from "@/context/AppContext";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />;
}

function HomePage() {
  return (
    <div className="relative min-h-screen bg-slate-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 font-sans transition-colors duration-300">
      <Navbar />
      <main>
        <HeroSection />
        <SocialProof />
        <DashboardPreview />
        <BentoFeatures />
      </main>
      <Footer />
    </div>
  );
}

function AdminPage() {
  const { isAuthenticated } = useAuth();
  
  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/admin/login" 
          element={isAuthenticated ? <Navigate to="/admin" replace /> : <AdminLogin />} 
        />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route path="/" element={<HomePage />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default function App() {
  return <AdminPage />;
}
