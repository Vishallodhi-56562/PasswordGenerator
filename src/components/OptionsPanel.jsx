import { Check } from "lucide-react";

const optionLabels = {
  uppercase: { label: "Uppercase", example: "A-Z" },
  lowercase: { label: "Lowercase", example: "a-z" },
  numbers: { label: "Numbers", example: "0-9" },
  symbols: { label: "Symbols", example: "!@#$" },
  excludeSimilar: { label: "Exclude Similar", example: "il1Lo0O" },
};

export default function OptionsPanel({ options, setOptions }) {
  const toggleOption = (key) => {
    setOptions({ ...options, [key]: !options[key] });
  };

  return (
    <div className="space-y-3">
      <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">
        Character Types
      </label>

      <div className="grid grid-cols-2 gap-2">
        {Object.keys(options).map((key) => {
          const isChecked = options[key];
          const config = optionLabels[key];

          return (
            <button
              key={key}
              onClick={() => toggleOption(key)}
              className={`
                group
                relative
                flex
                items-center
                gap-3
                p-3
                rounded-xl
                border
                transition-all
                duration-200
                ${isChecked 
                  ? "bg-slate-800 border-slate-800 text-white" 
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }
              `}
            >
              {/* Checkbox */}
              <div
                className={`
                  flex
                  items-center
                  justify-center
                  w-5
                  h-5
                  rounded-md
                  border-2
                  transition-all
                  duration-200
                  ${isChecked 
                    ? "bg-white border-white" 
                    : "border-slate-300 group-hover:border-slate-400"
                  }
                `}
              >
                {isChecked && (
                  <Check className="w-3 h-3 text-slate-800" strokeWidth={3} />
                )}
              </div>

              {/* Label */}
              <div className="flex flex-col items-start">
                <span className="text-sm font-medium">{config.label}</span>
                <span 
                  className={`
                    text-xs 
                    font-mono
                    ${isChecked ? "text-slate-300" : "text-slate-400"}
                  `}
                >
                  {config.example}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}