import { useState } from "react";
import toast from "react-hot-toast";
import { Copy, Check, Eye, EyeOff } from "lucide-react";

export default function PasswordOutput({ password }) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(true);

  const copy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-50 border border-slate-200">
        {/* Password display */}
        <div className="flex-1 relative">
          <input
            value={visible ? password : password.replace(/./g, "•")}
            readOnly
            className="
              w-full 
              px-4 
              py-3 
              rounded-lg 
              bg-transparent 
              text-slate-800 
              font-mono 
              text-lg
              tracking-wider
              focus:outline-none
              placeholder:text-slate-400
              placeholder:font-sans
              placeholder:text-base
              placeholder:tracking-normal
            "
            placeholder="Click generate to create password"
          />
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1 pr-1">
          {/* Visibility toggle */}
          <button
            onClick={() => setVisible(!visible)}
            className="
              p-2.5 
              rounded-lg 
              text-slate-400 
              hover:text-slate-600 
              hover:bg-slate-100
              transition-colors
              duration-200
            "
            title={visible ? "Hide password" : "Show password"}
          >
            {visible ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>

          {/* Copy button */}
          <button
            onClick={copy}
            disabled={!password}
            className={`
              p-2.5 
              rounded-lg 
              font-semibold
              transition-all
              duration-200
              ${password 
                ? copied 
                  ? "bg-green-500 text-white" 
                  : "bg-slate-800 text-white hover:bg-slate-700" 
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }
            `}
            title="Copy to clipboard"
          >
            {copied ? (
              <Check className="w-4 h-4" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}