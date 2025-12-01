import { X, User, Shield, Mail, Lock } from "lucide-react";
import { useState } from "react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type LoginType = "user" | "admin" | null;

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [loginType, setLoginType] = useState<LoginType>(null);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Successfully logged in as ${loginType === "admin" ? "Admin" : "User"}!`);
    onClose();
    setLoginType(null);
    setFormData({ email: "", password: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBack = () => {
    setLoginType(null);
    setFormData({ email: "", password: "" });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h4 className="text-gray-900">
            {!loginType ? "Login to EcoWaste" : loginType === "admin" ? "Admin Login" : "User Login"}
          </h4>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!loginType ? (
            // Choose login type
            <div className="space-y-4">
              <p className="text-gray-600 text-center mb-6">
                Select how you would like to login
              </p>
              
              <button
                onClick={() => setLoginType("user")}
                className="w-full p-6 bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200 rounded-xl hover:border-green-400 transition group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <h5 className="text-gray-900 mb-1">User Login</h5>
                    <p className="text-gray-600">
                      Access your account, schedule pickups, and manage services
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setLoginType("admin")}
                className="w-full p-6 bg-gradient-to-br from-gray-50 to-slate-50 border-2 border-gray-300 rounded-xl hover:border-gray-500 transition group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left flex-1">
                    <h5 className="text-gray-900 mb-1">Admin Login</h5>
                    <p className="text-gray-600">
                      Manage system, monitor operations, and handle requests
                    </p>
                  </div>
                </div>
              </button>
            </div>
          ) : (
            // Login form
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center mb-6">
                <div className={`w-16 h-16 ${loginType === "admin" ? "bg-gray-700" : "bg-green-600"} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  {loginType === "admin" ? (
                    <Shield className="w-8 h-8 text-white" />
                  ) : (
                    <User className="w-8 h-8 text-white" />
                  )}
                </div>
                <p className="text-gray-600">
                  {loginType === "admin" 
                    ? "Enter your admin credentials"
                    : "Enter your account credentials"
                  }
                </p>
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={loginType === "admin" ? "admin@ecowaste.com" : "user@example.com"}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-green-600 hover:text-green-700">
                  Forgot password?
                </a>
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className={`w-full px-6 py-3 ${loginType === "admin" ? "bg-gray-700 hover:bg-gray-800" : "bg-green-600 hover:bg-green-700"} text-white rounded-lg transition`}
                >
                  Login as {loginType === "admin" ? "Admin" : "User"}
                </button>
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                >
                  Back
                </button>
              </div>

              {loginType === "user" && (
                <p className="text-center text-gray-600">
                  Don't have an account?{" "}
                  <a href="#" className="text-green-600 hover:text-green-700">
                    Sign up
                  </a>
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
