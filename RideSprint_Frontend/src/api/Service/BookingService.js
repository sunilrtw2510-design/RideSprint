import apiClient from "../apiClient";

const bookingService = {
  
  createBooking: async (data) => {
    const res = await apiClient.post("/bookings", data);
    return res.data;
  },

  getBookings: async (email) => {
    const url = email ? `/bookings?email=${email}` : `/bookings`;
    const res = await apiClient.get(url);
    return res.data;
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem("user"));
  },

  getBookingById: async (id) => {
    const res = await apiClient.get(`/bookings/${id}`);
    return res.data;
  },

  updateBooking: async (id, data) => {
    const res = await apiClient.put(`/bookings/${id}`, data);
    return res.data;
  },

  deleteBooking: async (id) => {
    const res = await apiClient.delete(`/bookings/${id}`);
    return res.data;
  },

  cancelBooking: async (id) => {
    const res = await apiClient.put(`/bookings/cancel/${id}`);
    return res.data;
  },

  confirmBooking: async (id) => {
    const res = await apiClient.put(`/bookings/confirm/${id}`);
    return res.data;
  },

  completeBooking: async (id) => {
    const res = await apiClient.put(`/bookings/complete/${id}`);
    return res.data;
  },

  checkBookingStatus: async (email, vehicleId) => {
    const params = { vehicleId };
    if (email) {
      params.userEmail = email;
    }

    const res = await apiClient.get("/bookings/check", {
      params,
    });
    return res.data;
  },

  getStats: async () => {
  const res = await apiClient.get("/bookings/stats"); // ✅ correct
  return res.data;
},
};

export default bookingService;