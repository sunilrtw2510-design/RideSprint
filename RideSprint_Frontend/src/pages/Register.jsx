import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { createUser } from "../api/Service/userService";

const Register = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [contact, setContact] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [loading, setLoading] = useState(false);
const [agreeTerms, setAgreeTerms] = useState(false);
const [errors, setErrors] = useState({});

  const handleRegister = async () => {
    const newErrors = {};

    // Validation with error messages
    if (!name.trim()) {
      newErrors.name = "Please enter your full name";
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email";
    }

    if (!contact.trim()) {
      newErrors.contact = "Please enter your contact number";
    } else if (!/^[0-9]{10}$/.test(contact)) {
      newErrors.contact = "Contact number must be 10 digits";
    }

    if (!password.trim()) {
      newErrors.password = "Please enter a password";
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!agreeTerms) {
      newErrors.terms = "Please agree to the Terms and Conditions";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    try {
      setLoading(true);

      // ✅ API CALL (Correct Mapping)
      await createUser({
  FullName: name.trim(),
  EmailId: email.trim(),
  Password: password,
  ContactNo: contact.trim() // ✅ NEW
});

      toast({
        title: "Success",
        description: "Registration successful!",
      });

      // Reset form
      setName("");
      setEmail("");
      setContact("");
      setPassword("");
      setConfirmPassword("");
      setAgreeTerms(false);
      setErrors({});

      // Redirect to login with prefilled email
      navigate("/login", {
        state: {
          prefillEmail: email.trim()
        }
      });

    } catch (error) {
      toast({
        title: "Error",
        description: error.response?.data?.error || "Registration failed",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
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
                Create Account
              </CardTitle>
              <CardDescription>
                Join RideSprint and start your journey
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">

              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>


              <div className="space-y-2">
                <Label>Contact Number</Label>
                <Input
                  type="text"
                  placeholder="Enter your contact number"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className={errors.contact ? "border-red-500" : ""}
                />
                {errors.contact && <p className="text-red-500 text-sm">{errors.contact}</p>}
              </div>

              <div className="space-y-2">
                <Label>Password</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password" 
                    className={`pr-10 ${errors.password ? "border-red-500" : ""}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground transition-colors bg-transparent hover:bg-transparent active:bg-transparent hover:text-foreground"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </Button>
                </div>
                {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
              </div>

              <div className="space-y-2">
                <Label>Confirm Password</Label>
                <div className="relative">
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`pr-10 ${errors.confirmPassword ? "border-red-500" : ""}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 py-2 text-muted-foreground transition-colors bg-transparent hover:bg-transparent active:bg-transparent hover:text-foreground"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </Button>
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 py-2">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                  />
                  <Label htmlFor="agreeTerms" className="text-sm cursor-pointer font-normal">
                    I Agree with{" "}
                    <Link
                      to="/terms-of-use"
                      className="text-primary hover:underline font-semibold"
                      target="_blank"
                    >
                      Terms and Conditions
                    </Link>
                  </Label>
                </div>
                {errors.terms && <p className="text-red-500 text-sm">{errors.terms}</p>}
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleRegister}
                disabled={loading}
              >
                {loading ? "Registering..." : "Sign Up"}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </div>

            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Register;