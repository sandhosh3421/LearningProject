
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import api from "../services/api";
import { getDeviceId } from "../services/device";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        let token = localStorage.getItem("token");

        if (token) {
          try {
            const response = await api.get("/me");

            if (active) {
              setUser(response.data.user ?? response.data);
            }

            return;
          } catch (error) {
            // Only clear the token if the server rejected authentication.
            if (error.response?.status === 401) {
              localStorage.removeItem("token");
              token = null;
            } else {
              throw error;
            }
          }
        }

        const response = await api.post("/auth/device", {
          device_id: getDeviceId(),
        });

        const newToken = response.data.token;

        if (!newToken) {
          throw new Error("No token returned by server");
        }

        localStorage.setItem("token", newToken);

        if (active) {
          setUser(response.data.user ?? null);
        }
      } catch (error) {
        console.error(
          "Authentication initialization failed:",
          error.response?.data || error
        );
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    }

    initialize();

    return () => {
      active = false;
    };
  }, []);

  if (authLoading) {
    return (
      <div className="text-center p-5">
        Initializing SongBook...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, authLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
