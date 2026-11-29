import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as authApi from '../api/authApi';
import { clearToken, getToken, setToken } from '../utils/tokenStorage';

export const AuthContext = createContext(null);

const pickUser = (res) => res?.user ?? res?.data?.user ?? res?.data ?? null;
const pickToken = (res) => res?.token ?? res?.accessToken ?? res?.data?.token ?? res?.data?.accessToken ?? null;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // While a saved token is being checked with GET /auth/me, routes show a spinner.
  const [initializing, setInitializing] = useState(() => !!getToken());

  useEffect(() => {
    if (!getToken()) return undefined;
    let cancelled = false;
    authApi
      .getMe()
      .then((res) => !cancelled && setUser(pickUser(res)))
      .catch(() => !cancelled && setUser(null)) // a 401 already cleared the token in the interceptor
      .finally(() => !cancelled && setInitializing(false));
    return () => {
      cancelled = true;
    };
  }, []);

  // The Axios interceptor fires this when the server rejects the token.
  useEffect(() => {
    const onUnauthorized = () => setUser(null);
    window.addEventListener('auth:unauthorized', onUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', onUnauthorized);
  }, []);

  const login = useCallback(async ({ email, password, remember }) => {
    const res = await authApi.login({ email, password });
    const token = pickToken(res);
    if (!token) throw new Error('The server did not return a token. Check your /auth/login response.');
    setToken(token, remember);
    let loggedInUser = res?.user ?? res?.data?.user;
    if (!loggedInUser) loggedInUser = pickUser(await authApi.getMe());
    setUser(loggedInUser);
  }, []);

  // Returns true if the backend logged the user in right away (it returned a token).
  const register = useCallback(async ({ name, email, password }) => {
    const res = await authApi.register({ name, email, password });
    const token = pickToken(res);
    if (!token) return false;
    setToken(token, true);
    let newUser = res?.user ?? res?.data?.user;
    if (!newUser) newUser = pickUser(await authApi.getMe());
    setUser(newUser);
    return true;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // The local session is cleared either way.
    }
    clearToken();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, setUser, isAuthenticated: !!user, initializing, login, register, logout }),
    [user, initializing, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
