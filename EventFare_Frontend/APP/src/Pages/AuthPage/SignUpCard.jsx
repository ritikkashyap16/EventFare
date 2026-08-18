// src/Auth/SignUpCard.jsx
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { createAccount } from "./AuthPage_data";

export default function SignUpCard({ onOtp, onSignIn }) {
  const [formData, setFormData] = useState({ phoneNumber: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.phoneNumber.trim() || !formData.password || !formData.confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phoneNumber)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (!/(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d])/.test(formData.password)) {
      setMessage("Password must contain letters, numbers and symbols.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await createAccount(formData);
      console.log("CREATE ACCOUNT RESPONSE:", response);

      if (response.success) {
        onOtp({ phoneNumber: formData.phoneNumber });
      } else {
        setMessage(response.message || "Unable to create account.");
      }
    } catch (error) {
      console.error("CREATE ACCOUNT ERROR:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[30.8rem] text-white scale-[0.75] origin-center">
      <div className="text-center mb-7">
        <img src="/images/logo.svg" alt="EventsFare" className="w-45 mx-auto" />
      </div>
      <div className="text-center mb-7">
        <h1 className="text-3xl font-bold text-white">Create Your Account</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-[1.21rem]">
        <div>
          <label className="block text-xl font-semibold text-white mb-2">Phone Number</label>
          <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Enter your phone number" maxLength={10} className="w-full h-[3.62rem] bg-zinc-900 border border-zinc-700 rounded-lg px-5 text-lg text-white placeholder:text-gray-400 outline-none focus:border-zinc-600 transition" />
        </div>
        <div>
          <label className="block text-xl font-semibold text-white mb-2">Password</label>
          <div className="relative">
            <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="Create a password" className="w-full h-[3.62rem] bg-zinc-900 border border-zinc-700 rounded-lg px-5 pr-14 text-lg text-white placeholder:text-gray-400 outline-none focus:border-zinc-600 transition" />
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white cursor-pointer transition" aria-label={showPassword ? "Hide password" : "Show password"}>
              {showPassword ? <EyeOff size={22} strokeWidth={2} /> : <Eye size={22} strokeWidth={2} />}
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-1">Use 8+ characters with a mix of letters, numbers & symbols</p>
        </div>
        <div>
          <label className="block text-xl font-semibold text-white mb-2">Confirm Password</label>
          <div className="relative">
            <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Re-enter your password" className="w-full h-[3.62rem] bg-zinc-900 border border-zinc-700 rounded-lg px-5 pr-14 text-lg text-white placeholder:text-gray-400 outline-none focus:border-zinc-600 transition" />
            <button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white cursor-pointer transition" aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}>
              {showConfirmPassword ? <EyeOff size={22} strokeWidth={2} /> : <Eye size={22} strokeWidth={2} />}
            </button>
          </div>
        </div>
        <p className="text-gray-400 text-sm leading-5">By signing up you agree to EventsFare's <span className="underline cursor-pointer hover:text-white">Terms of Service</span> and <span className="underline cursor-pointer hover:text-white">Privacy Policy</span></p>
        <button type="submit" disabled={loading} className="w-full h-[3.62rem] bg-yellow-300 text-black rounded-lg text-xl font-semibold cursor-pointer hover:bg-yellow-200 transition disabled:opacity-50 disabled:cursor-not-allowed">{loading ? "Creating Account..." : "Sign Up"}</button>
        {message && <p className="text-red-400 text-sm text-center">{message}</p>}
        <p className="text-gray-400 text-lg">Already have an account? <button type="button" onClick={onSignIn} className="text-yellow-300 font-semibold cursor-pointer hover:text-yellow-200 transition">Sign In</button></p>
        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-px bg-zinc-700" />
          <span className="text-gray-500 text-lg">OR</span>
          <div className="flex-1 h-px bg-zinc-700" />
        </div>
        <button type="button" className="w-full h-[3.62rem] bg-transparent border border-zinc-700 rounded-lg flex items-center justify-center gap-4 text-white text-lg font-semibold cursor-pointer hover:bg-zinc-900 transition">
          <span className="text-xl font-bold">G</span> Continue with Google
        </button>
      </form>
    </div>
  );
}
