import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'pica_users';
const SESSION_KEY = 'pica_user';

const DEMO_USER = {
  username: 'demo.admin',
  email: 'demo@pica.com',
  employeeId: 'PICA0001',
  phone: '+2348000000001',
  role: 'Approver',
  isDemo: true,
};

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

// Lightweight client-side hashing for demo persistence (NOT a substitute for backend auth + bcrypt/Argon2).
async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function toSafeUser(user) {
  if (!user) return null;
  const { password, passwordHash, salt, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = readJson(SESSION_KEY, null);
    if (savedUser) {
      setUser(toSafeUser(savedUser));
    }
    setLoading(false);
  }, []);

  const signup = useCallback(async (newUser) => {
    const users = readJson(USERS_KEY, []);
    const email = newUser.email.trim().toLowerCase();
    const username = newUser.username.trim();
    const employeeId = newUser.employeeId.trim().toUpperCase();

    const exists = users.find(
      (u) =>
        u.email.toLowerCase() === email ||
        u.username.toLowerCase() === username.toLowerCase() ||
        u.employeeId.toUpperCase() === employeeId
    );

    if (exists) {
      throw new Error('An account already exists with that email, username, or employee ID.');
    }

    const salt = generateSalt();
    const passwordHash = await hashPassword(newUser.password, salt);

    const record = {
      username,
      email,
      employeeId,
      phone: newUser.phone.trim(),
      role: 'Employee',
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, record]));
    return { success: true };
  }, []);

  const login = useCallback(async (identifier, password) => {
    const normalized = identifier.trim().toLowerCase();
    const users = readJson(USERS_KEY, []);

    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === normalized ||
        u.username.toLowerCase() === normalized ||
        u.employeeId.toLowerCase() === normalized
    );

    if (!foundUser) {
      throw new Error('Invalid login credentials.');
    }

    let valid = false;
    if (foundUser.passwordHash && foundUser.salt) {
      const candidateHash = await hashPassword(password, foundUser.salt);
      valid = candidateHash === foundUser.passwordHash;
    } else if (foundUser.password) {
      // Support any legacy demo accounts created before hashing was added
      valid = foundUser.password === password;
    }

    if (!valid) {
      throw new Error('Invalid login credentials.');
    }

    const safeUser = toSafeUser(foundUser);
    setUser(safeUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return { success: true };
  }, []);

  const loginAsDemo = useCallback(() => {
    setUser(DEMO_USER);
    localStorage.setItem(SESSION_KEY, JSON.stringify(DEMO_USER));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, loginAsDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};