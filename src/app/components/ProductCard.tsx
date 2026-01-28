import { Heart } from "lucide-react";
import { useState } from "react";
import { Product } from "@/app/data/mockData";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div 
      className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-2xl"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-3 right-3 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${
              isWishlisted
                ? "fill-[#A85454] text-[#A85454]"
                : "text-[#6B7468]"
            }`}
          />
        </button>
        {product.discount && (
          <div className="absolute top-3 left-3 bg-[#2F5D50] text-[#F6F1EA] px-3 py-1 rounded-full text-xs font-medium">
            {product.discount}% OFF
          </div>
        )}
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="font-medium text-[#2C3531]">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-[#2F5D50]">
            ₹{product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-[#6B7468] line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
