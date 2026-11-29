import axios from 'axios';
import { getToken, clearToken } from '../utils/tokenStorage';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: { Accept: 'application/json' },
});

// ---- Request interceptor: attach the JWT ----
// Note: for FormData bodies we do NOT set Content-Type ourselves. The browser adds
// "multipart/form-data; boundary=..." automatically, which is what multer expects.
axiosInstance.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---- Response interceptor: one place for error handling ----
// Every failed request rejects with a normal Error that has:
//   error.message -> text that is safe to show to the user
//   error.status  -> HTTP status (undefined if the server was unreachable)
//   error.errors  -> field errors from your backend, e.g. { email: 'Already used' }
axiosInstance.interceptors.response.use(
  (response) => response,
  (err) => {
    const status = err.response?.status;
    const data = err.response?.data;

    let message;
    if (err.code === 'ECONNABORTED') message = 'The request timed out. Please try again.';
    else if (!err.response) message = 'Cannot reach the server. Check your connection and API URL.';
    else message = data?.message || data?.error || `Request failed with status ${status}.`;

    // An expired/invalid token on a protected request: drop it and tell the app.
    if (status === 401 && getToken()) {
      clearToken();
      window.dispatchEvent(new Event('auth:unauthorized'));
    }

    const error = new Error(message);
    error.status = status;
    error.errors = data?.errors && typeof data.errors === 'object' && !Array.isArray(data.errors) ? data.errors : null;
    return Promise.reject(error);
  }
);

export default axiosInstance;
