import { useState, useContext } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import api from "../components/common/api/auth";
import { ToastContainer, toast } from "react-toastify";
import  { AuthProvidex } from "../providers/AuthProvider";

const Login = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  const {auth, setAuth} = useContext(AuthProvidex)

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/login", data);
      console.log(response.data);
      const { role} = response.data;
      toast.success("Login Successful");
      setAuth(response.data)
      //const { accessToken, role, user } = response.data;
      /*localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", role);*/

      switch (role) {
        case "Admin":
          navigate("/admin");
          break;
        case "Doctor":
          navigate("/doctor");
          break;
        case "Nurse":
          navigate("/nurse");
          break;
        default:
          navigate("unauthorized");
      }
    } catch (error) {
      //console.log(error.response);
      switch (error?.response.status) {
        case 400:
          toast.error("invalid email or password");
          break;
        case 401:
          toast.error("unauthorized user");
          break;
        default:
          toast.error("Login Failed or No Server response");
          break;
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    /* 1. Centering the card on the screen */
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <ToastContainer />
      {/* 2. The Card Container */}
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={data.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="medicare@example.com"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={data.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200 disabled:opacity-50"
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
