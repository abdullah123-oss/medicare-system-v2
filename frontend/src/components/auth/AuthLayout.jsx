// components/auth/authLayout.jsx
import { Link } from "react-router-dom";

export default function AuthLayout({
  children,
  side,
  brand = "MediPortal", // Unified brand name to "MediPortal" for consistency, but can override per page
  actions,
  className = "",
  isVerify = false, // New prop to handle verify layout differences
}) {
  const bgClass = isVerify 
    ? "min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/30 to-white flex flex-col"
    : "min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100";

  const mainClass = isVerify
    ? "flex-1 flex items-center justify-center px-6 py-8"
    : `max-w-6xl mx-auto px-6 pt-2 pb-10 lg:pb-12 grid gap-8 lg:grid-cols-2 items-center lg:items-center ${className}`;

  return (
    <div className={bgClass}>
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className={`w-8 h-8 ${isVerify ? 'rounded-lg bg-indigo-600' : 'rounded-full bg-indigo-600'} text-white flex items-center justify-center font-bold shadow-md group-hover:shadow-lg transition-all`}>
            +
          </div>
          <span className="text-xl font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
            {brand}
          </span>
        </Link>
        <div className="flex items-center gap-3">{actions}</div>
      </header>
      <main className={mainClass}>
        <section className={isVerify ? "bg-white rounded-2xl shadow-xl p-10 max-w-md w-full mx-auto" : "bg-white border border-slate-100 shadow-xl shadow-slate-200/40 rounded-2xl p-7 lg:p-9"}>
          {children}
        </section>
        {side && !isVerify && <section className="hidden lg:block">{side}</section>}
      </main>
      {isVerify && (
        <footer className="text-center text-sm text-slate-600 py-6">
          <span className="inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-indigo-600">Secured by 256-bit Encryption</span>
          </span>
        </footer>
      )}
    </div>
  );
}