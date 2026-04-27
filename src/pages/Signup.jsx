import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/layout/AuthLayout";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  // ✅ State
  const [form, setForm] = useState({
    username: "",
    email: "",
    employeeId: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Validation helpers
  const isValidEmail = (email) => {
    return email.toLowerCase().endsWith("@gmail.com");
  };

  const isValidEmployeeId = (id) => {
    return /^PICA\d{4}$/.test(id);
  };

  // ✅ Submit handler
  const handleSignup = (e) => {
    e.preventDefault();

    let email = form.email.trim();

    // 🔧 Normalize email
    if (!email.includes("@")) {
      email = email + "@gmail.com";
    }

    // ✅ Validations
    if (!isValidEmail(email)) {
      setError("Email must end with @gmail.com");
      setSuccess("");
      return;
    }

    if (!isValidEmployeeId(form.employeeId)) {
      setError("Employee ID must be PICA followed by 4 digits");
      setSuccess("");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      setSuccess("");
      return;
    }

    const newUser = {
      username: form.username.trim(),
      email,
      employeeId: form.employeeId.trim(),
      phone: form.phone.trim(),
      password: form.password,
    };

    try {
      // ✅ Delegate everything to AuthContext
      signup(newUser);

      setError("");
      setSuccess("Account created successfully");

      // 🔁 Reset form
      setForm({
        username: "",
        email: "",
        employeeId: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      // 🚀 Redirect (auto-login already happened)
      setTimeout(() => {
        navigate("/dashboard");
      }, 800);

    } catch (err) {
      setError(err.message || "Signup failed");
      setSuccess("");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-center mb-6">
        Create Account
      </h2>

      <form onSubmit={handleSignup} className="space-y-4">

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="input"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="example@gmail.com"
          value={form.email}
          onChange={handleChange}
          className="input"
          required
        />

        <input
          name="employeeId"
          placeholder="Employee ID (PICA1234)"
          value={form.employeeId}
          onChange={handleChange}
          className="input"
          required
        />

        <input
          name="phone"
          placeholder="Phone (+234...)"
          value={form.phone}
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

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          className="input"
          required
        />

        <button className="w-full bg-pica-blue text-white py-3 rounded-lg font-semibold hover:opacity-90">
          Create Account
        </button>

      </form>

      {/* ❌ Error */}
      {error && (
        <p className="text-red-500 text-sm mt-4 text-center">
          {error}
        </p>
      )}

      {/* ✅ Success */}
      {success && (
        <p className="text-green-600 text-sm mt-2 text-center font-medium">
          {success}
        </p>
      )}
    </AuthLayout>
  );
}