import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";
import logo from "../../assets/images/logo3.png";
import { UserTokenContext } from "../../../Context/UserTokenContext";
import { CartContext } from "../../../Context/CartContext";

export default function Login() {
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setUserToken, setUserId } = useContext(UserTokenContext);
  const { mergeGuestCart } = useContext(CartContext);

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email address").required("Email is required"),
    password: Yup.string()
      .matches(/^[A-Z].{5,}$/, "Password must start with an uppercase letter and be at least 6 characters")
      .required("Password is required"),
  });

  const myForm = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setApiError(null);
      setIsLoading(true);
      try {
        const { data } = await axios.post(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          values
        );

        localStorage.setItem("userToken", data.token);
        setUserToken(data.token);
        try {
          setUserId(jwtDecode(data.token)._id);
        } catch {
          // token is still valid for auth even if decoding the id fails
        }

        // Move anything the visitor added to their cart before logging in
        // into their real account cart.
        await mergeGuestCart();

        toast.success("Welcome back!");
        navigate("/home");
      } catch (err) {
        setApiError(err.response?.data?.message || "Incorrect email or password");
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#F5F4EB] px-4 py-16">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center mb-6">
          <img src={logo} alt="Store logo" className="w-14 h-14 object-contain" />
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Sign in</h1>
          <p className="text-sm text-gray-500 mb-6">Welcome back, enter your details below.</p>

          {apiError && (
            <div className="p-3 mb-4 text-sm text-red-700 bg-red-50 rounded-lg" role="alert">
              {apiError}
            </div>
          )}

          <form className="space-y-4" onSubmit={myForm.handleSubmit}>
            <div>
              <label htmlFor="email" className="block mb-1.5 text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                onChange={myForm.handleChange}
                onBlur={myForm.handleBlur}
                value={myForm.values.email}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                placeholder="name@example.com"
              />
              {myForm.errors.email && myForm.touched.email && (
                <p className="mt-1.5 text-xs text-red-600">{myForm.errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block mb-1.5 text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                onChange={myForm.handleChange}
                onBlur={myForm.handleBlur}
                value={myForm.values.password}
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              />
              {myForm.errors.password && myForm.touched.password && (
                <p className="mt-1.5 text-xs text-red-600">{myForm.errors.password}</p>
              )}
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm font-medium text-orange-600 hover:text-orange-700">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-black text-white font-semibold rounded-lg py-3 text-sm hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>

            <p className="text-sm text-gray-500 text-center">
              Don't have an account?{" "}
              <Link to="/register" className="font-medium text-orange-600 hover:text-orange-700">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
