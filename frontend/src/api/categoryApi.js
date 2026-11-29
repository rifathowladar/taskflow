import axiosInstance from './axiosInstance';
import { ENDPOINTS } from './endpoints';

// Category fields: name, description, color (hex), icon (string key, optional)
export const getCategories = () => axiosInstance.get(ENDPOINTS.categories.base).then((r) => r.data);
export const getCategory = (id) => axiosInstance.get(ENDPOINTS.categories.byId(id)).then((r) => r.data);
export const createCategory = (values) => axiosInstance.post(ENDPOINTS.categories.base, values).then((r) => r.data);
export const updateCategory = (id, values) =>
  axiosInstance.put(ENDPOINTS.categories.byId(id), values).then((r) => r.data);
export const deleteCategory = (id) => axiosInstance.delete(ENDPOINTS.categories.byId(id)).then((r) => r.data);
