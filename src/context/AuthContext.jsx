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

  // ✅ Signup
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
    throw new Error("User already exists");
  }

  const updatedUsers = [...users, newUser];
  localStorage.setItem("pica_users", JSON.stringify(updatedUsers));

  // auto-login
  setUser(newUser);
  localStorage.setItem("pica_user", JSON.stringify(newUser));
};

  // ✅ Login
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