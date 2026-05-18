import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Package, Settings, LogOut, Mail, Phone, Eye, EyeOff } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { updateUser } from "../api/Service/userService";
import bookingService from "../api/Service/BookingService";
import { formatDate } from "../lib/utils";

const MyAccount = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [myBookings, setMyBookings] = useState([]);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("info");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
    } else {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setEditForm({
        name: parsedUser.FullName || "",
        email: parsedUser.EmailId || "",
        phone: parsedUser.ContactNo || "",
        password: "",
        confirmPassword: ""
      });
    }
  }, [navigate]);

  useEffect(() => {
    const requestedTab = location.state?.tab;
    if (requestedTab) {
      setActiveTab(requestedTab);
    }
  }, [location.state]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await bookingService.getBookings(user.EmailId);
        setMyBookings(data || []);
      } catch (error) {
        toast.error("Failed to load bookings");
      }
    };

    if (user) {
      fetchBookings();
    }
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    const name = editForm.name;
    const email = editForm.email;
    const phone = editForm.phone.trim();
    const password = editForm.password;
    const confirmPassword = editForm.confirmPassword;

    // ✅ Validation
    if (!name.trim()) return toast.error("Enter name");
    if (!email.trim()) return toast.error("Enter email");
    if (!phone.trim()) return toast.error("Enter phone");



    if (!/^\d{10}$/.test(phone)) {
      return toast.error("Enter valid 10-digit mobile number");
    }

    if (password && password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      setUpdateLoading(true);

      let payload = {
        FullName: name,
        EmailId: email,
        ContactNo: phone
      };

      if (password.trim()) {
        payload.Password = password;
      }

      // ✅ API call
      const res = await updateUser(user._id, payload);

      // ✅ IMPORTANT: backend returns updated user
      const updatedUser = res.data;

      // ✅ Sync localStorage
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);

      // ✅ Clear password fields
      setEditForm(prev => ({
        ...prev,
        password: "",
        confirmPassword: ""
      }));

      setIsEditing(false);

      toast.success("Profile updated successfully");

    } catch (error) {
      toast.error(error.response?.data?.error || "Update failed");
    } finally {
      setUpdateLoading(false);
    }
  };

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
    
    navigate("/login");
  };

  const getStatusText = (status) => {
    switch (status) {
      case 0:
        return "Pending";
      case 1:
        return "Confirmed";
      case 2:
        return "Cancelled";
      case 3:
        return "Completed";
      default:
        return "Unknown";
    }
  };

  if (!user) return null;

  return (
    <Layout>
      <section className="py-20 min-h-screen bg-muted/30">
        <div className="section-container max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-start">

            {/* Sidebar */}
            <div className="w-full md:w-1/3 lg:w-1/4 flex flex-col gap-6">
              <Card className="glass-card border-none overflow-hidden">
                <div className="h-24 bg-primary/20" />
                <CardContent className="pt-0 flex flex-col items-center -mt-12">
                  <div className="w-24 h-24 rounded-full bg-card border-4 border-background flex items-center justify-center text-primary mb-4 shadow-lg">
                    <User className="w-12 h-12" />
                  </div>
                  <h2 className="text-xl font-bold">{user.FullName || user.name}</h2>
                  <p className="text-sm text-muted-foreground mb-2">{user.EmailId || user.email}</p>
                  {/* <p className="text-sm text-muted-foreground mb-6">{user.ContactNo || ""}</p> */}
                  <Button variant="outline" className="w-full" onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="flex-1 w-full">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full justify-start overflow-x-auto h-auto p-1 bg-muted">
                  <TabsTrigger value="info" className="flex-1 md:flex-none">
                    <User className="w-4 h-4 mr-2" />
                    Account Info
                  </TabsTrigger>
                  <TabsTrigger value="orders" className="flex-1 md:flex-none">
                    <Package className="w-4 h-4 mr-2" />
                    My Booking
                  </TabsTrigger>
                  <TabsTrigger value="profile" className="flex-1 md:flex-none">
                    <Settings className="w-4 h-4 mr-2" />
                    Profile
                  </TabsTrigger>
                </TabsList>

                {/* Account Info Tab */}
                <TabsContent value="info" className="mt-6">
                  <Card className="glass-card border-none">
                    <CardHeader>
                      <CardTitle>Account Information</CardTitle>
                      <CardDescription>Your essential account details.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-muted/50 border border-border">
                          <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Full Name</p>
                          <p className="font-medium">{user.FullName || user.name}</p>
                        </div>
                        <div className="p-4 rounded-lg bg-muted/50 border border-border">
                          <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Email Address</p>
                          <p className="font-medium">{user.EmailId || user.email}</p>
                        </div>
                        <div className="p-4 rounded-lg bg-muted/50 border border-border">
                          <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Mobile No</p>
                          <p className="font-medium">{user.ContactNo || "N/A"}</p>
                        </div>
                        <div className="p-4 rounded-lg bg-muted/50 border border-border">
                          <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Member Since</p>
                          <p className="font-medium">
                            {user.RegDate
                              ? new Date(user.RegDate).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric"
                              })
                              : "N/A"}
                          </p>
                        </div>
                        <div className="p-4 rounded-lg bg-muted/50 border border-border">
                          <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Account Status</p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">Active</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* My Booking Tab */}
                <TabsContent value="orders" className="mt-6">
                  <Card className="glass-card border-none">
                    <CardHeader>
                      <CardTitle>My Booking</CardTitle>
                      <CardDescription>View your vehicle booking details.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {myBookings?.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead className="border-b">
                              <tr className="font-semibold text-muted-foreground text-left">
                                <th className="py-3 px-2">Vehicle</th>
                                <th className="py-3 px-2">From</th>
                                <th className="py-3 px-2">To</th>
                                <th className="py-3 px-2">Price</th>
                                <th className="py-3 px-2 text-right">Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {myBookings.map((booking) => (
                                <tr key={booking._id} className="border-b hover:bg-muted/30 transition-colors">
                                  <td className="py-4 px-2 font-medium">{booking.vehicleName}</td>
                                  <td className="py-4 px-2">{formatDate(booking.FromDate)}</td>
                                  <td className="py-4 px-2">{formatDate(booking.ToDate)}</td>
                                  <td className="py-4 px-2">₹{Number(booking.TotalAmount || 0).toLocaleString()}</td>
                                  <td className="py-4 px-2 text-right">
                                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase
  ${booking.Status === 0 ? "bg-yellow-100 text-yellow-700" :
                                        booking.Status === 1 ? "bg-green-100 text-green-700" :
                                          booking.Status === 2 ? "bg-red-100 text-red-700" :
                                            booking.Status === 3 ? "bg-blue-100 text-blue-700" :
                                              "bg-gray-100 text-gray-700"
                                      }
`}>
                                      {getStatusText(booking.Status)}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border rounded-xl">
                          <Package className="w-12 h-12 text-muted-foreground/30 mb-4" />
                          <h3 className="text-lg font-semibold">No bookings yet</h3>
                          <p className="text-sm text-muted-foreground max-w-xs mx-auto mb-6">
                            You haven't rented any vehicles yet. Start exploring our fleet today.
                          </p>
                          <Button onClick={() => navigate("/vehicles")}>Browse Vehicles</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Profile Tab */}
                <TabsContent value="profile" className="mt-6">
                  <Card className="glass-card border-none">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle>Profile Details</CardTitle>
                        <CardDescription>View and edit your personal information.</CardDescription>
                      </div>
                      {!isEditing && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                          Edit Profile
                        </Button>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {isEditing ? (
                        <form onSubmit={handleUpdateProfile} className="space-y-4">
                          {/* Full Name */}
                          <div className="space-y-2">
                            <Label htmlFor="edit-name">Full Name</Label>
                            <Input
                              id="edit-name"
                              value={editForm.name}
                              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                              placeholder="Enter your full name"
                              required
                            />
                          </div>
                          {/* Email */}
                          <div className="space-y-2">
                            <Label htmlFor="edit-email">Email Address</Label>
                            <Input
                              id="edit-email"
                              type="email"
                              value={editForm.email}
                              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                              placeholder="Enter your email"
                              required
                            />
                          </div>
                          {/* Phone */}
                          <div className="space-y-2">
                            <Label htmlFor="edit-phone">Phone Number</Label>
                            <Input
                              id="edit-phone"
                              type="tel"
                              value={editForm.phone}
                              onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                              placeholder="Enter 10-digit mobile number"
                              maxLength={10}
                              required
                            />
                          </div>

                          {/* New Password */}
                          <div className="space-y-2">
                            <Label htmlFor="edit-password">New Password</Label>
                            <p className="text-xs text-muted-foreground mb-2">Leave blank to keep unchanged</p>
                            <div className="relative">
                              <Input
                                id="edit-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter new password"
                                value={editForm.password}
                                onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                                autoComplete="new-password"
                                className="pr-10"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                              >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </button>
                            </div>
                          </div>

                          {/* Confirm New Password */}
                          {editForm.password && (
                            <div className="space-y-2">
                              <Label htmlFor="edit-confirm-password">Confirm New Password</Label>
                              <div className="relative">
                                <Input
                                  id="edit-confirm-password"
                                  type={showConfirmPassword ? "text" : "password"}
                                  placeholder="Confirm new password"
                                  value={editForm.confirmPassword}
                                  onChange={(e) => setEditForm({ ...editForm, confirmPassword: e.target.value })}
                                  autoComplete="new-password"
                                  className="pr-10"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                >
                                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="flex gap-2 pt-2">
                            <Button type="submit" disabled={updateLoading}>
                              {updateLoading ? "Saving..." : "Save Changes"}
                            </Button>
                            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                              Cancel
                            </Button>
                          </div>
                        </form>
                      ) : (
                        <div className="grid grid-cols-1 gap-4">
                          <div className="p-4 rounded-lg bg-muted/50 border border-border">
                            <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Full Name</p>
                            <p className="font-medium text-lg">{user.FullName || user.name}</p>
                          </div>
                          <div className="p-4 rounded-lg bg-muted/50 border border-border flex items-center gap-3">
                            <Mail className="w-4 h-4 text-primary" />
                            <div>
                              <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Email Address</p>
                              <p className="font-medium">{user.EmailId || user.email}</p>
                            </div>
                          </div>
                          <div className="p-4 rounded-lg bg-muted/50 border border-border flex items-center gap-3">
                            <Phone className="w-4 h-4 text-primary" />
                            <div>
                              <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Mobile No</p>
                              <p className="font-medium">{user.ContactNo || "N/A"}</p>
                            </div>
                          </div>
                          <div className="p-4 rounded-lg bg-muted/50 border border-border flex items-center gap-3">
                            <Settings className="w-4 h-4 text-primary" />
                            <div>
                              <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">Password</p>
                              <p className="font-medium">••••••••••••</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MyAccount;