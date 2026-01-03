
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Howl } from "howler";
import { useNavigate } from "react-router-dom";
import { v4 as uuid } from "uuid";

import PasswordOutput from "./PasswordOutput";
import StrengthMeter from "./StrengthMeter";
import LengthSlider from "./LengthSlider";
import OptionsPanel from "./OptionsPanel";
import GenerateButton from "./GenerateButton";
import ParticlesBG from "./ParticlesBG";
import PasswordHistory from "./PasswordHistory";






export default function PasswordGenerator() {
    const [label, setLabel] = useState("");
const navigate = useNavigate();
  const [length, setLength] = useState(16);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeSimilar: true,
  });

  const charSets = {
    uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
    lowercase: "abcdefghijkmnopqrstuvwxyz",
    numbers: "23456789",
    symbols: "!@#$%^&*()_+-=[]{}<>?",
  };

  const generatePassword = async() => {
    generateSound.play();

    let chars = "";
    Object.keys(charSets).forEach((key) => {
      if (options[key]) chars += charSets[key];
    });

    if (!chars) return toast.error("Select at least one option");

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }

    setPassword(result);
    const newEntry = {
    value: result,
    length,
    strength,
    createdAt: new Date(),
  };

  setHistory((prev) => [newEntry, ...prev].slice(0, 10));

  await saveToBackend(result, strength);

    toast.success("Password Generated");
  };

  useEffect(() => {
    let pool = 0;
    if (options.uppercase) pool += 26;
    if (options.lowercase) pool += 26;
    if (options.numbers) pool += 8;
    if (options.symbols) pool += 19;

    const entropy = Math.log2(pool ** length);
    if (entropy < 50) setStrength(1);
    else if (entropy < 80) setStrength(2);
    else if (entropy < 120) setStrength(3);
    else if (entropy < 160) setStrength(4);
    else setStrength(5);
  }, [length, options]);

  const generateSound = new Howl({
  src: ["/sounds/generate.mp3"],
  volume: 0.3,
});

const [history, setHistory] = useState([]);

const saveToBackend = async (password, strength) => {
  try {
    await fetch("http://localhost:5000/api/password/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, strength }),
    });
  } catch (err) {
    console.error(err);
  }
};

const savePassword = () => {
  if (!password) {
    alert("Generate a password first");
    return;
  }

  if (!label.trim()) {
    alert("Enter a name");
    return;
  }

  const stored = JSON.parse(localStorage.getItem("passwords")) || [];

  const newEntry = {
    id: crypto.randomUUID(),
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
  alert("Password saved");
};



  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center p-4">
      <ParticlesBG />

      <div className="relative z-10 w-full max-w-md rounded-3xl p-6 bg-black/50 backdrop-blur border border-cyan-400/30 shadow-[0_0_50px_#0ff]">
        <h1 className="text-center text-3xl font-extrabold text-cyan-300 mb-6">
          CYBER CHAKRA
        </h1>

        <PasswordOutput password={password} />
        <StrengthMeter strength={strength} />
        <LengthSlider length={length} setLength={setLength} />
        <OptionsPanel options={options} setOptions={setOptions} />
        <GenerateButton onGenerate={generatePassword} />
          <PasswordHistory history={history} />

        <Toaster position="top-center" />

        <input
  value={label}
  onChange={(e) => setLabel(e.target.value)}
  placeholder="Name (e.g. Gmail, AWS)"
  className="w-full mb-3 px-4 py-2 rounded-lg bg-black/70 border border-cyan-400 text-cyan-200"
/>

<div className="flex gap-2 mb-6">
  <button
    onClick={savePassword}
    className="flex-1 py-2 rounded-lg bg-cyan-400 font-bold"
  >
    SAVE
  </button>

  <button
    onClick={() => navigate("/history")}
    className="flex-1 py-2 rounded-lg border border-cyan-400 text-cyan-300"
  >
    HISTORY
  </button>
</div>

      </div>
    </div>
  );
}
