import axiosInstance from './axiosInstance';
import { ENDPOINTS } from './endpoints';
import { toFormData } from './formData';

export const getProfile = () => axiosInstance.get(ENDPOINTS.users.profile).then((r) => r.data);

// Fields: name, email, avatar (file), removeAvatar ("true")
export const updateProfile = ({ avatar, removeAvatar, ...fields }) =>
  axiosInstance
    .put(
      ENDPOINTS.users.profile,
      toFormData({
        ...fields,
        avatar: avatar instanceof File ? avatar : undefined,
        removeAvatar: removeAvatar ? true : undefined,
      })
    )
    .then((r) => r.data);

// Fields: currentPassword, newPassword
export const changePassword = (payload) =>
  axiosInstance.put(ENDPOINTS.users.changePassword, payload).then((r) => r.data);
