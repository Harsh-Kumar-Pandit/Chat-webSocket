import React, { useEffect, useState } from "react";
import Left from "../components/Left";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler =(e) => {
        e.preventDefault();

    console.log(email);
  }

  return (
    <form onSubmit={onSubmitHandler} className="min-h-screen flex justify-center pt-16">
      <div className="mx-6">
        <div
          className="relative inline-flex min-h-[560px] overflow-hidden bg-slate-900
                     shadow-2xl animate-[fadeUp_0.6s_ease-out]
                     hover:scale-[1.01] transition-transform duration-500"
        >
          {/* GLOW */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-[floatSlow_10s_ease-in-out_infinite]" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-[floatSlow_12s_ease-in-out_infinite]" />
          </div>

          {/* LEFT */}
          <div className="hidden md:flex w-[420px] relative z-10">
            <Left />
          </div>

          {/* DIVIDER */}
          <div className="w-px bg-gradient-to-b from-transparent via-slate-700 to-transparent" />

          {/* RIGHT */}
          <div className="w-[420px] flex items-center justify-center px-8 relative z-10">
            <div className="w-full max-w-sm text-white">
              <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
              <p className="text-slate-400 mb-8">Sign in to continue.</p>

              {/* Email */}
              <div className="mb-5">
                <label className="text-xs text-slate-400 uppercase">
                  Email address
                </label>
                <input onChange={(e) => setEmail(e.target.value)}
                value={email}
                  type="email"
                  placeholder="yourname@email.com"
                  className="w-full mt-2 px-4 py-3 bg-slate-800/80 border border-slate-700
                             text-white focus:outline-none focus:border-blue-500
                             focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>

              {/* Password */}
              <div className="mb-6">
                <div className="flex justify-between items-center">
                  <label className="text-xs text-slate-400 uppercase">
                    Password
                  </label>
                  <span className="text-xs text-blue-500 cursor-pointer">
                    Forgot password?
                  </span>
                </div>
                <input onChange={(e) => setPassword(e.target.value)}
                value={password}
                  type="password"
                  placeholder="••••••••"
                  className="w-full mt-2 px-4 py-3 bg-slate-800/80 border border-slate-700
                             text-white focus:outline-none focus:border-blue-500
                             focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>

              {/* Button */}
              <button type="submit"
                className="w-full bg-blue-600 py-3 font-semibold tracking-wide mb-5
                           hover:bg-blue-700 hover:shadow-[0_0_30px_rgba(59,130,246,0.45)]
                           transition-all duration-300"
              >
                Continue →
              </button>

              <p className="text-center text-slate-400 text-sm">
                New here?{" "}
                <Link to="/register"><span className="text-blue-500 cursor-pointer">
                  Create account
                </span></Link>
              </p>

              <div className="mt-8 text-center text-xs text-slate-500">
                🔒 End-to-end encrypted · Safe & secure
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Login;
