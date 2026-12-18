import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { toast } from "sonner";
import { authData, brandInfo } from "../assets/assets";
import { useShopStore } from "../store/useShopStore";

const API_URL = "http://localhost:5000/api/auth";

const Auth = ({ initialMode = "signin" }) => {
  const navigate = useNavigate();
  const { setUser } = useShopStore();

  const [mode, setMode] = useState(initialMode); // 'signin' | 'signup'
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync internal mode if route changes directly between /login and /signup
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const isSignUp = mode === "signup";

  // Calculate 0-4 password strength score
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: "", color: "" };
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    const levels = [
      { score: 1, label: "Weak", color: "text-red-500" },
      { score: 2, label: "Fair", color: "text-amber-500" },
      { score: 3, label: "Good", color: "text-emerald-600" },
      { score: 4, label: "Strong", color: "text-emerald-600" },
    ];
    return levels[Math.max(0, score - 1)];
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSignUp && !agreedTerms) {
      toast.error("Please agree to the Terms of Service and Privacy Policy");
      return;
    }

    setLoading(true);
    try {
      const endpoint = isSignUp ? `${API_URL}/signup` : `${API_URL}/login`;
      const payload = isSignUp
        ? { name: fullName, email, password }
        : { email, password, rememberMe };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Authentication failed");
        return;
      }

      setUser(data.user);
      toast.success(
        isSignUp
          ? "Account created! Welcome to design."
          : "Signed in successfully!",
      );
      navigate("/dashboard");
    } catch {
      toast.error("Unable to reach server. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialAuth = () => {
    window.location.href = `${API_URL}/google`;
  };

  const switchMode = () => {
    const nextMode = isSignUp ? "signin" : "signup";
    setMode(nextMode);
    navigate(nextMode === "signup" ? "/auth/signup" : "/auth/login");
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white text-black">
      {/* Left Side: Artwork + Stronger Bottom Blur + Frosted Quote Card */}
      <div className="hidden lg:flex flex-col relative bg-cover bg-center text-white p-12 overflow-hidden">
        {/* Background Image from assets.js */}
        <img
          src={authData.image}
          alt="Authentication Background"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Progressive Bottom Blur Overlay */}
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 backdrop-blur-2xl bg-white/15 pointer-events-none"
          style={{
            maskImage: "linear-gradient(to top, black 50%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, black 50%, transparent 100%)",
          }}
        />

        {/* Decorative Blurred Orbs */}
        <div className="absolute -top-32 -left-32 size-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -right-20 size-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top-Left Logo */}
        <Link className="relative z-10 w-fit flex items-center gap-2" to="/">
          {brandInfo.logo ? (
            <img alt="Logo" className="h-8 w-auto" src={brandInfo.logo} />
          ) : (
            <>
              <span className="bg-brand text-white font-bold text-sm px-2 py-1 rounded-md leading-none">
                {brandInfo.badgeText}
              </span>
              <span className="text-xl font-bold tracking-tight text-black">
                {brandInfo.name}
              </span>
            </>
          )}
        </Link>

        {/* Bottom Frosted Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 mt-auto"
        >
          <div className="p-8 shadow-lg bg-white/55 backdrop-blur-2xl border border-white/60 rounded-xl">
            <div className="relative flex flex-col gap-2">
              <blockquote className="text-2xl font-medium text-black tracking-tight leading-snug">
                {authData.quote}
              </blockquote>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://prebuiltui.com?ref=design"
                  target="_blank"
                  rel="noreferrer"
                >
                  {authData.authorAvatar ? (
                    <img
                      alt="Logo"
                      className="size-9 rounded-full object-cover"
                      src={authData.authorAvatar}
                    />
                  ) : (
                    <span className="size-9 rounded-full bg-brand text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {brandInfo.badgeText}
                    </span>
                  )}
                </a>
                <div>
                  <p className="text-sm font-medium text-black">
                    {authData.authorName}
                  </p>
                  <p className="text-xs text-black/60">
                    {authData.authorEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="flex flex-col justify-center items-center px-6 py-12 sm:px-12">
        <motion.div
          key={mode}
          initial={{ opacity: 0, filter: "blur(6px)", y: 8 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full max-w-[400px]"
        >
          {/* Mobile Logo */}
          <Link to="/" className="flex lg:hidden items-center gap-2 mb-8">
            {brandInfo.logo ? (
              <img alt="Logo" className="h-8 w-auto" src={brandInfo.logo} />
            ) : (
              <>
                <span className="bg-brand text-white font-bold text-sm px-2 py-1 rounded-md leading-none">
                  {brandInfo.badgeText}
                </span>
                <span className="text-xl font-bold tracking-tight text-black">
                  {brandInfo.name}
                </span>
              </>
            )}
          </Link>

          {/* Header */}
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-black">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-500">
            {isSignUp
              ? "Start shopping in seconds — it’s free"
              : "Sign in to your account to continue"}
          </p>

          {/* Google OAuth Button */}
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleSocialAuth}
              className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-black/15 bg-white text-xs sm:text-sm font-medium text-zinc-800 hover:bg-zinc-50 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.47 0 8.91 0 10.44s.37 2.97 1.02 4.26l4.01-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
                />
              </svg>
              Continue with Google
            </button>
          </div>

          {/* OR Divider */}
          <div className="relative my-6 flex items-center">
            <div className="grow border-t border-black/10" />
            <span className="shrink mx-3 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              OR
            </span>
            <div className="grow border-t border-black/10" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name (Sign Up only) */}
            {isSignUp && (
              <div>
                <label className="block text-xs font-medium text-zinc-800 mb-1.5">
                  Full name
                </label>
                <div className="relative flex items-center">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="absolute left-3.5 text-zinc-400 pointer-events-none"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full h-10.5 pl-10 pr-3.5 rounded-lg border border-black/15 text-xs sm:text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:border-black transition"
                  />
                </div>
              </div>
            )}

            {/* Email Address */}
            <div>
              <label className="block text-xs font-medium text-zinc-800 mb-1.5">
                Email address
              </label>
              <div className="relative flex items-center">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="absolute left-3.5 text-zinc-400 pointer-events-none"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-10.5 pl-10 pr-3.5 rounded-lg border border-black/15 text-xs sm:text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:border-black transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-zinc-800 mb-1.5">
                Password
              </label>
              <div className="relative flex items-center">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="absolute left-3.5 text-zinc-400 pointer-events-none"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10.5 pl-10 pr-3.5 rounded-lg border border-black/15 text-xs sm:text-sm text-black placeholder:text-zinc-400 focus:outline-none focus:border-black transition"
                />
              </div>

              {/* Password Strength Meter (Sign Up only) */}
              {isSignUp && password.length > 0 && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((bar) => (
                      <div
                        key={bar}
                        className={`h-1 rounded-full transition-colors ${
                          bar <= strength.score ? "bg-blue-500" : "bg-zinc-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className={`text-[11px] font-medium ${strength.color}`}>
                    {strength.label}
                  </span>
                </div>
              )}

              {/* Forgot Password (Sign In only) */}
              {!isSignUp && (
                <div className="mt-1.5 flex justify-end">
                  <a
                    href="#forgot-password"
                    className="text-xs text-zinc-400 hover:text-black transition"
                  >
                    Forgot password?
                  </a>
                </div>
              )}
            </div>

            {/* Checkbox Row */}
            {isSignUp ? (
              <label className="flex items-center gap-2.5 text-xs text-zinc-500 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="size-4 rounded border-black/20 accent-black cursor-pointer"
                />
                <span>
                  I agree to the{" "}
                  <a
                    href="#terms"
                    className="underline text-zinc-800 hover:text-black"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#privacy"
                    className="underline text-zinc-800 hover:text-black"
                  >
                    Privacy Policy
                  </a>
                </span>
              </label>
            ) : (
              <label className="flex items-center gap-2.5 text-xs text-zinc-500 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="size-4 rounded border-black/20 accent-black cursor-pointer"
                />
                <span>Remember me for 30 days</span>
              </label>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 mt-2 bg-black text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-black/90 transition-colors disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isSignUp
                  ? "Create Account"
                  : "Sign In"}
            </button>
          </form>

          {/* Bottom Mode Switcher */}
          <p className="mt-6 text-center text-xs text-zinc-500">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button
              type="button"
              onClick={switchMode}
              className="font-semibold text-black hover:underline"
            >
              {isSignUp ? "Sign in" : "Create one"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
