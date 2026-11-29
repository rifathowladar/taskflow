import axiosInstance from './axiosInstance';
import { ENDPOINTS } from './endpoints';
import { toFormData } from './formData';

// Task fields sent to the backend:
//   title, description, category (category id), priority (low|medium|high),
//   status (pending|in-progress|completed), dueDate (YYYY-MM-DD),
//   image (file field name), removeImage ("true" to delete the current image)
const buildBody = ({ image, removeImage, ...fields }) =>
  toFormData({
    ...fields,
    image: image instanceof File ? image : undefined,
    removeImage: removeImage ? true : undefined,
  });

export const getTasks = (params) => axiosInstance.get(ENDPOINTS.tasks.base, { params }).then((r) => r.data);
export const getTask = (id) => axiosInstance.get(ENDPOINTS.tasks.byId(id)).then((r) => r.data);
export const createTask = (values) => axiosInstance.post(ENDPOINTS.tasks.base, buildBody(values)).then((r) => r.data);
export const updateTask = (id, values) =>
  axiosInstance.put(ENDPOINTS.tasks.byId(id), buildBody(values)).then((r) => r.data);
export const deleteTask = (id) => axiosInstance.delete(ENDPOINTS.tasks.byId(id)).then((r) => r.data);
