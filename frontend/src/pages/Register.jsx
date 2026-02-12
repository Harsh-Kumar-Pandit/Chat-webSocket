import React, { useState } from "react";
import Left from "../components/Left";
import { Link } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState(null);

  const onSubmitHandler = (e) => {
    e.preventDefault();



    console.log({
      name,
      email,
      password,
      image,
    });
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-screen flex items-center justify-center"
    >
      <div className="inline-flex shadow-2xl bg-slate-900 overflow-hidden">

        {/* LEFT – Register */}
        <div className="w-[420px] px-8 py-2 flex items-center">
          <div className="w-full max-w-sm text-white">

            <h2 className="text-3xl font-bold mb-1">Create account</h2>
            <p className="text-slate-400 mb-6">
              Get started with LinkUp.
            </p>

            {/* Avatar upload */}
            <div className="flex flex-col items-center mb-2">
              <label
                className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700
                           flex items-center justify-center cursor-pointer
                           hover:border-blue-500 transition"
              >
                <span className="text-xs text-slate-400">Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </label>
              <span className="text-xs text-blue-500 mt-1">
                Upload profile image
              </span>
            </div>

            {/* Full name */}
            <div className="mb-2">
              <label className="text-xs text-slate-400 uppercase">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full mt-2 px-4 py-2.5 bg-slate-800/80 border border-slate-700
                           focus:outline-none focus:border-blue-500 focus:ring-2
                           focus:ring-blue-500/20"
              />
            </div>

            {/* Email */}
            <div className="mb-2">
              <label className="text-xs text-slate-400 uppercase">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full mt-2 px-4 py-2.5 bg-slate-800/80 border border-slate-700
                           focus:outline-none focus:border-blue-500 focus:ring-2
                           focus:ring-blue-500/20"
              />
            </div>

            {/* Password */}
            <div className="mb-2">
              <label className="text-xs text-slate-400 uppercase">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full mt-2 px-4 py-2.5 bg-slate-800/80 border border-slate-700
                           focus:outline-none focus:border-blue-500 focus:ring-2
                           focus:ring-blue-500/20"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-3
                         font-semibold tracking-wide transition mb-4"
            >
              Create account →
            </button>

            <p className="text-center text-slate-400 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-500">
                Sign in
              </Link>
            </p>

            <div className="mt-6 text-center text-xs text-slate-500">
              🔒 End-to-end encrypted · Safe & secure
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-px bg-gradient-to-b from-transparent via-slate-700 to-transparent" />

        {/* RIGHT – Branding */}
        <div className="hidden md:flex w-[420px]">
          <Left />
        </div>

      </div>
    </form>
  );
};

export default Register;
