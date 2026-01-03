import { useState } from "react";

export default function PasswordCard({ item, onDelete, onRename }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(item.name);

  return (
    <div className="border border-cyan-400/30 rounded-xl p-4 bg-black/60">
      {editing ? (
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-2 w-full bg-black border border-cyan-400 px-2 py-1"
        />
      ) : (
        <h2 className="font-bold text-lg">{item.name}</h2>
      )}

      <p className="text-sm truncate">{item.value}</p>

      <div className="flex gap-2 mt-3">
        {editing ? (
          <button
            onClick={() => {
              onRename(item.id, name);
              setEditing(false);
            }}
            className="px-3 py-1 bg-cyan-400 text-black rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="px-3 py-1 border border-cyan-400 rounded"
          >
            Rename
          </button>
        )}

        <button
          onClick={() => onDelete(item.id)}
          className="px-3 py-1 border border-red-500 text-red-400 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
