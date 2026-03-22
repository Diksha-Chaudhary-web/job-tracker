import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

function getStoredUser() {
  try {
    const storedUser = localStorage.getItem("jobTrackerUser");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    localStorage.removeItem("jobTrackerUser");
    return null;
  }
}

// Attach the JWT token automatically if the user is logged in.
api.interceptors.request.use((config) => {
  const parsedUser = getStoredUser();

  if (parsedUser?.token) {
    config.headers.Authorization = `Bearer ${parsedUser.token}`;
  }

  return config;
});

export default api;
