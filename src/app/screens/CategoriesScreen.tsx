import { ChevronRight, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/app/components/BottomNav";
import { categories } from "@/app/data/mockData";

export function CategoriesScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F6F1EA] pb-24">
      <div className="bg-white px-6 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-medium text-[#2C3531]">Categories</h1>
          <button className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5 text-[#2F5D50]" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => navigate(`/products?category=${category.name}`)}
            className="bg-white rounded-3xl p-6 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#F6F1EA] flex items-center justify-center text-3xl">
              {category.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-[#2C3531] mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-[#6B7468]">{category.description}</p>
            </div>
            <ChevronRight className="w-6 h-6 text-[#6B7468]" />
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
