import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // ✅ Load logged-in user on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("pica_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // ✅ Signup - saves user but DOES NOT auto-login
  const signup = (newUser) => {
    const users = JSON.parse(localStorage.getItem("pica_users")) || [];

    // 🚫 prevent duplicates
    const exists = users.find(
      (u) =>
        u.email === newUser.email ||
        u.username === newUser.username ||
        u.employeeId === newUser.employeeId
    );

    if (exists) {
      throw new Error("User already exists with that email/username/employee ID");
    }

    const updatedUsers = [...users, newUser];
    localStorage.setItem("pica_users", JSON.stringify(updatedUsers));

    // No auto-login - user must go to login page
    return { success: true };
  };

  // ✅ Login - checks saved users and creates session
  const login = (identifier, password) => {
    const users = JSON.parse(localStorage.getItem("pica_users")) || [];

    const foundUser = users.find(
      (u) =>
        (u.email === identifier ||
          u.username === identifier ||
          u.employeeId === identifier) &&
        u.password === password
    );

    if (!foundUser) {
      throw new Error("Invalid credentials");
    }

    setUser(foundUser);
    localStorage.setItem("pica_user", JSON.stringify(foundUser));
    return { success: true };
  };

  // ✅ Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("pica_user");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);