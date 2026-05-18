import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Car, Calendar, Users, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { getUsers } from "../../api/Service/userService";
import { getVehicles } from "../../api/Service/vehicleService";
import { getBrands  } from "../../api/Service/BrandService";
import bookingService from "../../api/Service/BookingService";
import { formatDate } from "../../lib/utils";



const AdminDashboard = () => {

  const [stats, setStats] = useState({
    users: 0,
    vehicles: 0,
    bookings: 0,
    brands: 0,
  });

  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [usersRes, vehiclesRes, brandsRes, bookingsRes] = await Promise.all([
        getUsers(),
        getVehicles(),
        getBrands(), // ✅ fixed
        bookingService.getBookings()
      ]);

      setStats({
        users: usersRes.data.length,
        vehicles: vehiclesRes.data.length,
        brands: brandsRes.data.length,
        bookings: bookingsRes.length,
      });

      const latestBookings = bookingsRes
        .filter((b) => {
          // Get today's date and yesterday's date (midnight to midnight)
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          
          const yesterday = new Date(today);
          yesterday.setDate(yesterday.getDate() - 1);
          
          // Get the booking's FromDate
          const bookingDate = new Date(b.FromDate);
          bookingDate.setHours(0, 0, 0, 0);
          
          // Return true if booking is NOT from yesterday
          return bookingDate.getTime() !== yesterday.getTime();
        })
        .slice(-5)
        .reverse()
        .map((b) => ({
          id: b._id,
          user: b.userName,
          vehicle: b.vehicleName,
          fromDate: formatDate(b.FromDate),
          toDate: formatDate(b.ToDate),
          status:
            b.Status === 0
              ? "Pending"
              : b.Status === 1
              ? "Confirmed"
              : b.Status === 2
              ? "Cancelled"
              : "Completed",
        }));

      setRecentBookings(latestBookings);

    } catch (error) {
      console.error(error);
    }
  };

// Helper to get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

 const statsData = [
  { title: "Total Users", value: stats.users, icon: Users, color: "bg-purple-500" },
  { title: "Total Vehicles", value: stats.vehicles, icon: Car, color: "bg-blue-500" },
  { title: "Total Bookings", value: stats.bookings, icon: Calendar, color: "bg-green-500" },
  { title: "Total Brands", value: stats.brands, icon: TrendingUp, color: "bg-orange-500" }
];


  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome back! Here's your admin overview.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <div className={`${stat.color} p-2 rounded-lg text-white`}>
                    <Icon size={20} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-2">+5% from last month</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Bookings Overview</CardTitle>
              <CardDescription>Monthly booking trend</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="bookings" stroke="#3b82f6" name="Bookings" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>Monthly revenue trend</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="revenue" fill="#10b981" name="Revenue (₹)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div> */}

        {/* Recent Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Bookings</CardTitle>
              <CardDescription>Your 5 most recent bookings</CardDescription>
            </div>
            <Link to="/admin/bookings">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr className="text-sm font-semibold text-muted-foreground">
                    <th className="text-center py-3 px-4">ID</th>
                    <th className="text-center py-3 px-4">User</th>
                    <th className="text-center py-3 px-4">Vehicle</th>
                    <th className="text-center py-3 px-4">From Date</th>
                    <th className="text-center py-3 px-4">To Date</th>
                    <th className="text-center py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 text-center text-sm">{booking.id}</td>
                      <td className="py-3 px-4 text-center text-sm">{booking.user}</td>
                      <td className="py-3 px-4 text-center text-sm">{booking.vehicle}</td>
                      <td className="py-3 px-4 text-center text-sm">{booking.fromDate}</td>
                      <td className="py-3 px-4 text-center text-sm">{booking.toDate}</td>
                      <td className="py-3 px-4 text-center text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
