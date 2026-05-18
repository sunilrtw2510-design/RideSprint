import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap, LogOut, Home, Car, Calendar, Users, Settings, Tags, ChevronDown, ChevronRight, PlusCircle, List, MessageSquare, MailQuestion, FileText, PhoneCall, Mail, KeyRound } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const [brandsOpen, setBrandsOpen] = useState(
    location.pathname.startsWith("/admin/brands")
  );
  const [vehiclesOpen, setVehiclesOpen] = useState(
    location.pathname.startsWith("/admin/vehicles")
  );

  const handleLogout = () => {
    // Clear admin data
    localStorage.removeItem("admin_authenticated");
    localStorage.removeItem("token");
    // Clear user data (if logged in as both admin and user)
    localStorage.removeItem("user");
    localStorage.removeItem("userToken");
    localStorage.removeItem("tokenExpiry");
    localStorage.removeItem("redirectAfterLogin");
    
    // ✅ PRESERVE Remember Me data - don't clear it on logout
    // This allows user to see checked checkbox and prefilled email/password on next login
    // (unless they manually unchecked it before logging out)
    
    navigate("/admin/login");
  };

  const menuItems = [
    { icon: Home, label: "Dashboard", path: "/admin" },
    { 
      icon: Tags, 
      label: "Brands", 
      isDropdown: true,
      isOpen: brandsOpen,
      setIsOpen: setBrandsOpen,
      subItems: [
        { icon: PlusCircle, label: "Create Brand", path: "/admin/brands/create" },
        { icon: List, label: "Manage Brands", path: "/admin/brands" }
      ]
    },
    { 
      icon: Car, 
      label: "Vehicles", 
      isDropdown: true,
      isOpen: vehiclesOpen,
      setIsOpen: setVehiclesOpen,
      subItems: [
        { icon: PlusCircle, label: "Post Vehicle", path: "/admin/vehicles/create" },
        { icon: List, label: "Manage Vehicles", path: "/admin/vehicles" }
      ]
    },
    { icon: Calendar, label: "Manage Bookings", path: "/admin/bookings" },
    { icon: MessageSquare, label: "Testimonials", path: "/admin/testimonials" },
    { icon: MailQuestion, label: "Contact Us Query", path: "/admin/queries" },
    { icon: Users, label: "Registered Users", path: "/admin/users" },
    { icon: FileText, label: "Manage Pages", path: "/admin/pages" },
    { icon: PhoneCall, label: "Update Contact Info", path: "/admin/contact-info" },
    // { icon: Mail, label: "Subscribers", path: "/admin/subscribers" },
    { icon: KeyRound, label: "Change Password", path: "/admin/change-password" }
  ];

  const isActive = (path) => location.pathname === path;

  const NavItem = ({ icon: Icon, label, path, className = "" }) => (
    <Link to={path} className="block w-full">
      <Button
        variant={isActive(path) ? "default" : "ghost"}
        className={`w-full justify-start gap-3 ${className}`}
      >
        {Icon && <Icon size={20} />}
        <span>{label}</span>
      </Button>
    </Link>
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b">
        <div className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-xl text-foreground">
            Ride<span className="text-primary">Sprint</span>
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-2 font-medium tracking-wide uppercase opacity-70">
          Admin Management
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => {
          if (item.isDropdown) {
            return (
              <div key={index} className="space-y-1">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3"
                  onClick={() => item.setIsOpen(!item.isOpen)}
                >
                  <item.icon size={20} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </Button>
                {item.isOpen && (
                  <div className="pl-6 space-y-1">
                    {item.subItems.map((subItem) => (
                      <NavItem key={subItem.path} {...subItem} className="text-sm h-9" />
                    ))}
                  </div>
                )}
              </div>
            );
          }
          return <NavItem key={item.path} {...item} />;
        })}
      </nav>

      <div className="border-t p-4 space-y-2">
        <Button variant="outline" className="w-full justify-start gap-3" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8">
          <div className="md:hidden mb-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Menu size={24} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
