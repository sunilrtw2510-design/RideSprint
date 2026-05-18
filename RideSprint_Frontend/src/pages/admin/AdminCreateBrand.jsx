import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

// ✅ Import API function
import { createBrand, getBrandById, updateBrand } from "../../api/Service/BrandService";

const AdminCreateBrand = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const BrandName = useRef("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadBrandForEdit = async () => {
      if (!isEditMode) return;

      try {
        const res = await getBrandById(id);
        BrandName.current.value = res.data?.BrandName || "";
      } catch (err) {
        console.error(err);
        toast.error("Failed to load brand details");
      }
    };

    loadBrandForEdit();
  }, [id, isEditMode]);

  const handleCreateBrand = async () => {
    const name = BrandName.current.value.trim();
    if (!name) return toast.error("Brand name cannot be empty");

    setLoading(true);
    try {
      if (isEditMode) {
        const res = await updateBrand(id, { BrandName: name });
        if (res.status === 200) {
          toast.success("Brand updated successfully!");
          navigate("/admin/brands");
        }
      } else {
        const res = await createBrand({ BrandName: name });
        if (res.status === 201) {
          toast.success("Brand created successfully!");
          BrandName.current.value = "";
        }
      }
    } catch (err) {
      console.error(err);
      toast.error(isEditMode ? "Error updating brand!" : "Error creating brand!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{isEditMode ? "Edit Brand" : "Create Brand"}</h1>
          <p className="text-muted-foreground mt-2">
            {isEditMode ? "Update car brand details" : "Add a new car brand to your system"}
          </p>
        </div>

        <div className="max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Brand Details</CardTitle>
              <CardDescription>Enter the basic information about the brand.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Brand Name <span className="text-red-500">*</span></Label>
                <Input ref={BrandName} id="name" placeholder="e.g. BMW, Audi, Mercedes" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => window.history.back()}>Cancel</Button>
              <Button type="button" onClick={handleCreateBrand} disabled={loading}>
                {loading ? (isEditMode ? "Saving..." : "Creating...") : (isEditMode ? "Save Brand" : "Create Brand")}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminCreateBrand;