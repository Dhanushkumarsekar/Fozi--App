import { useState } from "react";
import { ChevronLeft, MapPin, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function CheckoutScreen() {
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState("");

  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      <div className="bg-white px-6 py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
          </button>
          <h1 className="text-2xl font-medium text-[#2C3531]">Checkout</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Address Section */}
        <div className="space-y-3">
          <h2 className="text-lg font-medium text-[#2C3531]">Delivery Address</h2>
          <div className="bg-white rounded-2xl p-4 border-2 border-[#2F5D50]">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-[#2F5D50] flex-shrink-0 mt-1" />
              <div className="flex-1">
                <p className="font-medium text-[#2C3531] mb-1">Home</p>
                <p className="text-sm text-[#6B7468] leading-relaxed">
                  123 Main Street, Koramangala, Bangalore, Karnataka 560034
                </p>
              </div>
            </div>
          </div>
          <button className="w-full py-3 rounded-2xl border border-[#2F5D50] text-[#2F5D50] font-medium flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            Add New Address
          </button>
        </div>

        {/* Order Summary */}
        <div className="space-y-3">
          <h2 className="text-lg font-medium text-[#2C3531]">Order Summary</h2>
          <div className="bg-white rounded-2xl p-4 space-y-3">
            <div className="flex justify-between text-[#6B7468]">
              <span>Subtotal</span>
              <span>₹9,498</span>
            </div>
            <div className="flex justify-between text-[#6B7468]">
              <span>Shipping</span>
              <span className="text-[#8BA888]">Free</span>
            </div>
            <div className="flex justify-between text-xl font-semibold text-[#2C3531] pt-3 border-t border-[#2F5D50]/15">
              <span>Total</span>
              <span>₹9,498</span>
            </div>
          </div>
        </div>

        {/* Coupon */}
        <div className="space-y-3">
          <h2 className="text-lg font-medium text-[#2C3531]">Apply Coupon</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Enter coupon code"
              className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#2F5D50]/15 focus:border-[#2F5D50] outline-none"
            />
            <button className="px-6 py-3 rounded-2xl bg-[#2F5D50] text-[#F6F1EA] font-medium">
              Apply
            </button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-3">
          <h2 className="text-lg font-medium text-[#2C3531]">Payment Method</h2>
          <div className="space-y-2">
            {["Cash on Delivery", "Credit/Debit Card", "UPI", "Net Banking"].map((method) => (
              <label key={method} className="flex items-center gap-3 bg-white rounded-2xl p-4 cursor-pointer">
                <input type="radio" name="payment" className="w-5 h-5 text-[#2F5D50]" />
                <span className="text-[#2C3531]">{method}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#2F5D50]/15 p-6 safe-area-bottom">
        <button
          onClick={() => navigate("/order-success")}
          className="w-full max-w-md mx-auto py-4 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
