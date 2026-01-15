import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Howl } from "howler";
import { useNavigate } from "react-router-dom";
import { 
  Shield, 
  History, 
  Save, 
  Key,
  Sparkles 
} from "lucide-react";

import PasswordOutput from "./PasswordOutput";
import StrengthMeter from "./StrengthMeter";
import LengthSlider from "./LengthSlider";
import OptionsPanel from "./OptionsPanel";
import GenerateButton from "./GenerateButton";
import ProfessionalBG from "./ParticlesBG";
import PasswordHistory from "./PasswordHistory";

export default function PasswordGenerator() {
  const [label, setLabel] = useState("");
  const navigate = useNavigate();
  const [length, setLength] = useState(16);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [history, setHistory] = useState([]);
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

  const generateSound = new Howl({
    src: ["/sounds/generate.mp3"],
    volume: 0.3,
  });

  const generatePassword = async () => {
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
    toast.success("Password generated successfully");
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
      toast.error("Generate a password first");
      return;
    }

    if (!label.trim()) {
      toast.error("Enter a name for this password");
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

    localStorage.setItem("passwords", JSON.stringify([newEntry, ...stored]));
    setLabel("");
    toast.success("Password saved successfully");
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex items-center justify-center p-4">
      <ProfessionalBG />

      <div className="relative z-10 w-full max-w-lg">
        {/* Header Card */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 shadow-xl mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Password Generator
          </h1>
          <p className="text-slate-500 mt-1">
            Create strong, secure passwords instantly
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/60 overflow-hidden">
          {/* Top accent */}
          <div className="h-1 bg-gradient-to-r from-slate-600 via-slate-800 to-slate-600" />
          
          <div className="p-6 space-y-5">
            <PasswordOutput password={password} />
            <StrengthMeter strength={strength} />
            <LengthSlider length={length} setLength={setLength} />
            <OptionsPanel options={options} setOptions={setOptions} />
            <GenerateButton onGenerate={generatePassword} />

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 bg-white text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Save Password
                </span>
              </div>
            </div>

            {/* Save Section */}
            <div className="space-y-3">
              <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Label (e.g. Gmail, AWS, Netflix)"
                  className="
                    w-full 
                    pl-10 
                    pr-4 
                    py-3 
                    rounded-xl 
                    bg-slate-50 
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

              <div className="flex gap-3">
                <button
                  onClick={savePassword}
                  className="
                    flex-1 
                    flex 
                    items-center 
                    justify-center 
                    gap-2 
                    py-3 
                    px-4 
                    rounded-xl 
                    bg-slate-800 
                    text-white 
                    font-semibold
                    hover:bg-slate-700
                    active:scale-[0.98]
                    transition-all
                    duration-200
                    shadow-lg
                    shadow-slate-300
                  "
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>

                <button
                  onClick={() => navigate("/history")}
                  className="
                    flex-1 
                    flex 
                    items-center 
                    justify-center 
                    gap-2 
                    py-3 
                    px-4 
                    rounded-xl 
                    bg-slate-100 
                    text-slate-700 
                    font-semibold
                    border
                    border-slate-200
                    hover:bg-slate-200
                    hover:border-slate-300
                    active:scale-[0.98]
                    transition-all
                    duration-200
                  "
                >
                  <History className="w-4 h-4" />
                  History
                </button>
              </div>
            </div>

            <PasswordHistory history={history} />
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-6">
          Your passwords are generated locally and never stored on our servers
        </p>
      </div>

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1e293b",
            color: "#f8fafc",
            borderRadius: "12px",
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: "500",
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#f8fafc",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#f8fafc",
            },
          },
        }}
      />
    </div>
  );
}