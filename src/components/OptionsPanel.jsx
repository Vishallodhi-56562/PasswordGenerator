export default function OptionsPanel({ options, setOptions }) {
  return (
    <div className="grid grid-cols-2 gap-3 text-sm text-cyan-200 mb-6">
      {Object.keys(options).map((key) => (
        <label key={key} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={options[key]}
            onChange={() =>
              setOptions({ ...options, [key]: !options[key] })
            }
            className="accent-cyan-400"
          />
          {key.replace("excludeSimilar", "Exclude Similar")}
        </label>
      ))}
    </div>
  );
}
