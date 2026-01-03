export default function GenerateButton({ onGenerate }) {
  return (
    <button
      onClick={onGenerate}
      className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400 font-extrabold hover:scale-105 transition"
    >
      GENERATE
    </button>
  );
}
