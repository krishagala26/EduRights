import api from "./axios.js";

const TOKEN_KEY = "edurights_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// Attach JWT to every request if present
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const unwrap = async (promise) => {
  try {
    const res = await promise;
    return res.data;
  } catch (err) {
    const message =
      err?.response?.data?.message || err?.message || "Request failed";
    throw new Error(message);
  }
};

export const authApi = {
  register: (body) => unwrap(api.post("/auth/register", body)),
  login: (body) => unwrap(api.post("/auth/login", body)),
  me: () => unwrap(api.get("/auth/me")),
  updateProfile: (body) => unwrap(api.put("/auth/profile", body)),
};