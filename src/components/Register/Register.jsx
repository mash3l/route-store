import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import logo from "../../assets/images/logo3.png";

export default function Register() {
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    name: Yup.string().min(3, "Name min length is 3").required("Name is required"),
    email: Yup.string().email("Invalid email address").required("Email is required"),
    password: Yup.string()
      .matches(/^[A-Z].{5,}$/, "Password must start with an uppercase letter and be at least 6 characters")
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required("Re-password is required"),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number")
      .required("Phone is required"),
  });

  const myForm = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setApiError(null);
      setIsLoading(true);
      try {
        await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", values);
        toast.success("Account created! Please sign in.");
        navigate("/login");
      } catch (err) {
        setApiError(err.response?.data?.message || "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    },
  });

  const fields = [
    { name: "name", label: "Full name", type: "text", placeholder: "John Doe" },
    { name: "email", label: "Email", type: "email", placeholder: "name@example.com" },
    { name: "password", label: "Password", type: "password", placeholder: "••••••••" },
    { name: "rePassword", label: "Confirm password", type: "password", placeholder: "••••••••" },
    { name: "phone", label: "Phone", type: "tel", placeholder: "01012345678" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#F5F4EB] px-4 py-16">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center mb-6">
          <img src={logo} alt="Store logo" className="w-14 h-14 object-contain" />
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Create an account</h1>
          <p className="text-sm text-gray-500 mb-6">Join us and start shopping in a few clicks.</p>

          {apiError && (
            <div className="p-3 mb-4 text-sm text-red-700 bg-red-50 rounded-lg" role="alert">
              {apiError}
            </div>
          )}

          <form className="space-y-4" onSubmit={myForm.handleSubmit}>
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="block mb-1.5 text-sm font-medium text-gray-700">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  onBlur={myForm.handleBlur}
                  onChange={myForm.handleChange}
                  value={myForm.values[field.name]}
                  placeholder={field.placeholder}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                />
                {myForm.errors[field.name] && myForm.touched[field.name] && (
                  <p className="mt-1.5 text-xs text-red-600">{myForm.errors[field.name]}</p>
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-black text-white font-semibold rounded-lg py-3 text-sm hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? "Creating account..." : "Create account"}
            </button>

            <p className="text-sm text-gray-500 text-center">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-orange-600 hover:text-orange-700">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
