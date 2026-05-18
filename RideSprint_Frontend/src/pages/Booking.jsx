import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { motion } from "framer-motion";
import { CalendarIcon, CheckCircle2, LogIn } from "lucide-react";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
// import { vehicles } from "@/data/vehicles";
import { useSearchParams, useNavigate, Link, useLocation } from "react-router-dom";
import { toast } from "sonner";
// import { createBooking, getCurrentUser  } from "../api/Service/BookingService";
import { getVehicles } from "../api/Service/vehicleService";
import bookingService from "../api/Service/BookingService";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
const preselectedId = searchParams.get("vehicle") || "";
const sourcePath = location.state?.sourcePath || (preselectedId ? `/vehicle/${preselectedId}` : "");
const [selectedVehicle, setSelectedVehicle] = useState("");
  const [pickupDate, setPickupDate] = useState();
  const [returnDate, setReturnDate] = useState();
  const [submitted, setSubmitted] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
});
const [vehicles, setVehicles] = useState([]);
const [openPickup, setOpenPickup] = useState(false);
const [openReturn, setOpenReturn] = useState(false);

useEffect(() => {
  if (preselectedId && vehicles.length > 0) {
    const exists = vehicles.some((v) => v._id === preselectedId);
    if (exists) {
      setSelectedVehicle(preselectedId);
    }
  }
}, [preselectedId, vehicles]);

  useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    navigate("/login");
  } else {
    const parsedUser = JSON.parse(storedUser);
    setCurrentUser(parsedUser);

    setFormData({
      name: parsedUser.FullName || "",
      email: parsedUser.EmailId || "",
      phone: parsedUser.ContactNo || "",
    });
  }
}, []);

useEffect(() => {
  const fetchVehicles = async () => {
    try {
      const res = await getVehicles();

      // console.log("API Response:", res);

      setVehicles(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load vehicles");
    }
  };

  fetchVehicles();
}, []);
const vehicle = vehicles?.find((v) => v._id === selectedVehicle);
  const days = pickupDate && returnDate ? Math.max(1, Math.ceil((returnDate.getTime() - pickupDate.getTime()) / (1e3 * 60 * 60 * 24))) : 0;
  const total = vehicle ? vehicle.PricePerDay * days : 0;

  // If user is not logged in, show login required message
  if (!currentUser) {
    return (
      <Layout>
        <section className="py-20 min-h-screen flex items-center">
          <div className="section-container text-center max-w-md mx-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <LogIn className="w-20 h-20 text-primary mx-auto mb-6" />
              <h1 className="text-3xl font-heading font-bold mb-3">Login Required</h1>
              <p className="text-muted-foreground mb-8">
                You must be logged in to book a vehicle. Please sign in to continue with your booking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/login">
                  <Button size="lg">
                    <LogIn className="w-4 h-4 mr-2" />
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="outline" size="lg">
                    Create Account
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!selectedVehicle || !pickupDate || !returnDate) {
    toast.error("Please fill in all required fields.");
    return;
  }

  if (returnDate <= pickupDate) {
    toast.error("Return date must be after pickup date.");
    return;
  }

  try {
   const bookingData = {
  userEmail: formData.email,
  userName: formData.name,
  phone: formData.phone,

  VehicleId: selectedVehicle,
  vehicleName: vehicle?.VehiclesTitle,
  PricePerDay: vehicle?.PricePerDay,

  FromDate: pickupDate.toISOString(),
  ToDate: returnDate.toISOString(),

  TotalAmount: vehicle?.PricePerDay * days, // ✅ ADD THIS

  message: "Booked from frontend",
};

    await bookingService.createBooking(bookingData);

    setSubmitted(true);
    toast.success("Booking confirmed!");
  } catch (error) {
  console.error(error);

  const msg =
    error.response?.data?.message ||
    "Booking failed!";

  toast.error(msg);
}
};
  if (submitted) {
    const handleBookAnother = () => {
      navigate(sourcePath || "/vehicles", { replace: true });
    };

    return <Layout>
      <section className="py-20 min-h-screen flex items-center">
        <div className="section-container text-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
            <h1 className="text-3xl font-heading font-bold mb-3">Booking Confirmed!</h1>
            <p className="text-muted-foreground mb-2">Vehicle: <strong>{vehicle?.VehiclesTitle}</strong></p>
            <p className="text-muted-foreground mb-2">
              {pickupDate && format(pickupDate, "PPP")} → {returnDate && format(returnDate, "PPP")}
            </p>
            <p className="text-2xl font-heading font-bold text-primary mt-4">₹{total} total</p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <Button onClick={handleBookAnother}>Book Another</Button>
              <Button variant="outline" onClick={() => navigate("/my-account", { state: { tab: "orders" } })}>
                Show Booking
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>;
  }
  return <Layout>
    <section className="py-16 min-h-screen">
      <div className="section-container max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-3">Book Your <span className="text-primary">Ride</span></h1>
          <p className="text-muted-foreground mb-10">Fill in the details below to reserve your vehicle.</p>
        </motion.div>

        <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} onSubmit={handleSubmit} className="glass-card p-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Full Name *</label>
              <Input
  required
  value={formData.name}
  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
  placeholder="John Doe"
