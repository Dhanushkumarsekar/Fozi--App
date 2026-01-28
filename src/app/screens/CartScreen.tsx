import { useState } from "react";
import { ChevronLeft, Trash2, Plus, Minus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/app/components/BottomNav";
import { products } from "@/app/data/mockData";

interface CartItem {
  product: typeof products[0];
  quantity: number;
}

export function CartScreen() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: products[0], quantity: 1 },
    { product: products[2], quantity: 1 }
  ]);

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setCartItems(items => items.filter(item => item.product.id !== productId));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#F6F1EA] pb-48">
      <div className="bg-white px-6 py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
          </button>
          <h1 className="text-2xl font-medium text-[#2C3531]">
            Cart ({cartItems.length})
          </h1>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-96 space-y-4">
          <p className="text-[#6B7468] text-lg">Your cart is empty</p>
          <button
            onClick={() => navigate("/home")}
            className="px-8 py-3 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.product.id}
              className="bg-white rounded-3xl p-4 flex gap-4"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-24 h-24 object-cover rounded-2xl"
              />
              <div className="flex-1 space-y-2">
                <h3 className="font-medium text-[#2C3531]">
                  {item.product.name}
                </h3>
                <p className="text-lg font-semibold text-[#2F5D50]">
                  ₹{item.product.price}
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.product.id, -1)}
                    className="w-8 h-8 rounded-full bg-[#F6F1EA] flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4 text-[#2F5D50]" />
                  </button>
                  <span className="text-sm font-medium text-[#2C3531] w-6 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, 1)}
                    className="w-8 h-8 rounded-full bg-[#2F5D50] flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4 text-[#F6F1EA]" />
                  </button>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.product.id)}
                className="self-start w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
              >
                <Trash2 className="w-5 h-5 text-[#A85454]" />
              </button>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-[#2F5D50]/15 p-6 safe-area-bottom">
          <div className="max-w-md mx-auto space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[#6B7468]">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6B7468]">
                <span>Shipping</span>
                <span className="text-[#8BA888]">Free</span>
              </div>
              <div className="flex justify-between text-xl font-semibold text-[#2C3531] pt-2 border-t border-[#2F5D50]/15">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="w-full py-4 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
