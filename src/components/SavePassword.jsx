const savePassword = () => {
  if (!password) return;
  if (!label.trim()) return alert("Enter a name");

  const stored = JSON.parse(localStorage.getItem("passwords")) || [];

  const newEntry = {
    id: uuid(),
    name: label,
    value: password,
    strength,
    createdAt: Date.now(),
  };

  localStorage.setItem(
    "passwords",
    JSON.stringify([newEntry, ...stored])
  );

  setLabel("");
  alert("Saved");
};
