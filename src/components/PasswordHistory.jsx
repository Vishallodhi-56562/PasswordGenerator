import { useState } from "react";
import toast from "react-hot-toast";
import { Copy, Check, Clock } from "lucide-react";

export default function PasswordHistory({ history }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!history.length) return null;

  const copyPassword = (value, index) => {
    navigator.clipboard.writeText(value);
    setCopiedIndex(index);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const formatTime = (date) => {
    const now = new Date();
    const diff = Math.floor((now - new Date(date)) / 1000);
    
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className="space-y-3">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center">
          <span className="px-3 bg-white text-xs font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            Recent
          </span>
        </div>
      </div>

      {/* History list */}
      <div className="space-y-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
        {history.map((item, index) => (
          <div
            key={index}
            className="
              group
              flex 
              items-center 
              justify-between 
              gap-3
              p-3 
              rounded-xl 
              bg-slate-50 
              border 
              border-slate-100
              hover:bg-slate-100
              hover:border-slate-200
              transition-colors
              duration-200
            "
          >
            {/* Password */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-mono text-slate-700 truncate">
                {item.value}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {item.length} characters • {formatTime(item.createdAt)}
              </p>
            </div>

            {/* Copy button */}
            <button
              onClick={() => copyPassword(item.value, index)}
              className={`
                p-2
                rounded-lg
                transition-all
                duration-200
                ${copiedIndex === index
                  ? "bg-green-500 text-white"
                  : "text-slate-400 hover:text-slate-600 hover:bg-slate-200"
                }
              `}
            >
              {copiedIndex === index ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        ))}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
}