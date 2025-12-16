// components/ui/Button.jsx
export default function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`
        w-full bg-indigo-600 hover:bg-indigo-700
        text-white py-3 rounded-full
        font-medium shadow-md hover:shadow-lg
        transition-all disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
}