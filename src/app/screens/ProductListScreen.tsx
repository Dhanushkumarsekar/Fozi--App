import { ChevronLeft, SlidersHorizontal } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ProductCard } from "@/app/components/ProductCard";
import { BottomNav } from "@/app/components/BottomNav";
import { products } from "@/app/data/mockData";

export function ProductListScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const filteredProducts = category
    ? products.filter(p => p.category === category)
    : products;

  return (
    <div className="min-h-screen bg-[#F6F1EA] pb-24">
      <div className="bg-white px-6 py-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center">
            <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
          </button>
          <h1 className="text-2xl font-medium text-[#2C3531] flex-1">
            {category || "All Products"}
          </h1>
          <button className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5 text-[#2F5D50]" />
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => navigate(`/product/${product.id}`)}
            />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
