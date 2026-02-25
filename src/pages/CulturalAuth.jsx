import { useState } from "react";
import { useForm } from "react-hook-form";

// ─── Ornamental SVG Divider ───────────────────────────────────────────────────
const OrnamentalDivider = () => (
  <div className="flex items-center gap-3 my-6">
    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-700/40" />
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="#b45309" fillOpacity="0.7" />
    </svg>
    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-700/40" />
  </div>
);

// ─── Mandala Background SVG ───────────────────────────────────────────────────
const MandalaBg = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none select-none"
    viewBox="0 0 800 800"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
      <g key={i} transform={`rotate(${angle} 400 400)`}>
        <ellipse cx="400" cy="200" rx="8" ry="60" fill="#d97706" />
        <ellipse cx="400" cy="140" rx="4" ry="30" fill="#d97706" />
        <circle cx="400" cy="110" r="5" fill="#d97706" />
      </g>
    ))}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <g key={i} transform={`rotate(${angle} 400 400)`}>
        <ellipse cx="400" cy="280" rx="5" ry="40" fill="#d97706" />
      </g>
    ))}
    <circle cx="400" cy="400" r="80" fill="none" stroke="#d97706" strokeWidth="1" />
    <circle cx="400" cy="400" r="140" fill="none" stroke="#d97706" strokeWidth="0.5" strokeDasharray="4 8" />
    <circle cx="400" cy="400" r="200" fill="none" stroke="#d97706" strokeWidth="0.5" />
    <circle cx="400" cy="400" r="12" fill="#d97706" />
  </svg>
);

// ─── Corner Ornament ──────────────────────────────────────────────────────────
const CornerOrn = ({ className }) => (
  <svg className={className} width="60" height="60" viewBox="0 0 60 60" fill="none">
    <path d="M2 2 L2 30 Q2 2 30 2 Z" fill="none" stroke="#b45309" strokeWidth="1.5" strokeOpacity="0.6" />
    <path d="M2 2 L18 2 M2 2 L2 18" stroke="#b45309" strokeWidth="1" strokeOpacity="0.5" />
    <circle cx="8" cy="8" r="2" fill="#b45309" fillOpacity="0.5" />
  </svg>
);

// ─── Input Field ──────────────────────────────────────────────────────────────
const Field = ({ label, id, type = "text", placeholder, register, error, showToggle, onToggle, showPass }) => (
  <div className="mb-5">
    <label
      htmlFor={id}
      className="block text-xs tracking-[0.2em] uppercase text-amber-600/80 mb-2 font-medium"
      style={{ fontFamily: "'Cinzel', serif" }}
    >
      {label}
    </label>
    <div className="relative">
      <input
        id={id}
        type={showToggle ? (showPass ? "text" : "password") : type}
        placeholder={placeholder}
        autoComplete="off"
        {...register}
        className={`
          w-full px-4 py-3 rounded-none
          bg-stone-900/60 border-b-2
          ${error ? "border-red-500/70" : "border-amber-800/30 focus:border-amber-600/80"}
          text-stone-100 placeholder-stone-600
          outline-none transition-all duration-300
          text-sm tracking-wide
        `}
        style={{ fontFamily: "'Lato', sans-serif" }}
      />
      {showToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-amber-600 transition-colors"
        >
          {showPass ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
              <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
              <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          )}
        </button>
      )}
    </div>
    {error && <p className="mt-1 text-xs text-red-400/80">{error.message}</p>}
  </div>
);

