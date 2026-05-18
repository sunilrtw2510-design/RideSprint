import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Search, PlusCircle } from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "../../lib/utils";
import testimonialService from "../../api/Service/testimonialService";

const AdminTestimonials = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ UserName: "", UserEmail: "", Testimonial: "" });
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const data = await testimonialService.getTestimonials();
      setTestimonials(data);
    } catch (error) {
      toast.error("Failed to fetch testimonials");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 1 ? 0 : 1;
    if (window.confirm(`Are you sure you want to change this testimonial's status?`)) {
      try {
        await testimonialService.updateTestimonialStatus(id, newStatus);
        toast.success(`Testimonial ${newStatus === 1 ? 'activated' : 'deactivated'}`);
        fetchTestimonials();
      } catch (error) {
        toast.error("Failed to update testimonial");
        console.error(error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await testimonialService.deleteTestimonial(id);
        toast.success("Testimonial deleted");
        fetchTestimonials();
      } catch (error) {
        toast.error("Failed to delete testimonial");
        console.error(error);
      }
    }
  };

  const handleAddTestimonial = async (e) => {
    e.preventDefault();
    
    if (!formData.UserName.trim() || !formData.UserEmail.trim() || !formData.Testimonial.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      await testimonialService.createTestimonial({
        UserName: formData.UserName,
        UserEmail: formData.UserEmail,
        Testimonial: formData.Testimonial,
        status: 1
      });

      setFormData({ UserName: "", UserEmail: "", Testimonial: "" });
      setDialogOpen(false);
      toast.success("Testimonial added successfully!");
      fetchTestimonials();
    } catch (error) {
      toast.error("Failed to add testimonial");
      console.error(error);
    }
  };

  const filtered = testimonials.filter(t => 
    t.UserName?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.UserEmail?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.Testimonial?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-screen">
          <p className="text-lg text-muted-foreground">Loading testimonials...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manage Testimonials</h1>
            <p className="text-muted-foreground mt-2">Approve or remove user testimonials</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="gap-2">
            <PlusCircle size={16} />
            Post New Testimonial
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <CardTitle>Testimonials List</CardTitle>
                <CardDescription>Review what users are saying</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search testimonials..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="h-12 px-4 text-center font-medium">No.</th>
                    <th className="h-12 px-4 text-center font-medium">User Name</th>
                    <th className="h-12 px-4 text-center font-medium">Email</th>
                    <th className="h-12 px-4 text-center font-medium">Testimonial</th>
                    <th className="h-12 px-4 text-center font-medium">Date</th>
                    <th className="h-12 px-4 text-center font-medium">Status</th>
                    <th className="h-12 px-4 text-center font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((testimonial, index) => (
                    <tr key={testimonial._id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 text-center font-medium">{index + 1}</td>
                      <td className="p-4 text-center font-medium">{testimonial.UserName}</td>
                      <td className="p-4 text-center text-muted-foreground">{testimonial.UserEmail}</td>
                      <td className="p-4 text-center text-muted-foreground max-w-xs break-words whitespace-normal">{testimonial.Testimonial}</td>
                      <td className="p-4 text-center">{formatDate(testimonial.PostingDate)}</td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs ${
                          testimonial.status === 1
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {testimonial.status === 1 ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-2">
                          <Button
                            size="sm"
                            variant={testimonial.status === 1 ? "destructive" : "default"}
                            onClick={() => handleToggleStatus(testimonial._id, testimonial.status)}
                          >
                            {testimonial.status === 1 ? "Deactivate" : "Activate"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-muted-foreground">
                        No testimonials found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Post New Testimonial</DialogTitle>
              <DialogDescription>Add a new testimonial to the system</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddTestimonial} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">User Name</label>
                <Input
                  placeholder="Enter user name"
                  value={formData.UserName}
                  onChange={(e) => setFormData({ ...formData, UserName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={formData.UserEmail}
                  onChange={(e) => setFormData({ ...formData, UserEmail: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Testimonial</label>
                <Textarea
                  placeholder="Enter testimonial message"
                  value={formData.Testimonial}
                  onChange={(e) => setFormData({ ...formData, Testimonial: e.target.value })}
                  required
                  rows={4}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  Add Testimonial
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminTestimonials;
