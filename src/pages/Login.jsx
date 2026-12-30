import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';

export default function Login() {
  const navigate = useNavigate();
  const { login, loginAsDemo } = useAuth();

  const [form, setForm] = useState({
    identifier: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(form.identifier, form.password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid login credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = () => {
    loginAsDemo();
    navigate('/dashboard', { replace: true });
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-center text-pica-dark mb-2">Sign in</h2>
      <p className="text-sm text-center text-gray-500 mb-6">
        Access your employee vouchers and approval queue
      </p>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label htmlFor="identifier" className="block text-sm font-medium text-gray-700 mb-1">
            Email, Username, or Employee ID
          </label>
          <input
            id="identifier"
            name="identifier"
            placeholder="e.g. demo@pica.com or PICA0001"
            value={form.identifier}
            onChange={handleChange}
            className="input"
            autoComplete="username"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="input pr-11"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <Button type="submit" disabled={submitting} className="w-full py-3 font-semibold">
          {submitting ? 'Signing in...' : 'Login'}
        </Button>
      </form>

      <div className="my-4 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs text-gray-400 uppercase">or</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <Button
        type="button"
        variant="secondary"
        onClick={handleDemoLogin}
        className="w-full py-2.5 text-sm font-medium"
      >
        Explore Demo Workspace
      </Button>

      {error && (
        <p role="alert" className="text-red-600 text-sm mt-4 text-center">
          {error}
        </p>
      )}

      <p className="text-center mt-5 text-sm text-gray-600">
        New employee?{' '}
        <Link to="/signup" className="text-pica-blue font-medium hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}