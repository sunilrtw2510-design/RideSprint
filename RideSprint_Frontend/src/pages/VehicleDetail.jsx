import { Link, useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { vehicles } from "@/data/vehicles";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star, Fuel, Settings2, ShieldCheck, MapPin, FileText, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { getVehicleById } from "../api/Service/vehicleService";
import bookingService from "../api/Service/BookingService";

const VehicleDetail = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [vehicle, setVehicle] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [hasActiveBooking, setHasActiveBooking] = useState(false);
  const [isVehicleBooked, setIsVehicleBooked] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const res = await getVehicleById(id);
        setVehicle(res.data);
      } catch (error) {
        console.error("Error fetching vehicle", error);
      }
    };

    fetchVehicle();
  }, [id]);

  useEffect(() => {
    if (!vehicle) return;

    const firstImage = [
      vehicle.Vimage1,
      vehicle.Vimage2,
      vehicle.Vimage3,
      vehicle.Vimage4,
      vehicle.Vimage5,
    ].find(Boolean);

    if (firstImage) {
      setMainImage(`http://localhost:3000/uploads/${firstImage}`);
    }
  }, [vehicle]);

  useEffect(() => {
    const user = bookingService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);


useEffect(() => {
  const fetchStatus = async () => {
    try {
      const res = await bookingService.checkBookingStatus(
        currentUser?.EmailId,
        id
      );

      setHasActiveBooking(Boolean(res.userHasBooking));
      setIsVehicleBooked(res.vehicleBooked);

    } catch (err) {
      console.error("Check booking error", err);
    }
  };

  fetchStatus();
}, [id, currentUser]);

  const isUnavailable = Boolean(isVehicleBooked);
  const availabilityLabel = isUnavailable ? "Currently Unavailable" : "Available Now";
  const availabilityHint = isUnavailable
    ? "This vehicle has a pending/confirmed booking right now. Please check another vehicle."
    : "This vehicle is available for your selected travel plans.";

  const handleRentNow = (e) => {
    e.preventDefault();

    if (!currentUser) {
      navigate("/login");
      return;
    }

    // ✅ redirect to booking page with vehicle id
    navigate(`/booking?vehicle=${vehicle._id}`, {
      state: {
        vehicleId: vehicle._id,
        sourcePath: "/vehicles",
      },
    });
  };
  if (!vehicle) {
    return (
      <Layout>
        <section className="py-16 min-h-screen">
          <div className="section-container text-center">
            <h1 className="text-3xl font-heading font-bold mb-4">Vehicle Not Found</h1>
            <p className="text-muted-foreground mb-8">We could not find the vehicle you are looking for.</p>
            <Link to="/vehicles">
              <Button>Back to Fleet</Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const vehicleImages = [
    vehicle.Vimage1,
    vehicle.Vimage2,
    vehicle.Vimage3,
    vehicle.Vimage4,
    vehicle.Vimage5,
  ]
    .filter(Boolean)
    .map((img) => `http://localhost:3000/uploads/${img}`);

  return (
    <Layout>
      <section className="py-20 min-h-screen bg-muted/30">
        <div className="section-container max-w-6xl mx-auto">
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Left Column: Images */}
              <div className="p-6">
                <div className="relative overflow-hidden aspect-[4/3] rounded-xl mb-4 bg-muted">
                  <img
                    src={mainImage || vehicleImages[0]}
                    alt={vehicle.VehiclesTitle}
                    className="w-full h-full object-cover"
                  />
                  {/* {vehicle.category && (
                    <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {vehicle.category}
                    </div>
                  )} */}
                </div>
                {vehicleImages.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {vehicleImages.map((imgSrc, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setMainImage(imgSrc)}
                        className={`w-28 h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                          mainImage === imgSrc ? 'border-primary' : 'border-transparent hover:border-primary/50'
                        }`}
                      >
                        <img src={imgSrc} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Info & Booking */}
              <div className="p-6 lg:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h1 className="text-3xl font-heading font-bold">{vehicle.VehiclesTitle}</h1>
                    <Badge
                      variant={isUnavailable ? "destructive" : "secondary"}
                      className={isUnavailable ? "bg-red-100 text-red-700 border-red-200" : "bg-green-100 text-green-700 border-green-200"}
                    >
                      {availabilityLabel}
                    </Badge>
                    {/* <div className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 fill-primary" />
                      <span className="text-sm font-semibold">{vehicle.rating}</span>
                    </div> */}
                  </div>
                  <p className="text-xl font-medium text-muted-foreground mb-6">{vehicle.VehiclesBrand?.BrandName}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-border mb-6">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Fuel Type</span>
                      <span className="flex items-center gap-2 text-sm font-medium"><Fuel className="w-4 h-4 text-primary" />{vehicle.FuelType || "Petrol"}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Model Year</span>
                      <span className="flex items-center gap-2 text-sm font-medium"><Settings2 className="w-4 h-4 text-primary" />{vehicle.ModelYear || "2023"}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Seats</span>
                      <span className="flex items-center gap-2 text-sm font-medium">👥 {vehicle.SeatingCapacity}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Price per Day</span>
                      <span className="flex items-center gap-2 font-bold text-primary">₹{vehicle.PricePerDay}</span>
                    </div>
                  </div>

                  {/* Description Overview */}
                  <div className="mb-8">
                    <h3 className="text-lg font-bold mb-3">Vehicle Overview</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {vehicle.VehiclesOverview || "This vehicle provides an exceptional driving experience, equipped with modern features for safety and comfort. Great for both short commutes and long journeys. Experience premium styling and powerful performance."}
                    </p>
                  </div>
                </div>

                {/* Booking Form Section */}
                <div className="pt-6">
                  <p className={`mb-3 text-sm ${isUnavailable ? "text-red-600" : "text-green-700"}`}>
                    {availabilityHint}
                  </p>
                  <Button
  type="button"
  onClick={handleRentNow}
  disabled={hasActiveBooking || isUnavailable}
  className="w-full text-lg h-14"
>
  {!currentUser
    ? (isUnavailable ? "Currently Unavailable" : "Login to Rent")
    : hasActiveBooking
      ? "You already have booking"
      : isUnavailable
        ? "Already Booked"
        : "Book Now"}
</Button>
                </div>
              </div>
            </div>

            {/* Extra Info Section */}
            <div className="border-t border-border bg-card p-6 md:p-8">
              <h3 className="text-xl font-bold mb-6">Additional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30">
                  <ShieldCheck className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Helmet Availability</h4>
                    <p className="text-sm text-muted-foreground">One certified helmet is provided free of charge for bike rentals. Extras available on request.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30">
                  <MapPin className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Pickup Location</h4>
                    <p className="text-sm text-muted-foreground">Pick up from our central garage. Airport drop/pickup available for an extra fee.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30">
                  <FileText className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Terms & Conditions</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> Valid ID required</li>
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> Security deposit applies</li>
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> Minimum age 21</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default VehicleDetail;
