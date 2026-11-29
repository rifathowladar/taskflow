import axiosInstance from './axiosInstance';
import { ENDPOINTS } from './endpoints';

// Expected: { name, email, password }
export const register = (payload) => axiosInstance.post(ENDPOINTS.auth.register, payload).then((r) => r.data);

// Expected: { email, password } -> response should include a token (and ideally the user)
export const login = (payload) => axiosInstance.post(ENDPOINTS.auth.login, payload).then((r) => r.data);

export const forgotPassword = (email) =>
  axiosInstance.post(ENDPOINTS.auth.forgotPassword, { email }).then((r) => r.data);

// Expected: { token, password }
export const resetPassword = (payload) =>
  axiosInstance.post(ENDPOINTS.auth.resetPassword, payload).then((r) => r.data);

export const getMe = () => axiosInstance.get(ENDPOINTS.auth.me).then((r) => r.data);

export const logout = () => axiosInstance.post(ENDPOINTS.auth.logout).then((r) => r.data);
