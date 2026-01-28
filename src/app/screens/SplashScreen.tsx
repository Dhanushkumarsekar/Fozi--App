import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F6F1EA] flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-serif text-[#2F5D50] tracking-wider">
          FOZI
        </h1>
        <p className="text-[#6B7468] text-sm tracking-widest uppercase">
          Luxury Fragrances
        </p>
      </div>
    </div>
  );
}
