import apiClient from "../apiClient";

const pageService = {

  createPage: async (data) => {
    const res = await apiClient.post("/pages", data);
    return res.data;
  },

  getPages: async () => {
    const res = await apiClient.get("/pages");
    return res.data;
  },

  getPageById: async (id) => {
    const res = await apiClient.get(`/pages/${id}`);
    return res.data;
  },

  // ✅ ADD THIS
  getPageByName: async (pageName) => {
    const res = await apiClient.get(`/pages/name/${pageName}`);
    return res.data;
  },

  updatePage: async (id, data) => {
    const res = await apiClient.put(`/pages/${id}`, data);
    return res.data;
  },

  deletePage: async (id) => {
    const res = await apiClient.delete(`/pages/${id}`);
    return res.data;
  }

};

export default pageService;