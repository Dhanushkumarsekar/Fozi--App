import { ChevronLeft, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/app/components/BottomNav";

const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "हिंदी (Hindi)" },
  { code: "mr", name: "मराठी (Marathi)" },
  { code: "ta", name: "தமிழ் (Tamil)" },
  { code: "te", name: "తెలుగు (Telugu)" },
  { code: "kn", name: "ಕನ್ನಡ (Kannada)" }
];

export function LanguageScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("en");

  return (
    <div className="min-h-screen bg-[#F6F1EA] pb-24">
      <div className="bg-white px-6 py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
          </button>
          <h1 className="text-2xl font-medium text-[#2C3531]">Language</h1>
        </div>
      </div>

      <div className="p-6 space-y-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setSelected(lang.code)}
            className={`w-full bg-white rounded-2xl p-4 flex items-center justify-between ${
              selected === lang.code ? "ring-2 ring-[#2F5D50]" : ""
            }`}
          >
            <span className="text-[#2C3531] font-medium">{lang.name}</span>
            {selected === lang.code && (
              <Check className="w-5 h-5 text-[#2F5D50]" />
            )}
          </button>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
