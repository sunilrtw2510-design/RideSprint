import car1 from "../../assets/car1.avif";
import car2 from "../../assets/car2.avif";
import car3 from "../../assets/car3.webp";
import car4 from "../../assets/car5.avif";
import car5 from "../../assets/car6.avif";
import bike1 from "../../assets/bike2.jpg";
import bike2 from "../../assets/bike3.png"; 
import bike3 from "../../assets/bike4.jpg"; 

import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Trash2, Search, Link as LinkIcon, Image as ImageIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { getVehicles, deleteVehicle, updateVehicle } from "../../api/Service/vehicleService";
import { useNavigate } from "react-router-dom";

const AdminVehicles = () => {
const navigate = useNavigate();
const [searchTerm, setSearchTerm] = useState("");
const [dialogOpen, setDialogOpen] = useState(false);
const [editingVehicleId, setEditingVehicleId] = useState(null);

const [vehicleList, setVehicleList] = useState([]);
const [loading, setLoading] = useState(true);

const form = useForm({
  defaultValues: {
    title: "",
    brand: "",
    price: "",
    fuel: "",
    year: "",
    seats: "",
    overview: "",
    image: ""
  }
});

useEffect(() => {
  fetchVehicles();
}, []);

const fetchVehicles = async () => {
  try {
    const res = await getVehicles();

    const formatted = res.data.map(item => ({
      id: item._id,
      title: item.VehiclesTitle,
      brand: item.VehiclesBrand?.BrandName || "N/A", // populated
      price: item.PricePerDay,
      fuel: item.FuelType,
      year: item.ModelYear,
      seats: item.SeatingCapacity,
      overview: item.VehiclesOverview,
      image: item.Vimage1
        ? `http://localhost:3000/uploads/${item.Vimage1}`
        : null
    }));

    setVehicleList(formatted);
  } catch (err) {
    toast.error("Failed to fetch vehicles");
  } finally {
    setLoading(false);
  }
};

  const filteredVehicles = vehicleList.filter(v =>
    v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const onSubmit = async (data) => {
  try {
    await updateVehicle(editingVehicleId, {
      VehiclesTitle: data.title,
      PricePerDay: Number(data.price),
      FuelType: data.fuel,
      ModelYear: Number(data.year),
      SeatingCapacity: Number(data.seats),
      VehiclesOverview: data.overview
    });

    toast.success("Vehicle updated!");

    fetchVehicles(); // refresh

    setDialogOpen(false);
  } catch (err) {
    toast.error("Update failed");
  }
};

  const handleEdit = (vehicle) => {
    navigate(`/admin/vehicles/edit/${vehicle.id}`);
  };

  const onOpenChange = (open) => {
    setDialogOpen(open);
    if (!open) {
      setEditingVehicleId(null);
    }
  };

  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this vehicle?")) return;

  try {
    await deleteVehicle(id);

    // fast UI update
    setVehicleList(prev => prev.filter(v => v.id !== id));

    toast.success("Vehicle deleted!");
  } catch (error) {
    toast.error("Delete failed");
  }
};

  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  if (loading) {
    return <div>Loading vehicles...</div>;
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Manage Vehicles</h1>
            <p className="text-muted-foreground mt-2">Manage your fleet of vehicles</p>
          </div>
          <Link to="/admin/vehicles/create">
            <Button className="gap-2">
              <LinkIcon size={16} />
              Post New Vehicle
            </Button>
          </Link>

          {/* <Dialog open={dialogOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Vehicle</DialogTitle>
                <DialogDescription>Update vehicle details</DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="title" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl><Input placeholder="BMW Series 3" required {...field} /></FormControl>
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="brand" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Brand</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="bmw">BMW</SelectItem>
                            <SelectItem value="audi">Audi</SelectItem>
                            <SelectItem value="mercedes">Mercedes</SelectItem>
                            <SelectItem value="tesla">Tesla</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="price" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Price Per Day (₹)</FormLabel>
                        <FormControl><Input type="number" required {...field} /></FormControl>
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="fuel" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fuel Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="petrol">Petrol</SelectItem>
                            <SelectItem value="diesel">Diesel</SelectItem>
                            <SelectItem value="electric">Electric</SelectItem>
                            <SelectItem value="hybrid">Hybrid</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="year" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Model Year</FormLabel>
                        <FormControl><Input type="number" required {...field} /></FormControl>
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="seats" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Seats</FormLabel>
                        <FormControl><Input type="number" required {...field} /></FormControl>
                      </FormItem>
                    )} />
                  </div>

                  <FormField control={form.control} name="image" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image URL</FormLabel>
                      <FormControl><Input placeholder="https://..." {...field} /></FormControl>
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="overview" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Overview</FormLabel>
                      <FormControl><Textarea className="h-24 resize-none" {...field} /></FormControl>
                    </FormItem>
                  )} />

                  <Button type="submit" className="w-full">Save Changes</Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog> */}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
          <Input
            placeholder="Search vehicles by title or brand..."
            className="pl-10 max-w-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Vehicles Table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="text-sm font-semibold text-muted-foreground">
                    <th className="text-center py-3 px-4">Image</th>
                    <th className="text-center py-3 px-4">Title</th>
                    <th className="text-center py-3 px-4">Brand</th>
                    <th className="text-center py-3 px-4">Price/Day</th>
                    <th className="text-center py-3 px-4">Fuel</th>
                    <th className="text-center py-3 px-4">Year</th>
                    <th className="text-center py-3 px-4">Seats</th>
                    <th className="text-center py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="py-2 px-4 text-center">
                        <div className="w-12 h-12 rounded overflow-hidden bg-muted flex items-center justify-center mx-auto">
                          {vehicle.image ? (
                            <img src={vehicle.image} alt={vehicle.title} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="text-muted-foreground" size={20} />
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center text-sm font-medium">{vehicle.title}</td>
                      <td className="py-3 px-4 text-center text-sm font-medium uppercase">{vehicle.brand}</td>
                      <td className="py-3 px-4 text-center text-sm font-medium">₹{vehicle.price}</td>
                      <td className="py-3 px-4 text-center text-sm capitalize">{vehicle.fuel}</td>
                      <td className="py-3 px-4 text-center text-sm">{vehicle.year}</td>
                      <td className="py-3 px-4 text-center text-sm">{vehicle.seats}</td>
                      <td className="py-3 px-4 text-center text-sm">
                        <div className="flex justify-center gap-2">
                          <Button variant="ghost" size="icon" className="text-blue-500 hover:text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/50" onClick={() => handleEdit(vehicle)}>
                            <Edit size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-500 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/50"
                            onClick={() => handleDelete(vehicle.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredVehicles.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-muted-foreground">
                        No vehicles found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminVehicles;
