// import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit2, Search, Trash2, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { getBrands, deleteBrand } from "../../api/Service/BrandService"; // adjust path
import { toast } from "sonner"; // or your toast lib
import { formatDate } from "../../lib/utils";

const AdminManageBrands = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      const res = await getBrands();

      const formatted = res.data.map(item => ({
        id: item._id,
        name: item.BrandName,
        createdAt: item.CreationDate,
        updatedAt: item.UpdationDate
      }));

      setBrands(formatted);
    } catch (error) {
      toast.error("Failed to fetch brands");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this brand?")) return;

    try {
      await deleteBrand(id);
      toast.success("Brand deleted successfully");

      // Refresh list
      fetchBrands();

      // OR instant UI update (optional)
      // setBrands(prev => prev.filter(b => b.id !== id));

    } catch (error) {
      toast.error("Failed to delete brand");
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/brands/create/${id}`);
  };

  const filteredBrands = brands.filter(brand =>
    brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    brand.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manage Brands</h1>
            <p className="text-muted-foreground mt-2">View and manage all vehicle brands</p>
          </div>
          <Link to="/admin/brands/create">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add New Brand
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
              <div>
                <CardTitle>Brands List</CardTitle>
                <CardDescription>A list of all brands available in your system</CardDescription>
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search brands..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border overflow-x-auto">
              <table className="w-full table-fixed text-sm">
                <colgroup>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <col key={index} style={{ width: `${100 / 5}%` }} />
                  ))}
                </colgroup>
                <thead>
                  <tr className="border-b bg-muted/50 transition-colors">
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">S.No</th>
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">Brand Name</th>
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">Creation Date</th>
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">Updation Date</th>
                    <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBrands.map((item, index) => (
                    <tr key={index} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 align-middle text-center font-medium">{index + 1}</td>
                      <td className="p-4 align-middle text-center">{item.name}</td>
                      <td className="p-4 align-middle text-center">{formatDate(item.createdAt)}</td>
                      <td className="p-4 align-middle text-center">{formatDate(item.updatedAt)}</td>
                      <td className="p-4 align-middle text-center">
                        <div className="flex justify-center gap-1.5">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/50" onClick={() => handleEdit(item.id)}>
                            <Edit2 className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/50" onClick={() => handleDelete(item.id)}>
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredBrands.length === 0 && (
                    <tr>
                      <td colSpan={6} className="h-24 text-center">
                        No brands found matching your search.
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

export default AdminManageBrands;
