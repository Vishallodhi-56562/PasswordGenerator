import { useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";

export default function GenerateButton({ onGenerate, isLoading = false }) {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    if (!isLoading && onGenerate) {
      onGenerate();
    }
  };

  return (
    <button
      onClick={handleClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      disabled={isLoading}
      className={`
        group
        relative
        w-full
        py-4
        px-6
        rounded-xl
        font-semibold
        text-white
        tracking-wide
        overflow-hidden
        transition-all
        duration-300
        focus:outline-none
        focus:ring-2
        focus:ring-slate-400
        focus:ring-offset-2
        disabled:opacity-60
        disabled:cursor-not-allowed
        bg-gradient-to-r
        from-slate-800
        via-slate-900
        to-slate-800
        hover:from-slate-700
        hover:via-slate-800
        hover:to-slate-700
        shadow-lg
        shadow-slate-300
        hover:shadow-xl
        hover:shadow-slate-400/30
        ${isPressed ? "scale-[0.98]" : "hover:scale-[1.01]"}
      `}
    >
      {/* Shine effect */}
      <div 
        className="
          absolute 
          inset-0 
          bg-gradient-to-r 
          from-transparent 
          via-white/10 
          to-transparent 
          -translate-x-full 
          group-hover:translate-x-full 
          transition-transform 
          duration-700
        " 
      />

      {/* Top highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Content */}
      <span className="relative flex items-center justify-center gap-2">
        {isLoading ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
            <span>Generate Password</span>
          </>
        )}
      </span>
    </button>
  );
}