import apiClient from "../apiClient";

const contactInfoService = {

  // ==========================
  // CREATE CONTACT INFO
  // ==========================
  createContactInfo: async (data) => {
    const res = await apiClient.post("/contactinfos", data);
    return res.data;
  },

  // ==========================
  // GET ALL CONTACT INFO
  // ==========================
  getContactInfos: async () => {
    const res = await apiClient.get("/contactinfos");
    return res.data;
  },

  // ==========================
  // GET SINGLE CONTACT INFO
  // ==========================
  getContactInfoById: async (id) => {
    const res = await apiClient.get(`/contactinfos/${id}`);
    return res.data;
  },

  // ==========================
  // UPDATE CONTACT INFO
  // ==========================
  updateContactInfo: async (id, data) => {
    const res = await apiClient.put(`/contactinfos/${id}`, data);
    return res.data;
  },

  // ==========================
  // DELETE CONTACT INFO
  // ==========================
  deleteContactInfo: async (id) => {
    const res = await apiClient.delete(`/contactinfos/${id}`);
    return res.data;
  },

};

export default contactInfoService;