// ─── Sign In Form ─────────────────────────────────────────────────────────────
const SignInForm = ({ onSwitch }) => {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field
        label="Email Address"
        id="signin-email"
        type="email"
        placeholder="you@example.com"
        register={register("email", {
          required: "Email is required",
          pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
        })}
        error={errors.email}
      />
      <Field
        label="Password"
        id="signin-password"
        placeholder="••••••••"
        register={register("password", {
          required: "Password is required",
          minLength: { value: 6, message: "At least 6 characters" },
        })}
        error={errors.password}
        showToggle
        onToggle={() => setShowPass(!showPass)}
        showPass={showPass}
      />

      <div className="flex items-center justify-between mb-7 mt-2">
        <label className="flex items-center gap-2 cursor-pointer group">
          <input
            type="checkbox"
            {...register("remember")}
            className="w-3.5 h-3.5 accent-amber-600 rounded-none"
          />
          <span className="text-xs text-stone-400 group-hover:text-stone-300 transition-colors tracking-wide">
            Remember me
          </span>
        </label>
        <button
          type="button"
          className="text-xs text-amber-600/80 hover:text-amber-500 transition-colors tracking-wide"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="
          w-full py-3.5 mb-2
          bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800
          hover:from-amber-700 hover:via-amber-600 hover:to-amber-700
          text-stone-100 tracking-[0.25em] uppercase text-xs font-semibold
          border border-amber-700/40
          transition-all duration-500
          relative overflow-hidden group
          disabled:opacity-60 disabled:cursor-not-allowed
        "
        style={{ fontFamily: "'Cinzel', serif" }}
      >
        <span className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Entering…
          </span>
        ) : "Sign In"}
      </button>

      <OrnamentalDivider />

      {/* Google Only */}
      <button
        type="button"
        className="
          w-full flex items-center justify-center gap-3 py-3
          border border-amber-800/25 hover:border-amber-700/50
          bg-stone-900/40 hover:bg-stone-900/60
          text-stone-300 text-sm tracking-wide
          transition-all duration-300
        "
      >
        <svg width="18" height="18" viewBox="0 0 48 48">
          <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.6-8 19.6-20 0-1.3-.1-2.7-.4-4z"/>
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.1 18.9 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5L31.8 33c-2.1 1.4-4.7 2.3-7.8 2.3-5.2 0-9.6-3.5-11.2-8.2l-6.5 5C9.9 39.6 16.4 44 24 44z"/>
          <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.6L37 39c3.4-3.1 5.6-7.7 5.6-13 0-1.3-.1-2.7-.4-4z"/>
        </svg>
        Continue with Google
      </button>

      <p className="text-center text-stone-500 text-xs mt-6 tracking-wide">
        New to CulturaViva?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-amber-600 hover:text-amber-500 transition-colors underline underline-offset-2"
        >
          Create an account
        </button>
      </p>
    </form>
  );
};

