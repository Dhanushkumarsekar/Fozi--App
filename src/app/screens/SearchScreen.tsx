import { useState } from "react";
import { ChevronLeft, Search, SlidersHorizontal, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ProductCard } from "@/app/components/ProductCard";
import { products } from "@/app/data/mockData";

export function SearchScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = searchQuery
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      <div className="bg-white px-6 py-6 space-y-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center flex-shrink-0"
          >
            <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7468]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fragrances..."
              className="w-full pl-12 pr-12 py-3 rounded-full bg-[#F6F1EA] border border-[#2F5D50]/15 focus:border-[#2F5D50] outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <X className="w-5 h-5 text-[#6B7468]" />
              </button>
            )}
          </div>
          <button className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center flex-shrink-0">
            <SlidersHorizontal className="w-5 h-5 text-[#2F5D50]" />
          </button>
        </div>
      </div>

      {!searchQuery ? (
        <div className="p-6 space-y-4">
          <h3 className="text-lg font-medium text-[#2C3531]">Popular Searches</h3>
          <div className="flex flex-wrap gap-2">
            {["Rose", "Oud", "Citrus", "Floral", "Woody", "Fresh"].map((tag) => (
              <button
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="px-4 py-2 rounded-full bg-white border border-[#2F5D50]/20 text-[#2C3531] text-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[#6B7468]">No products found</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-[#6B7468] mb-4">
                {filteredProducts.length} results found
              </p>
              <div className="grid grid-cols-2 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={() => navigate(`/product/${product.id}`)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
