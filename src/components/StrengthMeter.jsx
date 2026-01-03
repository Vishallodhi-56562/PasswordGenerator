const strengthStyles = {
  1: {
    color: "bg-red-500",
    glow: "shadow-[0_0_12px_#ef4444]",
  },
  2: {
    color: "bg-orange-500",
    glow: "shadow-[0_0_12px_#f97316]",
  },
  3: {
    color: "bg-yellow-400",
    glow: "shadow-[0_0_12px_#facc15]",
  },
  4: {
    color: "bg-lime-400",
    glow: "shadow-[0_0_12px_#a3e635]",
  },
  5: {
    color: "bg-green-500",
    glow: "shadow-[0_0_12px_#22c55e]",
  },
};

export default function StrengthMeter({ strength }) {
  if (!strength) return null;

  const width = strength * 20;
  const { color, glow } = strengthStyles[strength];

  return (
    <div className="w-full mb-4">
      <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`
            h-full
            ${color}
            ${glow}
            transition-all duration-300
          `}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
