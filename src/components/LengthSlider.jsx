export default function LengthSlider({ length, setLength }) {
  return (
    <div className="mb-4">
      <label className="flex justify-between text-sm text-cyan-300 mb-1">
        <span>Length</span>
        <span className="font-bold">{length}</span>
      </label>
      <input
        type="range"
        min="6"
        max="32"
        value={length}
        onChange={(e) => setLength(+e.target.value)}
        className="w-full accent-cyan-400"
      />
    </div>
  );
}
