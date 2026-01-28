import { Search, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ProductCard } from "@/app/components/ProductCard";
import { BottomNav } from "@/app/components/BottomNav";
import { products } from "@/app/data/mockData";

export function HomeScreen() {
  const navigate = useNavigate();

  const limitedOffers = products.filter(p => p.discount).slice(0, 3);
  const bestCombos = products.slice(0, 4);
  const inStock = products.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#F6F1EA] pb-24">
      {/* Header */}
      <div className="bg-white px-6 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-serif text-[#2F5D50] tracking-wider">
            FOZI
          </h1>
          <button 
            onClick={() => navigate("/notifications")}
            className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
          >
            <Bell className="w-5 h-5 text-[#2F5D50]" />
          </button>
        </div>

        {/* Search Bar */}
        <div 
          onClick={() => navigate("/search")}
          className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#F6F1EA] cursor-pointer"
        >
          <Search className="w-5 h-5 text-[#6B7468]" />
          <span className="text-[#6B7468]">Search fragrances...</span>
        </div>
      </div>

      {/* Limited Time Offers */}
      <div className="px-6 py-8 space-y-4">
        <h2 className="text-xl font-medium text-[#2C3531]">Limited-Time Offers</h2>
        <div className="bg-[#2F5D50] rounded-3xl p-6 overflow-hidden">
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
            {limitedOffers.map((product) => (
              <div 
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                className="flex-shrink-0 w-64 bg-white/10 backdrop-blur rounded-2xl p-4 cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />
                <h3 className="text-[#F6F1EA] font-medium mb-1">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[#F6F1EA] font-semibold">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-[#F6F1EA]/60 text-sm line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>
                <div className="mt-2 inline-block bg-[#F6F1EA] text-[#2F5D50] px-3 py-1 rounded-full text-xs font-medium">
                  {product.discount}% OFF
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Combos */}
      <div className="px-6 py-4 space-y-4">
        <h2 className="text-xl font-medium text-[#2C3531]">Best Combos</h2>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {bestCombos.map((product) => (
            <div 
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="flex-shrink-0 w-32 cursor-pointer"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden mb-2 ring-2 ring-[#2F5D50]/20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-center text-[#2C3531] font-medium line-clamp-2">
                {product.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* In Stock Items */}
      <div className="px-6 py-4 space-y-4">
        <h2 className="text-xl font-medium text-[#2C3531]">In Stock</h2>
        <div className="grid grid-cols-2 gap-4">
          {inStock.map((product) => (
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
