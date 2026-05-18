import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Search, Mail, Phone, MapPin, Shield, Trash2 } from "lucide-react";
import { getUsers, updateUserStatus } from "../../api/Service/userService";
import bookingService from "../../api/Service/BookingService";

const AdminUsers = () => {

  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [userList, setUserList] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [totalBookings, setTotalBookings] = useState(0);


useEffect(() => {
  fetchUsers();
  fetchStats();
}, []);

const fetchStats = async () => {
  try {
    const data = await bookingService.getStats();
    setTotalBookings(data.totalBookings);
  } catch (error) {
    console.error("Stats error:", error);
  }
};

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getUsers(); // axios response
      setUserList(res.data); // important
    } catch (error) {
      console.error(error);
    }
  };

  const search = searchTerm.toLowerCase();

  const filteredUsers = userList.filter(user => {
    return (
      user.FullName?.toLowerCase().includes(search) ||
      user.EmailId?.toLowerCase().includes(search)
    );
  });

const toggleStatus = async (user) => {
  try {
    const newStatus = user.status === "Active" ? "Inactive" : "Active";

    const updatedUser = await updateUserStatus(user._id, newStatus);

    setUserList(prev =>
      prev.map(u =>
        u._id === user._id ? updatedUser : u
      )
    );

  } catch (error) {
  toast({
    title: "Error",
    description: error.response?.data?.message || "Login failed",
    variant: "destructive",
  });
}
};

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'customer': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUserList(userList.filter(u => u._id !== id)); // MongoDB uses _id
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editingUser) return;
    setUserList(userList.map(u => u._id === editingUser._id ? editingUser : u));
    setEditingUser(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Users Management</h1>
          <p className="text-muted-foreground mt-2">Manage and monitor user accounts</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Users</p>
                <div className="text-3xl font-bold">{userList.length}</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Active Users</p>
                <div className="text-3xl font-bold text-green-600">{userList.filter(u => u.status === 'Active').length}</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Bookings</p>
                <div className="text-3xl font-bold">{totalBookings}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
            <Input
              placeholder="Search by name or email..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Users Table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b">
                  <tr className="font-semibold text-muted-foreground">
                    <th className="text-center py-3 px-4">S.No</th>
                    <th className="text-center py-3 px-4">Full Name</th>
                    <th className="text-center py-3 px-4">Email</th>
                    <th className="text-center py-3 px-4">Contact Number</th>
                    <th className="text-center py-3 px-4">Registration Date</th>
                    <th className="text-center py-3 px-4">Status</th>
                    <th className="text-center py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr key={user._id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 text-center font-medium">{index + 1}</td>
                      <td className="py-3 px-4 text-center font-medium">{user.FullName}</td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Mail size={16} className="text-muted-foreground" />
                          {user.EmailId}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Phone size={16} className="text-muted-foreground" />
                          {user.ContactNo}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center text-xs">{new Date(user.RegDate).toLocaleDateString("en-GB")}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs ${user.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                          }`}>
                          {user.status}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-center">
                        <Button
                          size="sm"
                          variant={user.status === "Active" ? "destructive" : "default"}
                          onClick={() => toggleStatus(user)}
                        >
                          {user.status === "Active" ? "Deactivate" : "Activate"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-muted-foreground">
                        No registered users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!editingUser} onOpenChange={(open) => !open && setEditingUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>Update user information.</DialogDescription>
          </DialogHeader>
          {editingUser && (
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input value={editingUser.FullName} onChange={(e) => setEditingUser({ ...editingUser, FullName: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={editingUser.EmailId} onChange={(e) => setEditingUser({ ...editingUser, EmailId: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Contact Number</Label>
                <Input type="tel" value={editingUser.ContactNo} onChange={(e) => setEditingUser({ ...editingUser, ContactNo: e.target.value })} required />
              </div>
              <Button type="submit" className="w-full">Save Changes</Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default AdminUsers;
