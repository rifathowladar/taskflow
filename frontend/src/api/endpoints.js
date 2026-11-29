// All API paths live here. Change a path once and every API call follows.
// Paths are relative to VITE_API_BASE_URL.
export const ENDPOINTS = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    me: '/auth/me',
    logout: '/auth/logout',
  },
  tasks: {
    base: '/tasks',
    byId: (id) => `/tasks/${id}`,
  },
  categories: {
    base: '/categories',
    byId: (id) => `/categories/${id}`,
  },
  users: {
    profile: '/users/profile',
    changePassword: '/users/change-password',
  },
};
