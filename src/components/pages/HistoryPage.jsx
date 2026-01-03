import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PasswordCard from "../password/PasswordCard.jsx";

export default function HistoryPage() {
  const [items, setItems] = useState([]);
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

  return (
    <div className="min-h-screen bg-black p-6 text-cyan-200">
      <button
        onClick={() => navigate("/")}
        className="mb-4 border border-cyan-400 px-4 py-2 rounded"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-6">Saved Passwords</h1>

      {items.length === 0 && <p>No saved passwords</p>}

      <div className="space-y-3">
        {items.map((item) => (
          <PasswordCard
            key={item.id}
            item={item}
            onDelete={deleteItem}
            onRename={renameItem}
          />
        ))}
      </div>
    </div>
  );
}
