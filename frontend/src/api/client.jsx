import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

//Attach token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})

// Global error handler for responses
api.interceptors.response.use((response) => response, (error) => {
  const status = error?.response.status;

  // If backend says "unauthorized", force logout
  if (status == 401) {
    localStorage.removeItem("authToken");
     window.location.href = "/login";
  }
   return Promise.reject(error);
})

export default api;