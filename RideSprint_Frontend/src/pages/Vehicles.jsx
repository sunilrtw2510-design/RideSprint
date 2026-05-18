import Layout from "@/components/Layout";
import VehicleCard from "@/components/VehicleCard";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { getVehicles } from "../api/Service/vehicleService";

const typeFilters = ["All", "Cars", "Bikes"];

const Vehicles = () => {
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [vehicleList, setVehicleList] = useState([]);

  // ✅ API CALL
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const res = await getVehicles();
        console.log("API DATA:", res.data);

        setVehicleList(res.data);
      } catch (error) {
        console.error("API ERROR:", error);
      }
    };

    fetchVehicles();
  }, []);

  // ✅ FILTER LOGIC (backend fields ke according)
  const filtered = vehicleList.filter((v) => {
    // TYPE LOGIC (SeatingCapacity se)
    const matchType =
      typeFilter === "All" ||
      (typeFilter === "Cars"
        ? v.SeatingCapacity > 2
        : v.SeatingCapacity <= 2);

    // SEARCH LOGIC
    const matchSearch =
      v.VehiclesTitle?.toLowerCase().includes(search.toLowerCase());

    return matchType && matchSearch;
  });

  return (
    <Layout>
      <section className="py-16 bg-muted/50 min-h-screen">
        <div className="section-container">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-3">
              Our <span className="text-primary">Fleet</span>
            </h1>
            <p className="text-muted-foreground">
              Find your perfect ride from our premium collection.
            </p>
          </motion.div>

          {/* SEARCH + FILTER */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search vehicles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-2">
              {typeFilters.map((f) => (
                <button
                  key={f}
                  onClick={() => setTypeFilter(f)}
                  className={cn(
                    "px-5 py-2 rounded-lg text-sm font-medium transition-colors",
                    typeFilter === f
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:bg-muted border border-border"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* VEHICLES */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-lg">No vehicles found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((v, i) => (
                <VehicleCard key={v._id} vehicle={v} index={i} />
              ))}
            </div>
          )}

        </div>
      </section>
    </Layout>
  );
};

export default Vehicles;