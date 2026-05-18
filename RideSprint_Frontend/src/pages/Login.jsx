import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { loginUser } from "../api/Service/userService";

const Login = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});


useEffect(() => {
  // Page load pe check karo ke kya checkbox checked tha previous time
  const wasRememberMeChecked = localStorage.getItem("rememberMe");
  
  // ✅ IMPORTANT: Only auto-fill if checkbox was EXPLICITLY checked (true)
  // Do NOT auto-fill if it was unchecked or not set
  if (wasRememberMeChecked === "true") {
    // Checkbox WAS checked - restore saved credentials
    const savedEmail = localStorage.getItem("rememberedLoginEmail");
    const savedPassword = localStorage.getItem("rememberedLoginPassword");
    
    if (savedEmail && savedPassword) {
      setRememberMe(true);
      setEmail(savedEmail);
      setPassword(savedPassword);
      console.log("✅ Remember Me was checked - Auto-filled credentials");
    }
  } else {
    // ❌ Checkbox was NOT checked or never set - DON'T auto-fill
    setRememberMe(false);
    setEmail("");
    setPassword("");
    console.log("❌ Remember Me was unchecked - Fields remain empty");
  }
}, []);

  // Handle auto-login and prefill from registration
  useEffect(() => {
    const prefillEmail = location.state?.prefillEmail;
    const savedToken = localStorage.getItem("userToken");
    const tokenExpiry = localStorage.getItem("tokenExpiry");

    console.log("⏱️ Auto-login effect running:", { prefillEmail, savedToken, tokenExpiry });

    // Prefill from registration (only if not remembered)
    if (prefillEmail) {
      const savedRemember = localStorage.getItem("rememberMe");
      if (savedRemember !== "true") {
        console.log("📝 Prefilling email from registration");
        setEmail(prefillEmail);
      }
    }

// Auto-login if token valid
if (savedToken && tokenExpiry) {
  const expiryTime = parseInt(tokenExpiry);

  if (Date.now() >= expiryTime) {
    console.log("🗑️ Token expired, clearing");

    localStorage.removeItem("userToken");
    localStorage.removeItem("user");
    localStorage.removeItem("tokenExpiry");
  }
}}, [location.state, navigate]);

  // Redirect after login
  useEffect(() => {
    const redirect = searchParams.get("redirect");
    if (redirect) {
      localStorage.setItem("redirectAfterLogin", redirect);
    }
  }, [searchParams]);

  const handleLogin = async () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Please enter your email";
    }

    if (!password.trim()) {
      newErrors.password = "Please enter your password";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

  try {
    setLoading(true);

    const res = await loginUser({
      EmailId: email,
      Password: password
    });

    const token = res.data?.token;
    const user = res.data?.user;

    if (!token || !user) {
      throw new Error("Invalid login response");
    }

    // Save token and user data
    localStorage.setItem("userToken", token);
    localStorage.setItem("user", JSON.stringify(user));

    // ✅ REMEMBER ME LOGIC: Save credentials ONLY if checkbox was checked
    if (rememberMe) {
      // Checkbox CHECKED - Save email & password for next login
      console.log("✅ Checkbox CHECKED - Saving credentials for auto-fill");
      localStorage.setItem("rememberMe", "true");
      localStorage.setItem("rememberedLoginEmail", email.trim());
      localStorage.setItem("rememberedLoginPassword", password);
    } else {
      // Checkbox UNCHECKED - Don't save anything
      console.log("❌ Checkbox UNCHECKED - NOT saving credentials");
      localStorage.setItem("rememberMe", "false");
      localStorage.removeItem("rememberedLoginEmail");
      localStorage.removeItem("rememberedLoginPassword");
    }
    toast({
      title: "Success",
      description: `Welcome back, ${user.FullName}!`,
    });


    const redirectTo = localStorage.getItem("redirectAfterLogin");

    if (redirectTo) {
      localStorage.removeItem("redirectAfterLogin");
      setTimeout(() => navigate(redirectTo), 1000);
    } else {
      setTimeout(() => navigate("/"), 1000);
    }

  } catch (error) {
    toast({
      title: "Error",
      description: error.response?.data?.message || "Login failed",
      variant: "destructive",
    });
  } finally {
    setLoading(false); // ✅ VERY IMPORTANT
  }
};

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md"
        >
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-heading">
                Welcome Back
              </CardTitle>
              <CardDescription>
                Sign in to your RideSprint account
              </CardDescription>
              <p className="text-xs text-muted-foreground mt-2">
                You must register first before you can login.
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Dummy fields to prevent browser autofill on real fields */}
              {/* <input
                type="text"
                name="fakeusernameremembered"
                style={{ display: "none" }}
                aria-hidden="true"
              />
              <input
                type="password"
                name="fakepasswordremembered"
                style={{ display: "none" }}
                aria-hidden="true"
              /> */}

<form
  autoComplete="on"
  className="space-y-5"
  onSubmit={(e) => e.preventDefault()}
>

                {/* EMAIL */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Email</Label>
                  <Input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>

                {/* PASSWORD */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={errors.password ? "border-red-500" : ""}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:text-foreground transition-colors"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </Button>
                  </div>
                  {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                </div>

{/* REMEMBER ME */}
<div className="flex items-center gap-2 py-1">
  <input
  id="remember-me"
  type="checkbox"
  className="h-4 w-4 accent-primary rounded cursor-pointer"
  checked={rememberMe}
  onChange={(e) => {
    const checked = e.target.checked;
    setRememberMe(checked);

    if (checked) {
      // ✅ CHECKED: Save the "remember me" preference
      // Email and password will be saved on successful login
      localStorage.setItem("rememberMe", "true");
      console.log("✅ Remember Me enabled");
    } else {
      // ❌ UNCHECKED: Clear everything - NO auto-fill on next login
      localStorage.setItem("rememberMe", "false");
      localStorage.removeItem("rememberedLoginEmail");
      localStorage.removeItem("rememberedLoginPassword");
      
      // Clear current fields immediately
      setEmail("");
      setPassword("");
      console.log("❌ Remember Me disabled - All data cleared");
    }
  }}
/>

  <Label
    htmlFor="remember-me"
    className="text-sm text-muted-foreground cursor-pointer"
  >
    Keep me logged in
  </Label>
</div>

                {/* BUTTON */}
                <Button
                  type="button"
                  className="w-full h-10 mt-2"
                  size="lg"
                  onClick={handleLogin}
                  disabled={loading}
                >
                  {loading ? "Signing In..." : "Sign In"}
                </Button>
              </form>

              {/* LINKS */}
              <div className="text-center text-sm text-muted-foreground space-y-2 mt-6">
                <div>
                  Don't have an account?{" "}
                  <Link to="/register" className="text-primary hover:underline">
                    Sign up
                  </Link>
                </div>
                <div>
                  <Link to="/forgot-password" className="text-primary hover:underline">
                    Forgot Password?
                  </Link>
                </div>
              </div>

            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Login;