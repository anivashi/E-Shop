import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      login(form);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 px-4">
      {/* Simple “Amazon-ish” header */}
      <Link to="/" className="text-3xl font-bold text-gray-900 mb-6">E-Mall</Link>

      <div className="w-full max-w-sm bg-white border rounded-md p-6 shadow-sm">
        <h1 className="text-2xl font-semibold mb-4">Sign in</h1>

        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-black/70"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-black/70"
              required
            />
          </div>

          <button
            className="w-full bg-yellow-400 hover:bg-yellow-500 transition text-black font-medium rounded-md py-2"
            type="submit"
          >
            Sign in
          </button>

          <p className="text-xs text-gray-500">
            By continuing, you agree to our Conditions of Use and Privacy Notice.
          </p>
        </form>

        <div className="mt-6">
          <div className="relative text-center">
            <span className="bg-white px-2 text-sm text-gray-500">New to our store?</span>
            <span className="absolute left-0 right-0 top-3 border-t" />
          </div>

          <Link to="/register">
            <button className="w-full mt-4 border rounded-md py-2 hover:bg-gray-50">
              Create your account
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
