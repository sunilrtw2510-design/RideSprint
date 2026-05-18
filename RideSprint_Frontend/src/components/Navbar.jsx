import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/vehicles", label: "Vehicles" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Contact Us" }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Har route change par user check karo (login/logout ke baad update ho)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setCurrentUser(parsed);
    } else {
      setCurrentUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    // Clear session tokens and user data
    localStorage.removeItem("user");
    localStorage.removeItem("userToken");
    localStorage.removeItem("tokenExpiry");
    localStorage.removeItem("sessionExpiry");
    localStorage.removeItem("redirectAfterLogin");
    
    // ✅ PRESERVE Remember Me data - don't clear it on logout
    // This allows user to see checked checkbox and prefilled email/password on next login
    // (unless they manually unchecked it before logging out)
    
    setCurrentUser(null);
    setIsOpen(false);
    navigate("/");
  };
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border/50">
    <div className="section-container flex items-center justify-between h-16 md:h-20">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
          <Zap className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="font-heading font-bold text-xl text-foreground">
          Ride<span className="text-primary">Sprint</span>
        </span>
      </Link>

      <div className="hidden min-[1000px]:flex items-center gap-1">
        {navLinks.map((link) => <Link
          key={link.to}
          to={link.to}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            location.pathname === link.to ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          {link.label}
        </Link>)}
      </div>

      <div className="hidden min-[1000px]:flex items-center gap-3">
        {currentUser ? (
          <>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mr-2">
              <User className="w-4 h-4" />
              <Link to="/my-account" className="hover:text-primary transition-colors font-medium">
                Welcome, {currentUser.FullName || currentUser.name}
              </Link>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login">
              <Button variant="outline" size="lg">Login</Button>
            </Link>
            <Link to="/register">
              <Button size="lg">Register</Button>
            </Link>
          </>
        )}
      </div>

      <button
        className="min-[1000px]:hidden p-2 rounded-lg hover:bg-muted transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
    </div>

    {isOpen && <div className="min-[1000px]:hidden bg-card border-b border-border animate-fade-up">
      <div className="section-container py-4 flex flex-col gap-2">
        {navLinks.map((link) => <Link
          key={link.to}
          to={link.to}
          onClick={() => setIsOpen(false)}
          className={cn(
            "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
            location.pathname === link.to ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          {link.label}
        </Link>)}
        {currentUser ? (
          <>
            <Link to="/my-account" onClick={() => setIsOpen(false)}>
              <div className="px-4 py-3 text-sm text-muted-foreground border-b border-border mb-2 hover:text-primary transition-colors flex items-center">
                <User className="w-4 h-4 inline mr-2" />
                Welcome, {currentUser.FullName || currentUser.name}
              </div>
            </Link>
            <Button variant="outline" className="w-full mt-2" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={() => setIsOpen(false)}>
              <Button variant="outline" className="w-full mt-2">Login</Button>
            </Link>
            <Link to="/register" onClick={() => setIsOpen(false)}>
              <Button className="w-full mt-2">Register</Button>
            </Link>
          </>
        )}
      </div>
    </div>}
  </nav>;
};
export default Navbar;
