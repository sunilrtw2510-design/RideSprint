import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { MapPin, Phone, Mail } from "lucide-react";
import contactInfoService from "../../api/Service/ContactInfoService";

const AdminContactInfo = () => {

  const [loading, setLoading] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    Address: "",
    EmailId: "",
    ContactNo: ""
  });

  const [contactId, setContactId] = useState(null);

  const fetchContactInfo = async () => {
    try {
      const data = await contactInfoService.getContactInfos();

      if (data.length > 0) {
        setContactInfo(data[0]);
        setContactId(data[0]._id); // important for update
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;

    setContactInfo((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (contactId) {
        // UPDATE
        await contactInfoService.updateContactInfo(contactId, contactInfo);
        toast.success("Contact info updated successfully");
      } else {
        // CREATE
        const res = await contactInfoService.createContactInfo(contactInfo);
        setContactId(res._id);
        toast.success("Contact info created successfully");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Update Contact Info</h1>
          <p className="text-muted-foreground mt-2">Manage your business contact details displayed on the website</p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Contact Details</CardTitle>
              <CardDescription>This information will be visible to users on the Contact Us page.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="address" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="Address"
                  value={contactInfo.Address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="ContactNo"
                  value={contactInfo.ContactNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="EmailId"
                  value={contactInfo.EmailId}
                  onChange={handleChange}
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end border-t p-6">
              <Button type="submit" disabled={loading}>
                {loading ? "Updating..." : "Update Info"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminContactInfo;
