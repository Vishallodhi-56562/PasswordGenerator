import toast from "react-hot-toast";

export default function PasswordHistory({ history }) {
  if (!history.length) return null;

  return (
    <div className="mt-6">
      <h2 className="text-cyan-300 font-bold mb-2">History</h2>

      <div className="space-y-2 max-h-40 overflow-y-auto">
        {history.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-black/60 border border-cyan-400/30 rounded-lg px-3 py-2 text-sm"
          >
            <span className="text-cyan-200 truncate max-w-[70%]">
              {item.value}
            </span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(item.value);
                toast.success("Copied");
              }}
              className="text-cyan-400 hover:text-white"
            >
              Copy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
