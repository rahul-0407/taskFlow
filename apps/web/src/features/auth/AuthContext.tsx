import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AuthUser, LoginInput, SignupInput } from "@taskflow/shared";
import { ApiClientError, authApi } from "../../lib/api";

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  networkError: string | null;
  login: (input: LoginInput) => Promise<AuthUser>;
  signup: (input: SignupInput) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [networkError, setNetworkError] = useState<string | null>(null);

  const refreshUser = useCallback(async () => {
    setIsLoading(true);
    setNetworkError(null);
    try {
      const response = await authApi.me();
      setUser(response.data.user);
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        setUser(null);
        setNetworkError(null);
      } else if (error instanceof ApiClientError && error.isNetworkError) {
        setUser(null);
        setNetworkError(error.message);
      } else {
        setUser(null);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (input: LoginInput): Promise<AuthUser> => {
    setNetworkError(null);
    const response = await authApi.login(input);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const signup = useCallback(async (input: SignupInput): Promise<AuthUser> => {
    setNetworkError(null);
    const response = await authApi.signup(input);
    setUser(response.data.user);
    return response.data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
      setNetworkError(null);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: user !== null,
      networkError,
      login,
      signup,
      logout,
      refreshUser,
    }),
    [user, isLoading, networkError, login, signup, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
