
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../components/layout/AuthLayout";
export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("pica_users")) || [];

    // 🔍 Find user
    const foundUser = users.find(
      (u) =>
        (u.email === form.identifier ||
          u.username === form.identifier ||
          u.employeeId === form.identifier) &&
        u.password === form.password
    );

    if (!foundUser) {
      setError("Invalid login credentials");
      return;
    }

    // ✅ Save logged-in user
    localStorage.setItem("pica_user", JSON.stringify(foundUser));

    // ✅ Redirect
    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-center mb-6">
        Login
      </h2>

      <form onSubmit={handleLogin} className="space-y-4">

        <input
          name="identifier"
          placeholder="Email / Username / Employee ID"
          value={form.identifier}
          onChange={handleChange}
          className="input"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="input"
          required
        />

        <button className="w-full bg-pica-blue text-white py-3 rounded-lg font-semibold">
          Login
        </button>

      </form>

      {/* ❌ Error */}
      {error && (
        <p className="text-red-500 text-sm mt-4 text-center">
          {error}
        </p>
      )}

      <p className="text-center mt-4 text-sm">
        New user?{" "}
        <span
          onClick={() => navigate("/signup")}
          className="text-pica-blue cursor-pointer"
        >
          Create Account
        </span>
      </p>
    </AuthLayout>
  );
}