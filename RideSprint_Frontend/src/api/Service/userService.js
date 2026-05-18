import apiClient from "../apiClient";

// ==========================
// GET ALL USERS
// ==========================
export const getUsers = () => {
  return apiClient.get("/users");
};

// ==========================
// GET USER BY ID
// ==========================
export const getUserById = (id) => {
  return apiClient.get(`/users/${id}`);
};

// ==========================
// CREATE / REGISTER USER
// ==========================
export const createUser = (data) => {
  return apiClient.post("/users", data);
};

// ==========================
// UPDATE USER
// ==========================
export const updateUser = (id, data) => {
  return apiClient.put(`/users/${id}`, data);
};

// ==========================
// DELETE USER
// ==========================
export const deleteUser = (id) => {
  return apiClient.delete(`/users/${id}`);
};

// ==========================
// LOGIN USER
// ==========================
export const loginUser = (data) => {
  return apiClient.post("/users/login", data);
};

// ==========================
// RESET PASSWORD
// ==========================
export const resetPassword = (data) => {
  return apiClient.post("/users/resetpassword", data);
};

// ==========================
// UPDATE USER STATUS (Active/Inactive)
// ==========================
export const updateUserStatus = async (id, status) => {
  const res = await apiClient.put(`/users/${id}`, { status });
  return res.data;
};