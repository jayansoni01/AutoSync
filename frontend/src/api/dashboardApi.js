import api from "./axiosConfig";

export const getDashboardStats = () => {
    return api.get("/dashboard/stats");
};

export const getExpiryReminders = () => {
    return api.get("/dashboard/reminders");
};