/>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Email *</label>
              <Input
  required
  type="email"
  value={formData.email}
  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
  placeholder="john@email.com"
/>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Phone</label>
            <Input
  type="tel"
  value={formData.phone}
  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
  placeholder="+91 9876543210"
/>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Select Vehicle *</label>
            <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a vehicle" />
              </SelectTrigger>
         
<SelectContent>
  {vehicles.map((v) => (
    <SelectItem key={v._id} value={v._id}>
  {v.VehiclesTitle} — ₹{v.PricePerDay}/day
</SelectItem>
  ))}
</SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Pickup Date *</label>
              <Popover open={openPickup} onOpenChange={setOpenPickup}>
  <PopoverTrigger asChild>
    <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !pickupDate && "text-muted-foreground")}>
      <CalendarIcon className="mr-2 h-4 w-4" />
      {pickupDate ? format(pickupDate, "PPP") : "Select date"}
    </Button>
  </PopoverTrigger>

  <PopoverContent className="w-auto p-0" align="start">
    <Calendar
      mode="single"
      selected={pickupDate}
      onSelect={(date) => {
        setPickupDate(date);
        setOpenPickup(false); // 👈 auto close
      }}
      disabled={(d) => d < new Date()}
      initialFocus
      className="p-3 pointer-events-auto"
    />
  </PopoverContent>
</Popover>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Return Date *</label>
              <Popover open={openReturn} onOpenChange={setOpenReturn}>
  <PopoverTrigger asChild>
    <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !returnDate && "text-muted-foreground")}>
      <CalendarIcon className="mr-2 h-4 w-4" />
      {returnDate ? format(returnDate, "PPP") : "Select date"}
    </Button>
  </PopoverTrigger>

  <PopoverContent className="w-auto p-0" align="start">
    <Calendar
      mode="single"
      selected={returnDate}
      onSelect={(date) => {
        setReturnDate(date);
        setOpenReturn(false); // 👈 auto close
      }}
      disabled={(d) => d < (pickupDate || new Date())}
      initialFocus
      className="p-3 pointer-events-auto"
    />
  </PopoverContent>
</Popover>
            </div>
          </div>

          {vehicle && days > 0 && <div className="bg-muted rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="font-heading font-semibold">{vehicle.VehiclesTitle}</p>
              <p className="text-sm text-muted-foreground">{days} day{days > 1 ? "s" : ""} × ₹{vehicle.PricePerDay}/day</p>
            </div>
            <p className="text-2xl font-heading font-bold text-primary">₹{total}</p>
          </div>}

          <Button type="submit" size="lg" className="self-start">
            Confirm Booking
          </Button>
        </motion.form>
      </div>
    </section>
  </Layout>;
};
export default Booking;
