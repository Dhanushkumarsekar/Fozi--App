import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1719175936556-dbd05e415913?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2OTE1MTE5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Discover Signature Scents",
    description: "Explore our curated collection of luxury fragrances"
  },
  {
    image: "https://images.unsplash.com/photo-1759794108525-94ff060da692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwZnJhZ3JhbmNlJTIwc3BsYXNofGVufDF8fHx8MTc2OTE1OTA1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Crafted for Every Mood",
    description: "Find the perfect fragrance for every occasion"
  },
  {
    image: "https://images.unsplash.com/photo-1704961212944-524f56df23fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZXxlbnwxfHx8fDE3NjkwNzg5NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Luxury Made Accessible",
    description: "Premium quality at prices that make sense"
  }
];

export function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const handleSkip = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#F6F1EA] flex flex-col">
      <div className="flex-1 relative">
        <img
          src={slides[currentSlide].image}
          alt={slides[currentSlide].title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F6F1EA] via-transparent to-transparent" />
      </div>
      
      <div className="bg-[#F6F1EA] p-8 space-y-6">
        <div className="flex justify-center gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "w-8 bg-[#2F5D50]"
                  : "w-2 bg-[#2F5D50]/30"
              }`}
            />
          ))}
        </div>
        
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-medium text-[#2C3531]">
            {slides[currentSlide].title}
          </h2>
          <p className="text-[#6B7468]">
            {slides[currentSlide].description}
          </p>
        </div>
        
        <div className="flex gap-4">
          <button
            onClick={handleSkip}
            className="flex-1 py-4 rounded-full border border-[#2F5D50] text-[#2F5D50] font-medium"
          >
            Skip
          </button>
          <button
            onClick={handleNext}
            className="flex-1 py-4 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium flex items-center justify-center gap-2"
          >
            {currentSlide === slides.length - 1 ? "Get Started" : "Continue"}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
