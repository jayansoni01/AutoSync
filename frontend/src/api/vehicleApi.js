import api from "./axiosConfig";

export const getVehicles = () => {
    return api.get("/vehicles");
};

export const getVehicleById = (id) => {
    return api.get(`/vehicles/${id}`);
};

export const addVehicle = (vehicle) => {
    return api.post("/vehicles", vehicle);
};

export const updateVehicle = (id, vehicle) => {
    return api.put(`/vehicles/${id}`, vehicle);
};

export const deleteVehicle = (id) => {
    return api.delete(`/vehicles/${id}`);
};