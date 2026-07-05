  import { useState } from "react";
  import { useFormik } from "formik";
  import * as Yup from "yup";
  import axios from "axios";
  import { useNavigate } from "react-router-dom"; 

  export default function ForgetPassword() {
    let [apiError, setApiError] = useState(null);
    let [isLoading, setIsLoading] = useState(false);
    let navigate = useNavigate();

    let validationSchema = Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
    });

    async function handleForgetPassword(values) {
      setIsLoading(true);
      setApiError(null);
      try {
        // الرابط الصحيح (forgotPasswords)
        let { data } = await axios.post(
          "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
          values
        );
        
        if (data.statusMsg === "success") {
          alert("Reset code sent to your email");
          navigate("/verify-code"); 
        }
      } catch (err) {
        setApiError(err.response?.data?.message || "Error occurred");
      } finally {
        setIsLoading(false);
      }
    }

    let myForm = useFormik({
      initialValues: { email: "" },
      validationSchema,
      onSubmit: handleForgetPassword,
    });

    return (
      <section className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-lg shadow p-6 dark:bg-gray-800">
          <h1 className="text-xl font-bold mb-4 dark:text-white">Forgot Password</h1>
          <p className="text-gray-500 mb-6 text-sm">Enter your email to receive a reset code.</p>

          {apiError && <div className="p-3 mb-4 text-red-800 bg-red-50 rounded">{apiError}</div>}

          <form onSubmit={myForm.handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium dark:text-white">Your Email</label>
              <input
                type="email"
                name="email"
                id="email"
                onChange={myForm.handleChange}
                onBlur={myForm.handleBlur}
                value={myForm.values.email}
                className="w-full p-2.5 border rounded-lg bg-gray-50 focus:ring-primary-600 focus:border-primary-600"
                placeholder="name@company.com"
              />
              {myForm.errors.email && myForm.touched.email && (
                <p className="text-red-600 text-xs mt-1">{myForm.errors.email}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full text-white bg-primary-600 hover:bg-primary-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:bg-gray-400"
            >
              {isLoading ? "Sending..." : "Send Reset Code"}
            </button>
          </form>
        </div>
      </section>
    );
  }