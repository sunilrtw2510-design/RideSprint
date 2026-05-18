import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Vehicles from "./pages/Vehicles";
import About from "./pages/About";
import FAQs from "./pages/FAQs";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import VehicleDetail from "./pages/VehicleDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import MyAccount from "./pages/MyAccount";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminVehicles from "./pages/admin/AdminVehicles";
import AdminPostVehicle from "./pages/admin/AdminPostVehicle";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminCreateBrand from "./pages/admin/AdminCreateBrand";
import AdminManageBrands from "./pages/admin/AdminManageBrands";
import AdminTestimonials from "./pages/admin/AdminTestimonials";
import AdminContactQueries from "./pages/admin/AdminContactQueries";
import AdminPages from "./pages/admin/AdminPages";
import AdminContactInfo from "./pages/admin/AdminContactInfo";
import AdminChangePassword from "./pages/admin/AdminChangePassword";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();
const App = () => <QueryClientProvider client={queryClient}>
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/vehicle/:id" element={<VehicleDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/my-account" element={<MyAccount />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>} />
        <Route path="/admin/brands/create" element={<AdminProtectedRoute><AdminCreateBrand /></AdminProtectedRoute>} />
        <Route path="/admin/brands" element={<AdminProtectedRoute><AdminManageBrands /></AdminProtectedRoute>} />
        <Route path="/admin/brands/create" element={<AdminCreateBrand />} />
        <Route path="/admin/brands/create/:id" element={<AdminProtectedRoute><AdminCreateBrand /></AdminProtectedRoute>} />
        <Route path="/admin/vehicles/create" element={<AdminProtectedRoute><AdminPostVehicle /></AdminProtectedRoute>} />
        <Route path="/admin/vehicles" element={<AdminProtectedRoute><AdminVehicles /></AdminProtectedRoute>} />
        {/* <Route path="/admin/vehicles/create" element={<AdminPostVehicle />} /> */}
        <Route path="/admin/vehicles/edit/:id" element={<AdminProtectedRoute><AdminPostVehicle /></AdminProtectedRoute>} />
        <Route path="/admin/bookings" element={<AdminProtectedRoute><AdminBookings /></AdminProtectedRoute>} />
        <Route path="/admin/testimonials" element={<AdminProtectedRoute><AdminTestimonials /></AdminProtectedRoute>} />
        <Route path="/admin/queries" element={<AdminProtectedRoute><AdminContactQueries /></AdminProtectedRoute>} />
        <Route path="/admin/users" element={<AdminProtectedRoute><AdminUsers /></AdminProtectedRoute>} />
        <Route path="/admin/pages" element={<AdminProtectedRoute><AdminPages /></AdminProtectedRoute>} />
        <Route path="/admin/contact-info" element={<AdminProtectedRoute><AdminContactInfo /></AdminProtectedRoute>} />
        <Route path="/admin/change-password" element={<AdminProtectedRoute><AdminChangePassword /></AdminProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
</QueryClientProvider>;
export default App;
