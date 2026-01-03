import toast from "react-hot-toast";

export default function PasswordOutput({ password }) {
  const copy = () => {
    navigator.clipboard.writeText(password);
    toast.success("Copied");
  };

  return (
    <div className="flex flex-col sm:flex-row w-full gap-2 mb-4">
      <input
        value={password}
        readOnly
        className="flex-1 px-4 py-3 rounded-xl bg-black/70 text-cyan-300 border border-cyan-400"
        placeholder="Generate your key"
      />
      <button
        onClick={copy}
        className="px-4 py-3 rounded-xl bg-cyan-400 font-bold hover:scale-105 transition"
      >
        COPY
      </button>
    </div>
  );
}
