import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';
import {
  validateEmail,
  validateEmployeeId,
  validatePassword,
  validatePhone,
} from '../utils/validators';

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const timerRef = useRef(null);

  const [form, setForm] = useState({
    username: '',
    email: '',
    employeeId: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const email = form.email.trim().toLowerCase();
    const employeeId = form.employeeId.trim().toUpperCase();
    const phone = form.phone.trim();

    if (!form.username.trim()) {
      setError('Username is required.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!validateEmployeeId(employeeId)) {
      setError('Employee ID must follow the format PICA1234 (PICA + 4 digits).');
      return;
    }

    if (!validatePhone(phone)) {
      setError('Please enter a valid phone number (10–15 digits, optional leading +).');
      return;
    }

    if (!validatePassword(form.password)) {
      setError(
        'Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.'
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await signup({
        username: form.username.trim(),
        email,
        employeeId,
        phone,
        password: form.password,
      });

      setSuccess('Account created successfully! Redirecting to login...');
      setForm({
        username: '',
        email: '',
        employeeId: '',
        phone: '',
        password: '',
        confirmPassword: '',
      });

      timerRef.current = setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1500);
    } catch (err) {
      setError(err.message || 'Signup failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-center text-pica-dark mb-2">Create Account</h2>
      <p className="text-sm text-center text-gray-500 mb-6">
        Register to submit and track expense vouchers
      </p>

      <form onSubmit={handleSignup} className="space-y-3.5">
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="input"
          autoComplete="username"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Work or personal email"
          value={form.email}
          onChange={handleChange}
          className="input"
          autoComplete="email"
          required
        />

        <input
          name="employeeId"
          placeholder="Employee ID (e.g. PICA1234)"
          value={form.employeeId}
          onChange={handleChange}
          className="input uppercase"
          required
        />

        <input
          name="phone"
          type="tel"
          placeholder="Phone (e.g. +2348012345678)"
          value={form.phone}
          onChange={handleChange}
          className="input"
          autoComplete="tel"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password (8+ chars, mixed case, digit, symbol)"
          value={form.password}
          onChange={handleChange}
          className="input"
          autoComplete="new-password"
          required
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          className="input"
          autoComplete="new-password"
          required
        />

        <Button type="submit" disabled={submitting} className="w-full py-3 font-semibold">
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      {error && (
        <p role="alert" className="text-red-600 text-sm mt-4 text-center">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="text-green-700 text-sm mt-3 text-center font-medium">
          {success}
        </p>
      )}

      <p className="text-center mt-5 text-sm text-gray-600">
        Already have an account?{' '}
        <Link to="/login" className="text-pica-blue font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}