// components/auth/SocialButton.jsx
export default function SocialButton({ text = "Continue with Google" }) {
  return (
    <a
      href="http://localhost:5000/api/auth/google"
      className="
        w-full border border-slate-200 rounded-xl py-3 px-4
        flex items-center justify-center gap-3
        hover:bg-slate-50 transition-all text-sm font-medium text-slate-700
      "
    >
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        className="w-5 h-5"
        alt="Google"
      />
      <span>{text}</span>
    </a>
  );
}