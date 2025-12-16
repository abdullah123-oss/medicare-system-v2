// components/ui/Input.jsx
export default function Input({ label, error, className = "", ...props }) {
  return (
    <label className={`block mb-4 ${className}`}>
      {label && (
        <span className="text-sm font-medium text-gray-700 mb-1 block">
          {label}
        </span>
      )}
      <input
        {...props}
        className={`
          w-full px-4 py-3 rounded-xl
          border border-gray-300 bg-white
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
          text-gray-900 shadow-sm placeholder:text-gray-400
          ${error ? "border-red-500 focus:ring-red-500 focus:border-red-500" : ""}
        `}
      />
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </label>
  );
}