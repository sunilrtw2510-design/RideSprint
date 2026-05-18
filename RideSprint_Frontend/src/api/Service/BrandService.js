import apiClient from "../apiClient"; // tumhara axios instance

// GET all brands
export const getBrands = () => {
  return apiClient.get("/brands");
};

// GET brand by ID
export const getBrandById = (id) => {
  return apiClient.get(`/brands/${id}`);
};

// CREATE brand
export const createBrand = (data) => {
  return apiClient.post("/brands", data);
};

// UPDATE brand
export const updateBrand = (id, data) => {
  return apiClient.put(`/brands/${id}`, data);
};

// DELETE brand
export const deleteBrand = (id) => {
  return apiClient.delete(`/brands/${id}`);
};