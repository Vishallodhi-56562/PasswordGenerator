import { Minus, Plus } from "lucide-react";

export default function LengthSlider({ length, setLength }) {
  const decreaseLength = () => {
    if (length > 6) setLength(length - 1);
  };

  const increaseLength = () => {
    if (length < 32) setLength(length + 1);
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          Password Length
        </label>
        <div className="flex items-center gap-2">
          {/* Decrease button */}
          <button
            onClick={decreaseLength}
            disabled={length <= 6}
            className="
              p-1.5 
              rounded-lg 
              bg-slate-100 
              text-slate-600
              hover:bg-slate-200
              disabled:opacity-40
              disabled:cursor-not-allowed
              transition-colors
              duration-200
            "
          >
            <Minus className="w-3.5 h-3.5" />
          </button>

          {/* Length display */}
          <span className="w-10 text-center text-lg font-bold text-slate-800">
            {length}
          </span>

          {/* Increase button */}
          <button
            onClick={increaseLength}
            disabled={length >= 32}
            className="
              p-1.5 
              rounded-lg 
              bg-slate-100 
              text-slate-600
              hover:bg-slate-200
              disabled:opacity-40
              disabled:cursor-not-allowed
              transition-colors
              duration-200
            "
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="relative">
        {/* Track background */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center">
          <div className="w-full h-2 bg-slate-200 rounded-full" />
        </div>

        {/* Filled track */}
        <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
          <div
            className="h-2 bg-slate-800 rounded-full transition-all duration-150"
            style={{ width: `${((length - 6) / (32 - 6)) * 100}%` }}
          />
        </div>

        {/* Input */}
        <input
          type="range"
          min="6"
          max="32"
          value={length}
          onChange={(e) => setLength(+e.target.value)}
          className="
            relative 
            w-full 
            h-2 
            appearance-none 
            bg-transparent 
            cursor-pointer
            z-10
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-5
            [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-white
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-slate-800
            [&::-webkit-slider-thumb]:shadow-md
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:duration-150
            [&::-webkit-slider-thumb]:hover:scale-110
            [&::-moz-range-thumb]:w-5
            [&::-moz-range-thumb]:h-5
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-white
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-slate-800
            [&::-moz-range-thumb]:shadow-md
            [&::-moz-range-thumb]:cursor-pointer
          "
        />
      </div>

      {/* Range labels */}
      <div className="flex justify-between text-xs text-slate-400">
        <span>6</span>
        <span>32</span>
      </div>
    </div>
  );
}