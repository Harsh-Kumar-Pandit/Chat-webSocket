import React, { useState, useEffect } from "react";
import Left from "../components/Left";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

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

  const onImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("password", form.password);

    if (image) {
      formData.append("pic", image);
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/user/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      localStorage.setItem("userInfo", JSON.stringify(data.data));
      toast.success("Account created successfully 🎉");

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
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong");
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

        <div className="w-[420px] px-8 py-6 flex items-center">
          <div className="w-full max-w-sm text-white">
            <h2 className="text-3xl font-bold mb-1">Create account</h2>
            <p className="text-slate-400 mb-6">
              Start chatting in seconds.
            </p>

            <div className="flex flex-col items-center mb-5">
              <label className="relative w-20 h-20 rounded-full border-2 border-slate-700 cursor-pointer overflow-hidden hover:border-blue-500 transition">
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-slate-800 text-xs text-slate-400">
                    Upload
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onImageChange}
                />
              </label>
              <span className="text-xs text-slate-400 mt-2">
                Profile picture (optional)
              </span>
            </div>

            <div className="mb-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={onChangeHandler}
                placeholder="Full name"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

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

            <div className="mb-4">
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={onChangeHandler}
                placeholder="Create password (min 6 characters)"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create account →"}
            </button>

            <p className="text-center text-slate-400 text-sm mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-500 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div className="w-px bg-gradient-to-b from-transparent via-slate-700 to-transparent" />

        <div className="hidden md:flex w-[420px]">
          <Left />
        </div>
      </div>
    </form>
  );
};

export default Register;
