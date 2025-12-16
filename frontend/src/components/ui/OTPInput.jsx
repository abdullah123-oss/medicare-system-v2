export default function OTPInput({ value, onChange }) {
    return (
      <div className="flex justify-center gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <input
            key={i}
            maxLength={1}
            value={value[i] || ""}
            onChange={(e) => {
              const val = e.target.value.slice(-1);
              const newOtp = value.split("");
              newOtp[i] = val;
              onChange(newOtp.join(""));
            }}
            className="
              w-12 h-12 text-center border rounded-lg 
              focus:ring-2 focus:ring-primary focus:border-primary 
              text-xl
            "
          />
        ))}
      </div>
    );
  }
  