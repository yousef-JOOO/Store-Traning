
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser, verifyOTP } from "../api/auth.api";

const INITIAL_FORM = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
};

export default function Register() {
  const navigate = useNavigate();

  const [values, setValues] = useState(INITIAL_FORM);
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const validateForm = () => {
    if (
      !values.name.trim() ||
      !values.email.trim() ||
      !values.password ||
      !values.phone.trim()
    ) {
      return "Please fill in all required fields.";
    }

    if (values.password.length < 6) {
      return "Password must be at least 6 characters long.";
    }

    if (values.password !== values.confirmPassword) {
      return "Passwords do not match.";
    }

    return "";
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const validationError = validateForm();

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        username: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        phone: values.phone.trim(),
      };

      const response = await registerUser(payload);

      setSuccessMessage(
        response.message || "Verification code sent to your email."
      );

      setStep(2);
    }  catch (error) {


  setErrorMessage(
    error?.response?.data?.message ||
      error?.message ||
      "Unable to send verification code."
  );
} finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOTP = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (otp.length !== 6) {
      setErrorMessage("Please enter the 6-digit verification code.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await verifyOTP({
        email: values.email.trim(),
        otp,
      });

      setSuccessMessage(
        response.message || "Account created successfully."
      );

      setTimeout(() => {
        navigate("/login");
      }, 800);
    } catch (error) {
      setErrorMessage(
        error?.response?.data?.message ||
          error?.message ||
          "Invalid verification code."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-[#161c2c] px-4 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-[#202a3c] rounded-xl shadow-md p-6 transition-colors duration-300">

        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
          {step === 1 ? "Create Account" : "Verify Your Email"}
        </h1>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 rounded-lg bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-800 text-green-700 dark:text-green-300 text-sm">
            {successMessage}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={values.name}
                onChange={handleFieldChange}
                placeholder="Enter your name"
                className="w-full px-3 py-2 border border-gray-300 dark:border-[#2b3548] rounded-lg bg-white dark:bg-[#161f30] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={values.email}
                onChange={handleFieldChange}
                placeholder="Enter your email"
                className="w-full px-3 py-2 border border-gray-300 dark:border-[#2b3548] rounded-lg bg-white dark:bg-[#161f30] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
              >
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={values.phone}
                onChange={handleFieldChange}
                placeholder="+201234567890"
                className="w-full px-3 py-2 border border-gray-300 dark:border-[#2b3548] rounded-lg bg-white dark:bg-[#161f30] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={values.password}
                onChange={handleFieldChange}
                placeholder="Enter password"
                className="w-full px-3 py-2 border border-gray-300 dark:border-[#2b3548] rounded-lg bg-white dark:bg-[#161f30] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={values.confirmPassword}
                onChange={handleFieldChange}
                placeholder="Confirm password"
                className="w-full px-3 py-2 border border-gray-300 dark:border-[#2b3548] rounded-lg bg-white dark:bg-[#161f30] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition"
            >
              {submitting ? "Sending Code..." : "Send Verification Code"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-slate-400 text-center">
              Enter the 6-digit code sent to {values.email}
            </p>

            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1"
              >
                Verification Code
              </label>
              <input
                id="otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value.replace(/\D/g, ""));
                  setErrorMessage("");
                }}
                placeholder="Enter 6-digit code"
                className="w-full px-3 py-2 border border-gray-300 dark:border-[#2b3548] rounded-lg bg-white dark:bg-[#161f30] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center tracking-widest"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition"
            >
              {submitting ? "Verifying..." : "Verify Account"}
            </button>

            <button
              type="button"
              onClick={() => {
                setStep(1);
                setOtp("");
                setErrorMessage("");
                setSuccessMessage("");
              }}
              className="w-full text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
            >
              Back to Registration
            </button>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-gray-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
