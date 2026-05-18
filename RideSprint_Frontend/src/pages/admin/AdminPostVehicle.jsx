import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ImagePlus, X } from "lucide-react";
import { createVehicle, getVehicleById, updateVehicle } from "../../api/Service/vehicleService";
import { getBrands } from "../../api/Service/BrandService";
import { useNavigate, useParams } from "react-router-dom";

const toSafeString = (value) => {
  if (value === null || value === undefined) return "";
  return String(value);
};

const resolveBrandId = (vehicleBrandValue, availableBrands) => {
  if (!vehicleBrandValue) return "";

  if (typeof vehicleBrandValue === "object") {
    return String(vehicleBrandValue._id || vehicleBrandValue.id || "");
  }

  const rawValue = String(vehicleBrandValue);
  if (availableBrands.length === 0) {
    return rawValue;
  }

  const idMatch = availableBrands.find((b) => String(b._id) === rawValue);
  if (idMatch) {
    return String(idMatch._id);
  }

  const nameMatch = availableBrands.find(
    (b) => String(b.BrandName || "").trim().toLowerCase() === rawValue.trim().toLowerCase()
  );

  return nameMatch ? String(nameMatch._id) : "";
};


const AdminPostVehicle = () => {
const navigate = useNavigate();
const { id } = useParams();
const isEditMode = Boolean(id);
const [loading, setLoading] = useState(false);
const [existingImages, setExistingImages] = useState([]);
const [newImages, setNewImages] = useState([]);
const [brand, setBrand] = useState("");
const [fuel, setFuel] = useState("");
const [brands, setBrands] = useState([]);
const [rawVehicleBrand, setRawVehicleBrand] = useState("");
const [formData, setFormData] = useState({
  title: "",
  price: "",
  year: "",
  seats: "",
  overview: ""
});

useEffect(() => {
  const fetchBrands = async () => {
    try {
      const res = await getBrands();
      setBrands(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load brands");
    }
  };
  fetchBrands();
}, []);

useEffect(() => {
  if (!isEditMode || !rawVehicleBrand || brands.length === 0) return;

  const normalizedBrandId = resolveBrandId(rawVehicleBrand, brands);
  if (normalizedBrandId && normalizedBrandId !== brand) {
    setBrand(normalizedBrandId);
  }
}, [isEditMode, rawVehicleBrand, brands, brand]);

useEffect(() => {
  const fetchVehicleForEdit = async () => {
    if (!isEditMode) return;

    try {
      const res = await getVehicleById(id);
      const vehicle = res.data;

      setFormData({
        title: toSafeString(vehicle?.VehiclesTitle),
        price: toSafeString(vehicle?.PricePerDay),
        year: toSafeString(vehicle?.ModelYear),
        seats: toSafeString(vehicle?.SeatingCapacity),
        overview: toSafeString(vehicle?.VehiclesOverview)
      });

      setRawVehicleBrand(vehicle?.VehiclesBrand || "");
      setBrand(resolveBrandId(vehicle?.VehiclesBrand, brands));
      setFuel(toSafeString(vehicle?.FuelType));
      const existingImageNames = [
        vehicle?.Vimage1,
        vehicle?.Vimage2,
        vehicle?.Vimage3,
        vehicle?.Vimage4,
        vehicle?.Vimage5,
      ].filter(Boolean);

      setExistingImages(existingImageNames);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load vehicle details");
    }
  };

  fetchVehicleForEdit();
}, [id, isEditMode]);

const handleInputChange = (e) => {
  const { id, value } = e.target;

  if (id === "seats") {
    const sanitized = value.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, seats: sanitized }));
    return;
  }

  setFormData(prev => ({ ...prev, [id]: value }));
};

const totalSelectedImages = existingImages.length + newImages.length;
const canAddMoreImages = totalSelectedImages < 4;

