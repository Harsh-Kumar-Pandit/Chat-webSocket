import React, { useState, useEffect } from "react";
import Left from "../components/Left";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("userInfo");
    if (user) {
      navigate("/chats", { replace: true });
    }
  }, [navigate]);

  const onChangeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/user/login",
        {
          email: form.email,
          password: form.password,
        }
      );

      localStorage.setItem("userInfo", JSON.stringify(data.data));

      toast.success("Login successful 🎉");

      setTimeout(() => {
        navigate("/chats");
      }, 1000);

    } catch (error) {
      if (error.response?.data?.errors) {
        const fieldErrors = {};
        error.response.data.errors.forEach((err) => {
          fieldErrors[err.field] = err.message;
        });
        setErrors(fieldErrors);
      } else {
        toast.error(error.response?.data?.message || "Login failed");
      }
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-screen flex items-center justify-center"
    >
      <div className="inline-flex shadow-2xl bg-slate-900 overflow-hidden rounded-xl">

        <div className="hidden md:flex w-[420px]">
          <Left />
        </div>

        <div className="w-px bg-gradient-to-b from-transparent via-slate-700 to-transparent" />

        <div className="w-[420px] px-8 py-6 flex items-center">
          <div className="w-full max-w-sm text-white">

            <h2 className="text-3xl font-bold mb-1">Welcome back</h2>
            <p className="text-slate-400 mb-6">
              Sign in to continue chatting.
            </p>

            <div className="mb-4">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChangeHandler}
                placeholder="Email address"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-4 relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={onChangeHandler}
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-xs text-blue-400 cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </span>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Continue →"}
            </button>

            <p className="text-center text-slate-400 text-sm mt-6">
              New here?{" "}
              <Link to="/register" className="text-blue-500 hover:underline">
                Create account
              </Link>
            </p>

            <div className="mt-6 text-center text-xs text-slate-500">
              🔒 Secure login · End-to-end encrypted
            </div>

          </div>
        </div>

      </div>
    </form>
  );
};

export default Login;
