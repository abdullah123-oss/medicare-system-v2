// components/ui/PasswordInput.jsx
import { useState } from "react";

export default function PasswordInput({ label, error, className = "", ...props }) {
  const [show, setShow] = useState(false);
  return (
    <label className={`block mb-4 relative ${className}`}>
      {label && <span className="text-sm font-medium text-gray-700 mb-1 block">{label}</span>}
      <input
        {...props}
        type={show ? "text" : "password"}
        className={`
          w-full px-4 py-3 rounded-xl border bg-white
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
          text-gray-900 shadow-sm placeholder:text-gray-400
          ${error ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-gray-300"}
        `}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-4 top-9 text-gray-500 hover:text-gray-700"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={show ? "M13.875 18.825A10.05 10.05 0 0111.25 19c-2.927 0-5.357-1.255-7.125-3.675m14.25 0c-1.768 2.42-4.198 3.675-7.125 3.675s-5.357-1.255-7.125-3.675m14.25 0A10.05 10.05 0 0011.25 5c2.927 0 5.357 1.255 7.125 3.675M15 12a3 3 0 11-6 0 3 3 0 016 0z" : "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"} />
        </svg>
      </button>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </label>
  );
}