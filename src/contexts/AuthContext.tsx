import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "citizen" | "admin" | "official" | null;

interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  location?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  register: (username: string, email: string, password: string, location: string) => Promise<boolean>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("smartcity_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      if (response.ok) {
        const data = await response.json();
        const loggedInUser: User = {
          id: data.id,
          username: data.username,
          email: data.email,
          role: data.role as UserRole,
          location: data.location || "Ananthapuram"
        };
        setUser(loggedInUser);
        localStorage.setItem("smartcity_user", JSON.stringify(loggedInUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("smartcity_user");
  };

  const register = async (username: string, email: string, password: string, location: string): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, location })
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.user) {
            const loggedInUser: User = {
              id: data.user.id,
              username: data.user.username,
              email: data.user.email,
              role: data.user.role as UserRole,
              location: data.user.location
            };
            setUser(loggedInUser);
            localStorage.setItem("smartcity_user", JSON.stringify(loggedInUser));
            return true;
        }
        return await login(email, password, "citizen");
      }
      return false;
    } catch (error) {
      console.error("Registration failed:", error);
      return false;
    }
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem("smartcity_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
