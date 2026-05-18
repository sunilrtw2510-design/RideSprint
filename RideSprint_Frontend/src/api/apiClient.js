import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const adminToken = localStorage.getItem("token");
    const userToken = localStorage.getItem("userToken");
    const authToken = adminToken || userToken;

    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }

    return config;
  },
(error) => Promise.reject(error)
);

// ✅ RESPONSE INTERCEPTOR - Handle token expiration
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // If the error is 401 Unauthorized (token expired or invalid)
    if (error.response && error.response.status === 401) {
      console.error("Token expired or invalid. Logging out...");
      
      // Clear session tokens and user data
      localStorage.removeItem("token");
      localStorage.removeItem("userToken");
      localStorage.removeItem("user");
      localStorage.removeItem("tokenExpiry");
      localStorage.removeItem("sessionExpiry");
      
      // ✅ PRESERVE Remember Me data
      // Don't clear rememberMe, rememberedLoginEmail, rememberedLoginPassword
      
      // Redirect to login page
      window.location.href = "/login"; // Adjust this to your actual login route
    }
    return Promise.reject(error);
  }
);

export default apiClient;
