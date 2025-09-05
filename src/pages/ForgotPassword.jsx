import React, { useState } from "react";
import {
  GraduationCap,
  ArrowLeft,
  Mail,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const server = import.meta.env.VITE_SERVER;

const ForgotPassword = () => {
  // 1. Data state for password and otp
  const [formData, setFormData] = useState({
    password: "",
    otp: "",
  });

  // 2. Function state for error, loading, otpSent, success
  const [functionState, setFunctionState] = useState({
    error: null,
    loading: false,
    otpSent: false,
    success: false,
  });

  const nav = useNavigate();

  const handleBackToSignIn = () => {
    nav("/");
  };

  // 3. Show password state
  const [showPassword, setShowPassword] = useState(false);

  const updateFormData = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const updateFunctionState = (updates) => {
    setFunctionState((prev) => ({ ...prev, ...updates }));
  };

  const handleSendOtp = async () => {
    updateFunctionState({ loading: true, error: null });
    try {
      const res = await fetch(`${server}/api/v1/security/request-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not send OTP");
      }
      updateFunctionState({ otpSent: true, loading: false, error: null });
    } catch (error) {
      console.log(error);
      updateFunctionState({
        otpSent: false,
        loading: false,
        error: error?.message,
      });
    }
  };

  const resetPassword = async () => {
    try {
      const res = await fetch(`${server}/api/v1/security/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Could not reset password!");
      }

      updateFunctionState({ success: true, loading: false, error: null });
      return;
    } catch (error) {
      console.log(error);
      updateFunctionState({
        success: false,
        loading: false,
        error: error?.message,
      });
    }
  };

  const handleResetPassword = async () => {
    if (!formData.otp.trim()) {
      updateFunctionState({ error: "Please enter the OTP code" });
      return;
    }

    if (!formData.password.trim()) {
      updateFunctionState({ error: "Please enter a new password" });
      return;
    }

    if (formData.password.length < 6) {
      updateFunctionState({
        error: "Password must be at least 6 characters long",
      });
      return;
    }

    updateFunctionState({ loading: true, error: null });

    setTimeout(async () => {
      await resetPassword();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br p-4 from-blue-50 to-indigo-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md mx-auto">
        <div className="flex justify-center">
          <div className="flex items-center space-x-3">
            <img
              src="/LogoIcon.png"
              width={200}
              height={200}
              alt="Logo Of Website"
              className="h-12 w-12"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">TAALI</h1>
              <p className="text-sm text-gray-600">Education & Research</p>
            </div>
          </div>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold text-gray-900">
          Reset your password
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Click the button below. We will send OTP to the Main Email
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-xl rounded-lg sm:px-10">
          {/* Error State */}
          {functionState.error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm flex items-center">
              <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
              {functionState.error}
            </div>
          )}

          {/* Success State */}
          {functionState.success && (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Password Reset Successful!
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Your password has been successfully updated. You can now sign in
                with your new password.
              </p>
              <button
                onClick={handleBackToSignIn}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
              >
                Continue to Sign In
              </button>
            </div>
          )}

          {/* Main Form - Only show if not successful */}
          {!functionState.success && (
            <>
              {!functionState.otpSent ? (
                <div className="space-y-6">
                  <div>
                    <button
                      onClick={handleSendOtp}
                      disabled={functionState.loading}
                      className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                    >
                      {functionState.loading ? (
                        <>
                          <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                          Sending OTP...
                        </>
                      ) : (
                        "Send OTP to email"
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Check your email
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    We've sent you an OTP
                  </p>
                  <div className="space-y-6 text-left">
                    <div>
                      <label
                        htmlFor="otp"
                        className="block text-sm font-medium text-gray-700"
                      >
                        OTP code
                      </label>
                      <div className="mt-1">
                        <input
                          id="otp"
                          name="otp"
                          type="text"
                          required
                          value={formData.otp}
                          onChange={(e) => {
                            updateFormData({ otp: e.target.value });
                            updateFunctionState({ error: null });
                          }}
                          className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="Enter your OTP code"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="password"
                        className="block text-sm font-medium text-gray-700"
                      >
                        New Password
                      </label>
                      <div className="mt-1 relative">
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          required
                          value={formData.password}
                          onChange={(e) => {
                            updateFormData({ password: e.target.value });
                            updateFunctionState({ error: null });
                          }}
                          className="appearance-none block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="Enter your new password."
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <button
                        onClick={handleResetPassword}
                        disabled={functionState.loading}
                        className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                      >
                        {functionState.loading ? (
                          <>
                            <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                            Resetting Password...
                          </>
                        ) : (
                          "Reset Password"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <NavLink
                  to="/"
                  className="flex items-center justify-center text-sm text-blue-600 hover:text-blue-500"
                >
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back to sign in
                </NavLink>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
