import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000"
});

// auto attach token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.params = {
      ...config.params,
      token
    };
  }

  return config;
});

export default API;