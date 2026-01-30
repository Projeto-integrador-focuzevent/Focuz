import { api, apiUpload } from "./api";

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Berear ${token}`;
  }
  return config;
});

apiUpload.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Berear ${token}`;
  }
  return config;
});
