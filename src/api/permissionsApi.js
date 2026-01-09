import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5294/api" 
});

export const permissionsApi = {
  getAll: () => api.get("/permissions"),

  requestPermission: (data) =>
    api.post("/permissions/request", data),

  modifyPermission: (data) =>
    api.put("/permissions/modify", data),
};