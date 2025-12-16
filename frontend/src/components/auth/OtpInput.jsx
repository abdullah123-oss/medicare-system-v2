// components/auth/OtpInput.jsx
import { useEffect, useMemo, useRef } from "react";

/**
 * Controlled OTP input supporting numeric codes.
 * Parent owns the value string (e.g. "123456").
 */
export default function OtpInput({ value, onChange, length = 6 }) {
  const inputsRef = useRef([]);
  const characters = useMemo(() => {
    const padded = (value || "").padEnd(length, " ");
    return padded.split("").slice(0, length);
  }, [value, length]);

  useEffect(() => {
    // Ensure ref array matches the length
    inputsRef.current = inputsRef.current.slice(0, length);
  }, [length]);

  const setCharAt = (idx, char) => {
    const sanitized = char.replace(/\D/g, "").slice(-1);
    const current = (value || "").split("");
    current[idx] = sanitized;
    const next = current.join("").slice(0, length);
    onChange(next);
    if (sanitized && idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, event) => {
    if (event.key === "Backspace" && !characters[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  return (
    <div className="flex items-center justify-center gap-3">
      {characters.map((char, idx) => (
        <input
          key={idx}
          ref={(el) => (inputsRef.current[idx] = el)}
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={char.trim()}
          onChange={(e) => setCharAt(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          className="
            w-14 h-14 text-center text-xl font-semibold
            rounded-xl border-2 border-slate-200 bg-white
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
            transition-all
          "
        />
      ))}
    </div>
  );
}