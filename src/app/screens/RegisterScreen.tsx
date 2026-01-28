import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

export function RegisterScreen() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-[#F6F1EA] flex flex-col justify-center p-6">
      <div className="max-w-md mx-auto w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-serif text-[#2F5D50] tracking-wider">
            FOZI
          </h1>
          <p className="text-[#6B7468]">Create your account</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-[#2C3531]">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7468]" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="John Doe"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-[#2F5D50]/15 focus:border-[#2F5D50] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-[#2C3531]">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7468]" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="your.email@example.com"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-[#2F5D50]/15 focus:border-[#2F5D50] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-[#2C3531]">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7468]" />
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Create a password"
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white border border-[#2F5D50]/15 focus:border-[#2F5D50] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-[#6B7468]" />
                ) : (
                  <Eye className="w-5 h-5 text-[#6B7468]" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-[#2C3531]">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7468]" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                placeholder="Confirm your password"
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white border border-[#2F5D50]/15 focus:border-[#2F5D50] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5 text-[#6B7468]" />
                ) : (
                  <Eye className="w-5 h-5 text-[#6B7468]" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium hover:bg-[#2F5D50]/90 transition-colors"
          >
            Create Account
          </button>

          <p className="text-center text-sm text-[#6B7468]">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-[#2F5D50] font-medium hover:underline"
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
