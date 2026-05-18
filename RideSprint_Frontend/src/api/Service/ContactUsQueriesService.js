import apiClient from "../apiClient";

const contactQueryService = {

  createContactQuery: async (data) => {
    const res = await apiClient.post("/contactqueries", data); // ✅ FIX
    return res.data;
  },

  getContactQueries: async () => {
    const res = await apiClient.get("/contactqueries"); // ✅ FIX
    return res.data;
  },

  getContactQueryById: async (id) => {
    const res = await apiClient.get(`/contactqueries/${id}`); // ✅ FIX
    return res.data;
  },

  updateContactQuery: async (id, data) => {
    const res = await apiClient.put(`/contactqueries/${id}`, data); // ✅ FIX
    return res.data;
  },

  deleteContactQuery: async (id) => {
    const res = await apiClient.delete(`/contactqueries/${id}`); // ✅ FIX
    return res.data;
  },
};

export default contactQueryService;