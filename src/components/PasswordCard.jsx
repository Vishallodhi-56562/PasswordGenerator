import { useState } from "react";
import { 
  Copy, 
  Check, 
  Trash2, 
  Edit3, 
  Eye, 
  EyeOff,
  MoreVertical,
  X
} from "lucide-react";
import toast from "react-hot-toast";

const strengthLabels = {
  1: { label: "Very Weak", color: "bg-red-100 text-red-600" },
  2: { label: "Weak", color: "bg-orange-100 text-orange-600" },
  3: { label: "Fair", color: "bg-amber-100 text-amber-600" },
  4: { label: "Strong", color: "bg-emerald-100 text-emerald-600" },
  5: { label: "Very Strong", color: "bg-green-100 text-green-700" },
};

export default function PasswordCard({ item, onDelete, onRename }) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [showMenu, setShowMenu] = useState(false);

  const copyPassword = () => {
    navigator.clipboard.writeText(item.value);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRename = () => {
    if (editName.trim()) {
      onRename(item.id, editName.trim());
      setIsEditing(false);
      toast.success("Renamed successfully");
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${item.name}"?`)) {
      onDelete(item.id);
      toast.success("Password deleted");
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const strengthConfig = strengthLabels[item.strength] || strengthLabels[1];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-100">
        {isEditing ? (
          <div className="flex items-center gap-2 flex-1">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRename()}
              className="
                flex-1
                px-3
                py-1.5
                rounded-lg
                border
                border-slate-300
                text-slate-700
                focus:outline-none
                focus:ring-2
                focus:ring-slate-300
              "
              autoFocus
            />
            <button
              onClick={handleRename}
              className="p-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditName(item.name);
              }}
              className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <div>
              <h3 className="font-semibold text-slate-800">{item.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {formatDate(item.createdAt)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${strengthConfig.color}`}>
                {strengthConfig.label}
              </span>

              {/* Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {showMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowMenu(false)}
                    />
                    <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-20">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setShowMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                      >
                        <Edit3 className="w-4 h-4" />
                        Rename
                      </button>
                      <button
                        onClick={() => {
                          handleDelete();
                          setShowMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Password */}
      <div className="p-4 flex items-center gap-3">
        <div className="flex-1 font-mono text-slate-700 bg-slate-50 rounded-xl px-4 py-3 truncate">
          {visible ? item.value : "•".repeat(Math.min(item.value.length, 24))}
        </div>

        <button
          onClick={() => setVisible(!visible)}
          className="p-3 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
        >
          {visible ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>

        <button
          onClick={copyPassword}
          className={`
            p-3 
            rounded-xl 
            transition-all
            duration-200
            ${copied 
              ? "bg-green-500 text-white" 
              : "bg-slate-800 text-white hover:bg-slate-700"
            }
          `}
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}