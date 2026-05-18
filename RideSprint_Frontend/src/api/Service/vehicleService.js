import apiClient from "../apiClient";

// ==========================
// GET ALL VEHICLES
// ==========================
export const getVehicles = () => {
  return apiClient.get("/vehicles");
};

// ==========================
// GET VEHICLE BY ID
// ==========================
export const getVehicleById = (id) => {
  return apiClient.get(`/vehicles/${id}`);
};

// ==========================
// CREATE VEHICLE
// ==========================
export const createVehicle = (data) => {
  return apiClient.post("/vehicles", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// ==========================
// UPDATE VEHICLE
// ==========================
export const updateVehicle = (id, data) => {
  const isFormData = typeof FormData !== "undefined" && data instanceof FormData;

  return apiClient.put(
    `/vehicles/${id}`,
    data,
    isFormData
      ? {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      : undefined
  );
};

// ==========================
// DELETE VEHICLE
// ==========================
export const deleteVehicle = (id) => {
  return apiClient.delete(`/vehicles/${id}`);
};