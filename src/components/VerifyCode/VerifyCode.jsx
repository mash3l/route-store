import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function VerifyCode() {
  let [apiError, setApiError] = useState(null);
  let [isLoading, setIsLoading] = useState(false);
  let navigate = useNavigate();

  let validationSchema = Yup.object({
    resetCode: Yup.string().required("Code is required"),
  });

  async function handleVerifyCode(values) {
    setIsLoading(true);
    setApiError(null);
    try {
      let { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        values
      );

      if (data.status === "Success") {
        // لو الكود صح، بنقله لصفحة تغيير الباسورد
        navigate("/reset-password"); 
      }
    } catch (err) {
      // رسالة الخطأ لو الكود غلط
      setApiError(err.response?.data?.message || "Invalid Code");
    } finally {
      setIsLoading(false);
    }
  }

  let myForm = useFormik({
    initialValues: { resetCode: "" },
    validationSchema,
    onSubmit: handleVerifyCode,
  });

  return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6 dark:bg-gray-800">
        <h1 className="text-xl font-bold mb-4 dark:text-white">Verify Code</h1>
        <p className="text-gray-500 mb-6 text-sm">Enter the code sent to your email.</p>

        {apiError && <div className="p-3 mb-4 text-red-800 bg-red-50 rounded">{apiError}</div>}

        <form onSubmit={myForm.handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="resetCode" className="block mb-2 text-sm font-medium dark:text-white">Reset Code</label>
            <input
              type="text"
              name="resetCode"
              id="resetCode"
              onChange={myForm.handleChange}
              onBlur={myForm.handleBlur}
              value={myForm.values.resetCode}
              className="w-full p-2.5 border rounded-lg bg-gray-50 focus:ring-primary-600 focus:border-primary-600"
              placeholder="Enter code"
            />
            {myForm.errors.resetCode && myForm.touched.resetCode && (
              <p className="text-red-600 text-xs mt-1">{myForm.errors.resetCode}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full text-white bg-primary-600 hover:bg-primary-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:bg-gray-400"
          >
            {isLoading ? "Verifying..." : "Verify Code"}
          </button>
        </form>
      </div>
    </section>
  );
}