import apiClient from "../apiClient";

const adminService = {

    loginAdmin: async (data) => {
        const res = await apiClient.post("/admins/login", data);
        return res.data;
    },

    createAdmin: async (data) => {
        const res = await apiClient.post("/admins", data);
        return res.data;
    },

    getAdmins: async () => {
        const res = await apiClient.get("/admins");
        return res.data;
    },

    getAdminById: async (id) => {
        const res = await apiClient.get(`/admins/${id}`);
        return res.data;
    },

    updateAdmin: async (id, data) => {
        const res = await apiClient.put(`/admins/${id}`, data);
        return res.data;
    },

    deleteAdmin: async (id) => {
        const res = await apiClient.delete(`/admins/${id}`);
        return res.data;
    },

    changePassword: async (data) => {
        const token = localStorage.getItem("token");
        const res = await apiClient.post("/admins/change-password", data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    }

};

export default adminService;