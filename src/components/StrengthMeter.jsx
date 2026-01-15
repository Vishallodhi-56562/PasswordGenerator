import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";

const strengthConfig = {
  1: {
    label: "Very Weak",
    color: "bg-red-500",
    textColor: "text-red-600",
    bgLight: "bg-red-50",
    icon: ShieldAlert,
  },
  2: {
    label: "Weak",
    color: "bg-orange-500",
    textColor: "text-orange-600",
    bgLight: "bg-orange-50",
    icon: ShieldAlert,
  },
  3: {
    label: "Fair",
    color: "bg-amber-500",
    textColor: "text-amber-600",
    bgLight: "bg-amber-50",
    icon: Shield,
  },
  4: {
    label: "Strong",
    color: "bg-emerald-500",
    textColor: "text-emerald-600",
    bgLight: "bg-emerald-50",
    icon: ShieldCheck,
  },
  5: {
    label: "Very Strong",
    color: "bg-green-600",
    textColor: "text-green-700",
    bgLight: "bg-green-50",
    icon: ShieldCheck,
  },
};

export default function StrengthMeter({ strength }) {
  if (!strength) return null;

  const config = strengthConfig[strength];
  const Icon = config.icon;

  return (
    <div className="space-y-2">
      {/* Label */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          Password Strength
        </span>
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${config.bgLight}`}>
          <Icon className={`w-3.5 h-3.5 ${config.textColor}`} />
          <span className={`text-xs font-semibold ${config.textColor}`}>
            {config.label}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={`
              h-2 
              flex-1 
              rounded-full 
              transition-all 
              duration-300
              ${level <= strength ? config.color : "bg-slate-200"}
            `}
          />
        ))}
      </div>
    </div>
  );
}