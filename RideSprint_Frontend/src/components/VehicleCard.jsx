import { Button } from "@/components/ui/button";
import { Fuel } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { getVehicles } from "../api/Service/vehicleService";

const VehicleCard = ({ vehicle, index = 0 }) => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = getVehicles();
    setCurrentUser(user);
  }, []);

  const handleDetailsClick = () => {
    navigate(`/vehicle/${vehicle._id}`); // ✅ FIXED
  };
// console.log(vehicle);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass-card overflow-hidden group hover:shadow-xl transition-shadow duration-300"
    >
      {/* IMAGE */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={`http://localhost:3000/uploads/${vehicle.Vimage1}`}
          alt={vehicle.VehiclesTitle}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-semibold text-lg">
            {vehicle.VehiclesTitle} {/* ✅ FIXED */}
          </h3>

          <span className="text-sm font-semibold text-primary">
            {vehicle.VehiclesBrand?.BrandName || "Brand"} {/* ✅ populate */}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Fuel className="w-3.5 h-3.5" /> {vehicle.FuelType || "Petrol"}
          </span>

          <span className="text-right">
            <span className="font-medium">Model:</span>{" "}
            {vehicle.ModelYear || "N/A"}
          </span>

          <span>
            <span className="font-medium">Seats:</span>{" "}
            {vehicle.SeatingCapacity}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-heading font-bold text-primary">
              ₹{vehicle.PricePerDay} {/* ✅ FIXED */}
            </span>
            <span className="text-sm text-muted-foreground">/day</span>
          </div>

          <Button size="sm" onClick={handleDetailsClick}>
            More Details
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default VehicleCard;