// ─── Sign Up Form ─────────────────────────────────────────────────────────────
const SignUpForm = ({ onSwitch }) => {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");

  const onSubmit = (data) => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid grid-cols-2 gap-4">
        <Field
          label="First Name"
          id="first-name"
          placeholder="Aria"
          register={register("firstName", { required: "Required" })}
          error={errors.firstName}
        />
        <Field
          label="Last Name"
          id="last-name"
          placeholder="Sharma"
          register={register("lastName", { required: "Required" })}
          error={errors.lastName}
        />
      </div>

      <Field
        label="Email Address"
        id="signup-email"
        type="email"
        placeholder="you@example.com"
        register={register("email", {
          required: "Email is required",
          pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
        })}
        error={errors.email}
      />

      <Field
        label="Password"
        id="signup-password"
        placeholder="Min. 8 characters"
        register={register("password", {
          required: "Password is required",
          minLength: { value: 8, message: "At least 8 characters" },
        })}
        error={errors.password}
        showToggle
        onToggle={() => setShowPass(!showPass)}
        showPass={showPass}
      />

      <Field
        label="Confirm Password"
        id="confirm-password"
        type="password"
        placeholder="••••••••"
        register={register("confirmPassword", {
          required: "Please confirm your password",
          validate: (val) => val === password || "Passwords do not match",
        })}
        error={errors.confirmPassword}
      />

      <div className="mb-6">
        <label className="flex items-start gap-2.5 cursor-pointer group">
          <input
            type="checkbox"
            {...register("agree", { required: "You must accept to continue" })}
            className="mt-0.5 w-3.5 h-3.5 accent-amber-600 flex-shrink-0"
          />
          <span className="text-xs text-stone-400 leading-relaxed tracking-wide">
            I agree to the{" "}
            <span className="text-amber-600 hover:text-amber-500 cursor-pointer underline underline-offset-2">Terms of Culture</span>{" "}
            and{" "}
            <span className="text-amber-600 hover:text-amber-500 cursor-pointer underline underline-offset-2">Privacy Policy</span>
          </span>
        </label>
        {errors.agree && <p className="mt-1 text-xs text-red-400/80">{errors.agree.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="
          w-full py-3.5 mb-2
          bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800
          hover:from-amber-700 hover:via-amber-600 hover:to-amber-700
          text-stone-100 tracking-[0.25em] uppercase text-xs font-semibold
          border border-amber-700/40
          transition-all duration-500
          relative overflow-hidden group
          disabled:opacity-60 disabled:cursor-not-allowed
        "
        style={{ fontFamily: "'Cinzel', serif" }}
      >
        <span className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Creating account…
          </span>
        ) : "Create Account"}
      </button>

      <OrnamentalDivider />

      <button
        type="button"
        className="
          w-full flex items-center justify-center gap-3 py-3
          border border-amber-800/25 hover:border-amber-700/50
          bg-stone-900/40 hover:bg-stone-900/60
          text-stone-300 text-sm tracking-wide
          transition-all duration-300
        "
      >
        <svg width="18" height="18" viewBox="0 0 48 48">
          <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.6-8 19.6-20 0-1.3-.1-2.7-.4-4z"/>
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.1 18.9 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5L31.8 33c-2.1 1.4-4.7 2.3-7.8 2.3-5.2 0-9.6-3.5-11.2-8.2l-6.5 5C9.9 39.6 16.4 44 24 44z"/>
          <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.6L37 39c3.4-3.1 5.6-7.7 5.6-13 0-1.3-.1-2.7-.4-4z"/>
        </svg>
        Sign up with Google
      </button>

      <p className="text-center text-stone-500 text-xs mt-6 tracking-wide">
        Already a member?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-amber-600 hover:text-amber-500 transition-colors underline underline-offset-2"
        >
          Sign in
        </button>
      </p>
    </form>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function CulturalAuth() {
  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const isSignIn = mode === "signin";

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Lato:wght@300;400&display=swap');

        * { box-sizing: border-box; }

        body {
          margin: 0;
          background: #0c0a07;
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes formSwitch {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .animate-fade-in  { animation: fadeSlideIn 0.7s ease forwards; }
        .animate-form-in  { animation: formSwitch  0.4s ease forwards; }

        .card-glow {
          box-shadow:
            0 0 0 1px rgba(180, 83, 9, 0.15),
            0 25px 80px rgba(0,0,0,0.6),
            0 0 60px rgba(180, 83, 9, 0.04) inset;
        }

        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #1c1712 inset !important;
          -webkit-text-fill-color: #e7e5e4 !important;
          caret-color: #e7e5e4 !important;
        }
      `}</style>

      <div
        className="min-h-screen w-full flex items-center justify-center px-4 py-10 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0c0a07 0%, #110e09 50%, #0c0a07 100%)" }}
      >
        {/* Mandala Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <MandalaBg />
        </div>

        {/* Subtle radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(146,64,14,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Card */}
        <div
          className="relative w-full max-w-md card-glow animate-fade-in"
          style={{ background: "linear-gradient(160deg, #13100a 0%, #0f0d09 100%)" }}
        >
          {/* Corner Ornaments */}
          <CornerOrn className="absolute top-0 left-0" />
          <CornerOrn className="absolute top-0 right-0 rotate-90" />
          <CornerOrn className="absolute bottom-0 left-0 -rotate-90" />
          <CornerOrn className="absolute bottom-0 right-0 rotate-180" />

          {/* Top decorative bar */}
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-amber-700/60 to-transparent" />

          <div className="px-8 pt-8 pb-10">
            {/* Logo / Brand */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-3">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <circle cx="18" cy="18" r="17" stroke="#b45309" strokeWidth="1" strokeOpacity="0.6" />
                  <path d="M18 4 L20.5 13.5 L30 18 L20.5 22.5 L18 32 L15.5 22.5 L6 18 L15.5 13.5 Z" fill="#b45309" fillOpacity="0.8" />
                </svg>
              </div>
              <h1
                className="text-2xl tracking-[0.15em] text-stone-100 mb-1"
                style={{ fontFamily: "'Cinzel', serif", fontWeight: 500 }}
              >
                CulturaViva
              </h1>
              <p
                className="text-xs tracking-[0.3em] uppercase text-amber-700/70"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
              >
                Heritage · Arts · Traditions
              </p>
            </div>

            {/* Tab Toggle */}
            <div className="relative flex mb-8 border border-amber-900/25 bg-stone-950/40">
              {/* Sliding indicator */}
              <div
                className="absolute top-0 bottom-0 w-1/2 bg-amber-900/20 border border-amber-800/30 transition-all duration-400 ease-in-out"
                style={{ left: isSignIn ? "0%" : "50%" }}
              />
              {["signin", "signup"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`
                    relative flex-1 py-2.5 text-xs tracking-[0.2em] uppercase transition-colors duration-300
                    ${mode === tab ? "text-amber-500" : "text-stone-500 hover:text-stone-400"}
                  `}
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  {tab === "signin" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            {/* Form with key for re-animation on switch */}
            <div key={mode} className="animate-form-in">
              {isSignIn
                ? <SignInForm onSwitch={() => setMode("signup")} />
                : <SignUpForm onSwitch={() => setMode("signin")} />
              }
            </div>
          </div>

          {/* Bottom bar */}
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-amber-700/60 to-transparent" />

          {/* Footer */}
          <div className="px-8 py-3 text-center">
            <p className="text-stone-600 text-[10px] tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>
              © 2025 CulturaViva. Preserving heritage worldwide.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}