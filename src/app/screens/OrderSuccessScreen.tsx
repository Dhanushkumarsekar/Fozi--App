import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function OrderSuccessScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F6F1EA] flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-24 h-24 mx-auto rounded-full bg-[#8BA888]/20 flex items-center justify-center">
          <CheckCircle className="w-16 h-16 text-[#8BA888]" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-medium text-[#2C3531]">
            Order Placed Successfully!
          </h1>
          <p className="text-[#6B7468]">
            Your order has been confirmed and will be delivered soon
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4">
          <p className="text-sm text-[#6B7468] mb-1">Order ID</p>
          <p className="text-lg font-medium text-[#2C3531]">ORD123456789</p>
        </div>
        <div className="space-y-3 pt-4">
          <button
            onClick={() => navigate("/orders")}
            className="w-full py-4 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium"
          >
            View Order
          </button>
          <button
            onClick={() => navigate("/home")}
            className="w-full py-4 rounded-full border border-[#2F5D50] text-[#2F5D50] font-medium"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
