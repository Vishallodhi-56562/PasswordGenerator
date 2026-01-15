import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, Trash2, Search } from "lucide-react";
import PasswordCard from "../PasswordCard";

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("passwords")) || [];
    setItems(data);
  }, []);

  const deleteItem = (id) => {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    localStorage.setItem("passwords", JSON.stringify(updated));
  };

  const renameItem = (id, newName) => {
    const updated = items.map((i) =>
      i.id === id ? { ...i, name: newName } : i
    );
    setItems(updated);
    localStorage.setItem("passwords", JSON.stringify(updated));
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete all saved passwords?")) {
      setItems([]);
      localStorage.removeItem("passwords");
    }
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/")}
              className="
                flex 
                items-center 
                gap-2 
                px-4 
                py-2 
                rounded-xl
                text-slate-600
                hover:text-slate-800
                hover:bg-slate-100
                transition-colors
                duration-200
              "
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-medium">Back</span>
            </button>

            {items.length > 0 && (
              <button
                onClick={clearAll}
                className="
                  flex 
                  items-center 
                  gap-2 
                  px-4 
                  py-2 
                  rounded-xl
                  text-red-600
                  hover:text-red-700
                  hover:bg-red-50
                  transition-colors
                  duration-200
                "
              >
                <Trash2 className="w-4 h-4" />
                <span className="font-medium">Clear All</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-800 shadow-lg mb-4">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Saved Passwords</h1>
          <p className="text-slate-500 mt-1">
            {items.length} password{items.length !== 1 ? "s" : ""} saved
          </p>
        </div>

        {/* Search */}
        {items.length > 0 && (
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search passwords..."
              className="
                w-full
                pl-11
                pr-4
                py-3
                rounded-xl
                bg-white
                border
                border-slate-200
                text-slate-700
                placeholder:text-slate-400
                focus:outline-none
                focus:ring-2
                focus:ring-slate-300
                focus:border-transparent
                transition-all
                duration-200
              "
            />
          </div>
        )}

        {/* Empty state */}
        {items.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
              <Shield className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-2">
              No saved passwords
            </h3>
            <p className="text-slate-500 mb-6">
              Generate and save your first password to see it here
            </p>
            <button
              onClick={() => navigate("/")}
              className="
                px-6
                py-3
                rounded-xl
                bg-slate-800
                text-white
                font-semibold
                hover:bg-slate-700
                transition-colors
                duration-200
              "
            >
              Generate Password
            </button>
          </div>
        )}

        {/* Password list */}
      

        {filteredItems.length > 0 && (
          <div className="space-y-3">

            {filteredItems.map((item) => (
              <PasswordCard
                key={item.id}
                item={item}
                onDelete={deleteItem}
                onRename={renameItem}
              />
            ))}
          </div>
        )}

        {/* No results */}
        {items.length > 0 && filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No passwords match your search</p>
          </div>
        )}
      </div>
    </div>
  );
}