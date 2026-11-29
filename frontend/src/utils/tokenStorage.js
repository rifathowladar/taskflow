// "Remember me" ON  -> token lives in localStorage (survives browser restarts).
// "Remember me" OFF -> token lives in sessionStorage (cleared when the tab closes).
const KEY = 'taskflow_token';

export const getToken = () => localStorage.getItem(KEY) || sessionStorage.getItem(KEY);

export const clearToken = () => {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
};

export const setToken = (token, remember = true) => {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(KEY, token);
};
