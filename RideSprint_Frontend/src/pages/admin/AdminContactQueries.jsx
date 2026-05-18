import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import contactQueryService from "../../api/Service/ContactUsQueriesService";
import { formatDate } from "../../lib/utils";

const AdminContactQueries = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [queries, setQueries] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchQueries();
}, []);

const fetchQueries = async () => {
  try {
    const data = await contactQueryService.getContactQueries();

    // Backend data ko format karo
    const formatted = data.map((item) => ({
      id: item._id,
      name: item.name,
      email: item.EmailId,
      phone: item.ContactNumber,
      message: item.Message,
      date: formatDate(item.PostingDate),
    }));

    setQueries(formatted);
  } catch (error) {
    console.error(error);
    toast.error("Failed to fetch queries");
  } finally {
    setLoading(false);
  }
};

const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this query?")) return;

  try {
    await contactQueryService.deleteContactQuery(id);

    toast.success("Query deleted successfully");

    // Refresh list
    fetchQueries();

    // OR instant update
    // setQueries(prev => prev.filter(q => q.id !== id));

  } catch (error) {
    toast.error("Failed to delete query");
  }
};

  const filtered = queries.filter(q => 
    q.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    q.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Contact Us Queries</h1>
          <p className="text-muted-foreground mt-2">Manage incoming messages from users</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <CardTitle>Queries List</CardTitle>
                <CardDescription>Messages from contact form</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name or email..."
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
                    <th className="h-12 px-4 text-center font-medium">Name</th>
                    <th className="h-12 px-4 text-center font-medium">Email</th>
                    <th className="h-12 px-4 text-center font-medium">Phone</th>
                    <th className="h-12 px-4 text-center font-medium">Message Preview</th>
                    <th className="h-12 px-4 text-center font-medium">Date</th>
                    <th className="h-12 px-4 text-center font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((query) => (
                    <tr key={query.id} className="border-b transition-colors hover:bg-muted/50">
                      <td className="p-4 text-center font-medium">{query.name}</td>
                      <td className="p-4 text-center">{query.email}</td>
                      <td className="p-4 text-center">{query.phone}</td>
                      <td className="p-4 text-center text-muted-foreground truncate">{query.message}</td>
                      <td className="p-4 text-center">{query.date}</td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-2">
                          <Button variant="ghost" size="icon" onClick={() => setSelectedQuery(query)} className="text-blue-500 hover:bg-blue-50">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(query.id)} className="text-red-500 hover:bg-red-50">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-muted-foreground">
                        No queries found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Dialog open={!!selectedQuery} onOpenChange={() => setSelectedQuery(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Message from {selectedQuery?.name}</DialogTitle>
              <DialogDescription>{selectedQuery?.email} • {selectedQuery?.date}</DialogDescription>
            </DialogHeader>
            <div className="mt-4 p-4 bg-muted rounded-md text-sm whitespace-pre-wrap">
              {selectedQuery?.message}
            </div>
            <div className="mt-4 flex justify-end">
              <Button onClick={() => setSelectedQuery(null)}>Close</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminContactQueries;
