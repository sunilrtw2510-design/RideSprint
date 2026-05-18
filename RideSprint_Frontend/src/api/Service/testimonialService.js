import apiClient from "../apiClient";

const testimonialService = {
  
  createTestimonial: async (data) => {
    const res = await apiClient.post("/testimonials", data);
    return res.data;
  },

  getTestimonials: async () => {
    const res = await apiClient.get("/testimonials");
    return res.data;
  },

  getTestimonialById: async (id) => {
    const res = await apiClient.get(`/testimonials/${id}`);
    return res.data;
  },

  updateTestimonial: async (id, data) => {
    const res = await apiClient.put(`/testimonials/${id}`, data);
    return res.data;
  },

  deleteTestimonial: async (id) => {
    const res = await apiClient.delete(`/testimonials/${id}`);
    return res.data;
  },

  updateTestimonialStatus: async (id, status) => {
    const res = await apiClient.put(`/testimonials/${id}`, { status });
    return res.data;
  }
};

export default testimonialService;
