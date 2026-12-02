import { CheckSquare } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { extractErrorMessage } from '../services/api';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(extractErrorMessage(err, 'Registration failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFDFC] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[#e3e3e0] bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2.5 mb-6">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1b1b18] text-white">
            <CheckSquare className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-semibold">Create your account</h1>
            <p className="text-xs text-[#706f6c]">Start organizing your tasks today</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-[#e3e3e0] px-3.5 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#e3e3e0] px-3.5 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              placeholder="At least 8 characters"
              className="w-full rounded-lg border border-[#e3e3e0] px-3.5 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password_confirmation" className="block text-sm font-medium mb-1">
              Confirm Password
            </label>
            <input
              id="password_confirmation"
              type="password"
              required
              minLength={8}
              value={form.password_confirmation}
              onChange={(e) => setForm((prev) => ({ ...prev, password_confirmation: e.target.value }))}
              placeholder="Repeat password"
              className="w-full rounded-lg border border-[#e3e3e0] px-3.5 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#1b1b18] py-2.5 text-sm font-medium text-white hover:bg-black disabled:opacity-50 cursor-pointer"
          >
            {submitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#706f6c]">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-[#1b1b18] underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