const handleImagesChange = (e) => {
  const files = Array.from(e.target.files || []);
  if (files.length === 0) return;

  const totalAfterAdd = existingImages.length + newImages.length + files.length;
  if (totalAfterAdd > 4) {
    toast.error("You can keep maximum 4 images in total.");
    e.target.value = "";
    return;
  }

  const oversized = files.find((file) => file.size > 5 * 1024 * 1024);
  if (oversized) {
    toast.error("Each image size must be 5MB or less.");
    e.target.value = "";
    return;
  }

  const imageEntries = files.map((file) => ({
    file,
    previewUrl: URL.createObjectURL(file),
  }));

  setNewImages((prev) => [...prev, ...imageEntries]);
  toast.success(`${files.length} image(s) added`);
  e.target.value = "";
};

const removeExistingImage = (index) => {
  setExistingImages((prev) => prev.filter((_, i) => i !== index));
};

const removeNewImage = (index) => {
  setNewImages((prev) => {
    const target = prev[index];
    if (target?.previewUrl) {
      URL.revokeObjectURL(target.previewUrl);
    }
    return prev.filter((_, i) => i !== index);
  });
};

useEffect(() => {
  return () => {
    newImages.forEach((img) => {
      if (img.previewUrl) {
        URL.revokeObjectURL(img.previewUrl);
      }
    });
  };
}, [newImages]);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    if (!brand || !fuel) {
      toast.error("Please select brand and fuel type");
      return;
    }

    const selectedFiles = newImages.map((img) => img.file);
    const totalImageCount = existingImages.length + selectedFiles.length;

    if (totalImageCount > 4) {
      toast.error("You can keep maximum 4 images in total.");
      return;
    }

    if (totalImageCount < 1) {
      toast.error("Please keep at least 1 vehicle image.");
      return;
    }

    if (isEditMode) {
      const payload = new FormData();
      payload.append("VehiclesTitle", formData.title);
      payload.append("VehiclesBrand", brand);
      payload.append("PricePerDay", formData.price);
      payload.append("FuelType", fuel);
      payload.append("ModelYear", formData.year);
      payload.append("SeatingCapacity", formData.seats);
      payload.append("VehiclesOverview", formData.overview);
      payload.append("retainedImages", JSON.stringify(existingImages));

      selectedFiles.forEach((file) => payload.append("images", file));

      await updateVehicle(id, payload);

      toast.success("Vehicle updated successfully!");
      navigate("/admin/vehicles");
    } else {
      const payload = new FormData();

      payload.append("VehiclesTitle", formData.title);
      payload.append("VehiclesBrand", brand);
      payload.append("PricePerDay", formData.price);
      payload.append("FuelType", fuel);
      payload.append("ModelYear", formData.year);
      payload.append("SeatingCapacity", formData.seats);
      payload.append("VehiclesOverview", formData.overview);

      selectedFiles.forEach((file) => payload.append("images", file));

      await createVehicle(payload);

      toast.success("Vehicle posted successfully!");
      navigate("/admin/vehicles");
    }

  } catch (err) {
    console.error(err);
    toast.error(isEditMode ? "Error saving vehicle!" : "Error posting vehicle!");
  } finally {
    setLoading(false);
  }
};

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{isEditMode ? "Edit Vehicle" : "Post Vehicle"}</h1>
          <p className="text-muted-foreground mt-2">
            {isEditMode ? "Update vehicle details" : "Add a new vehicle to the inventory"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Vehicle Details</CardTitle>
              <CardDescription>Fill in all the required information to post a new vehicle.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Vehicle Title <span className="text-red-500">*</span></Label>
                  <Input id="title" required placeholder="e.g. BMW Series 3" value={formData.title} onChange={handleInputChange} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="brand">Brand <span className="text-red-500">*</span></Label>
                  <Select value={brand} onValueChange={(value) => setBrand(value)}>
  <SelectTrigger>
    <SelectValue placeholder="Select Brand" />
  </SelectTrigger>
  <SelectContent>
    {brands.map((b) => (
      <SelectItem key={b._id} value={b._id}>
        {b.BrandName}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price Per Day (₹) <span className="text-red-500">*</span></Label>
                  <Input id="price" type="number" required placeholder="e.g. 5000" value={formData.price} onChange={handleInputChange} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fuel">Fuel Type <span className="text-red-500">*</span></Label>
                  <Select value={fuel} onValueChange={(value) => setFuel(value)}>
  <SelectTrigger>
    <SelectValue placeholder="Select Fuel Type" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Petrol">Petrol</SelectItem>
    <SelectItem value="Diesel">Diesel</SelectItem>
    <SelectItem value="Electric">Electric</SelectItem>
    <SelectItem value="Hybrid">Hybrid</SelectItem>
  </SelectContent>
</Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Model Year <span className="text-red-500">*</span></Label>
                  <Input id="year" type="number" required placeholder="e.g. 2024" value={formData.year} onChange={handleInputChange} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seats">Seats <span className="text-red-500">*</span></Label>
                  <Input
                    id="seats"
                    type="number"
                    min="1"
                    step="1"
                    required
                    placeholder="e.g. 5"
                    value={formData.seats}
                    onChange={handleInputChange}
                    onWheel={(e) => e.currentTarget.blur()}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Vehicle Image {!isEditMode && <span className="text-red-500">*</span>}</Label>
                <input
                  type="file"
                  id="image"
                  className="hidden"
                  accept="image/*"
                  multiple
                  onChange={handleImagesChange}
                />
                <div
                  className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-muted-foreground relative overflow-hidden"
                >
                  {totalSelectedImages > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
                      {existingImages.map((img, idx) => (
                        <div key={idx} className="relative h-28 rounded-md overflow-hidden border bg-muted">
                          <img src={`http://localhost:3000/uploads/${img}`} alt={`Vehicle preview ${idx + 1}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              removeExistingImage(idx);
                            }}
                            className="absolute top-1 right-1 rounded-full bg-black/70 text-white p-1"
                            aria-label="Remove image"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                      {newImages.map((img, idx) => (
                        <div key={`new-${idx}`} className="relative h-28 rounded-md overflow-hidden border bg-muted">
                          <img src={img.previewUrl} alt={`Vehicle preview new ${idx + 1}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              removeNewImage(idx);
                            }}
                            className="absolute top-1 right-1 rounded-full bg-black/70 text-white p-1"
                            aria-label="Remove image"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}

                      {canAddMoreImages && (
                        <button
                          type="button"
                          onClick={(ev) => {
                            ev.stopPropagation();
                            document.getElementById("image").click();
                          }}
                          className="h-28 rounded-md border-2 border-dashed flex flex-col items-center justify-center gap-1 text-muted-foreground hover:bg-muted/50"
                          aria-label="Add more images"
                        >
                          <ImagePlus className="w-5 h-5" />
                          <span className="text-xs font-medium">Add</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <>
                      <ImagePlus className="w-8 h-8 mb-2" />
                      <span className="text-sm font-medium">Add vehicle images</span>
                      <span className="text-xs mt-1">Create/Edit: min 1 image, max 4 total, each up to 5MB</span>
                      <button
                        type="button"
                        onClick={() => document.getElementById("image").click()}
                        className="mt-3 inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted/50"
                      >
                        <ImagePlus className="w-4 h-4" />
                        Add Image
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="overview">Vehicle Overview <span className="text-red-500">*</span></Label>
                <Textarea
                  id="overview"
                  required
                  placeholder="Provide a detailed description of the vehicle..."
                  className="h-32 resize-none"
                  value={formData.overview}
                  onChange={handleInputChange}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2 border-t p-6">
              <Button type="button" variant="outline" onClick={() => window.history.back()}>Cancel</Button>
              <Button type="submit" disabled={loading}>
                {loading ? (isEditMode ? "Saving..." : "Posting...") : (isEditMode ? "Save Vehicle" : "Post Vehicle")}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminPostVehicle;
