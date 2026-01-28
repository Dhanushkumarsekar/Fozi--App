import { useState } from "react";
import { ChevronLeft, Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { products } from "@/app/data/mockData";

export function ProductDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return <div>Product not found</div>;
  }

  const images = [product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      {/* Header */}
      <div className="bg-white px-6 py-6 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
        </button>
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
        >
          <Heart
            className={`w-5 h-5 ${
              isWishlisted
                ? "fill-[#A85454] text-[#A85454]"
                : "text-[#6B7468]"
            }`}
          />
        </button>
      </div>

      {/* Product Image */}
      <div className="bg-white px-6 pb-6">
        <img
          src={images[selectedImage]}
          alt={product.name}
          className="w-full h-80 object-cover rounded-3xl"
        />
        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === selectedImage
                  ? "w-8 bg-[#2F5D50]"
                  : "bg-[#2F5D50]/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-medium text-[#2C3531] mb-2">
            {product.name}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-3xl font-semibold text-[#2F5D50]">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-[#6B7468] line-through">
                  ₹{product.originalPrice}
                </span>
                <span className="bg-[#2F5D50] text-[#F6F1EA] px-3 py-1 rounded-full text-sm font-medium">
                  {product.discount}% OFF
                </span>
              </>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-[#2C3531] mb-2">
            Description
          </h3>
          <p className="text-[#6B7468] leading-relaxed">{product.description}</p>
        </div>

        <div>
          <h3 className="text-lg font-medium text-[#2C3531] mb-3">Notes</h3>
          <div className="flex flex-wrap gap-2">
            {product.notes.map((note, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-white text-[#2C3531] text-sm border border-[#2F5D50]/20"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="bg-white rounded-2xl p-4 flex items-center justify-between">
          <span className="text-[#2C3531] font-medium">Quantity</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
            >
              <Minus className="w-5 h-5 text-[#2F5D50]" />
            </button>
            <span className="text-lg font-medium text-[#2C3531] w-8 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 rounded-full bg-[#2F5D50] flex items-center justify-center"
            >
              <Plus className="w-5 h-5 text-[#F6F1EA]" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#2F5D50]/15 p-6 safe-area-bottom">
        <div className="flex gap-4 max-w-md mx-auto">
          <button
            onClick={() => navigate("/cart")}
            className="flex-1 py-4 rounded-full border border-[#2F5D50] text-[#2F5D50] font-medium flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
          <button className="flex-1 py-4 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
