import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Eye, Trash2 } from "lucide-react";
import { formatDate } from "../../lib/utils";
import { toast } from "sonner";
import bookingService from "../../api/Service/BookingService";

const AdminBookings = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [bookingList, setBookingList] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [revenue, setRevenue] = useState(0);

const [totalBookings, setTotalBookings] = useState(0);

useEffect(() => {
  const fetchStats = async () => {
    try {
      const data = await bookingService.getStats();

      setRevenue(data.totalRevenue);
      setTotalBookings(data.totalBookings);

    } catch (error) {
      console.error(error);
    }
  };

  fetchStats();
}, []);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await bookingService.getBookings(); // admin = all bookings
        setBookingList(data);
      } catch (error) {
        toast.error("Failed to load bookings");
      }
    };

    fetchBookings();
  }, []);


  const getStatusText = (status) => {
    switch (status) {
      case 0: return "Pending";
      case 1: return "Confirmed";
      case 2: return "Cancelled";
      case 3: return "Completed";
      default: return "Unknown";
    }
  };

  const filteredBookings = bookingList.filter(booking => {
    const matchesSearch =
      booking.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking._id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      getStatusText(booking.Status) === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      setBookingList(bookingList.filter(b => b.id !== id));
    }
  };

  const handleConfirmBooking = async (id) => {
    if (window.confirm("Confirm this booking?")) {
      try {
        await bookingService.confirmBooking(id);
        toast.success("Booking confirmed");

        const data = await bookingService.getBookings();
        setBookingList(data);

        setSelectedBooking(null); 

      } catch (error) {
        toast.error("Confirm failed");
      }
    }
  };

  const handleCancelBooking = async (id) => {
    if (window.confirm("Cancel this booking?")) {
      try {
        await bookingService.cancelBooking(id);
        toast.success("Booking cancelled");

        // refresh list
        const data = await bookingService.getBookings();
        setBookingList(data);

        setSelectedBooking(null); 

      } catch (error) {
        toast.error("Cancel failed");
      }
    }
  };

  const handleCompleteBooking = async (id) => {
    if (window.confirm("Mark this booking as completed?")) {
      try {
        await bookingService.completeBooking(id); // API call
        toast.success("Booking completed");

        const data = await bookingService.getBookings();
        setBookingList(data);

        setSelectedBooking(null); 

      } catch (error) {
        toast.error("Complete failed");
      }
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Bookings Management</h1>
          <p className="text-muted-foreground mt-2">Track and manage all vehicle bookings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalBookings}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Confirmed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{bookingList.filter(b => getStatusText(b.Status) === 'Confirmed').length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{bookingList.filter(b => getStatusText(b.Status) === 'Pending').length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₹{revenue.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
            <Input
              placeholder="Search by name or booking ID..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Confirmed">Confirmed</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bookings Table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b">
                  <tr className="font-semibold text-muted-foreground">
                    <th className="text-center py-3 px-4">Booking ID</th>
                    <th className="text-center py-3 px-4">Customer Name</th>
                    <th className="text-center py-3 px-4">Customer Email</th>
                    <th className="text-center py-3 px-4">Vehicle</th>
                    <th className="text-center py-3 px-4">From Date</th>
                    <th className="text-center py-3 px-4">To Date</th>
                    <th className="text-center py-3 px-4">Amount</th>
                    <th className="text-center py-3 px-4">Status</th>
                    <th className="text-center py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>{filteredBookings.map((booking) => (
                  <tr key={booking._id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4 text-center font-medium">{booking._id}</td>
                    <td className="py-3 px-4 text-center font-medium">{booking.userName}</td>
                    <td className="py-3 px-4 text-center font-medium">
                      {booking.userEmail}
                    </td>
                    <td className="py-3 px-4 text-center font-medium">{booking.vehicleName}</td>
                    <td className="py-3 px-4 text-center">{formatDate(booking.FromDate)}</td>
                    <td className="py-3 px-4 text-center">{formatDate(booking.ToDate)}</td>
                    <td className="py-3 px-4 text-center font-medium">₹{booking.TotalAmount}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(getStatusText(booking.Status))}`}>
                        {getStatusText(booking.Status)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex justify-center gap-2">
                        <Button variant="outline" size="sm" className="gap-1" onClick={() => setSelectedBooking(booking)}>
                          <Eye size={16} />
                          <span className="hidden sm:inline">View</span>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        {/* View Dialog */}
        <Dialog open={!!selectedBooking} onOpenChange={(open) => !open && setSelectedBooking(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Booking Details: {selectedBooking?._id}</DialogTitle>
              <DialogDescription>Full details for this booking</DialogDescription>
            </DialogHeader>
            {selectedBooking && (
              <div className="space-y-4 text-sm mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground font-medium">Customer</span>
                    <p>{selectedBooking.userName}</p>
                    {/* <p className="text-muted-foreground text-xs">{selectedBooking.userEmail}</p> */}
                  </div>
                  <div>
                    <span className="text-muted-foreground font-medium">Status</span>
                    <p>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(getStatusText(selectedBooking.Status))}`}>
                        {getStatusText(selectedBooking.Status)}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground font-medium">Vehicle</span>
                    <p>{selectedBooking.vehicleName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground font-medium">Amount</span>
                    <p>₹{selectedBooking.TotalAmount}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground font-medium">Dates</span>
                    <p>{formatDate(selectedBooking.FromDate)} to {formatDate(selectedBooking.ToDate)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground font-medium">Posting Date</span>
                    <p>{selectedBooking.PostingDate ? formatDate(selectedBooking.PostingDate) : 'N/A'}</p>
                  </div>
                </div>
                {/* <div>
                  <span className="text-muted-foreground font-medium">Pickup Location</span>
                  <p>{selectedBooking.pickupLocation}</p>
                </div> */}
                <div className="flex gap-3 pt-4">

                  {/* Confirm */}
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => handleConfirmBooking(selectedBooking._id)}
                    disabled={selectedBooking.Status !== 0}
                  >
                    Confirm Booking
                  </Button>

                  {/* Cancel */}
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => handleCancelBooking(selectedBooking._id)}
                    disabled={
                      selectedBooking.Status === 2 || // cancelled
                      selectedBooking.Status === 3    // completed
                    }
                  >
                    Cancel Booking
                  </Button>

                  {/* Complete */}
                  <Button
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => handleCompleteBooking(selectedBooking._id)}
                    disabled={selectedBooking.Status !== 1}
                  >
                    Complete Booking
                  </Button>

                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminBookings;
