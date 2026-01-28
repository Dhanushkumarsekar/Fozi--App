import { ChevronLeft, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/app/components/BottomNav";
import { mockOrders } from "@/app/data/mockData";

export function OrdersScreen() {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-[#8BA888] text-[#F6F1EA]";
      case "Shipped":
        return "bg-[#8B9871] text-[#F6F1EA]";
      case "Pending":
        return "bg-[#6B7468] text-[#F6F1EA]";
      default:
        return "bg-[#E8E4DB] text-[#2C3531]";
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F1EA] pb-24">
      <div className="bg-white px-6 py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
          </button>
          <h1 className="text-2xl font-medium text-[#2C3531]">My Orders</h1>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {mockOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-3xl p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#F6F1EA] flex items-center justify-center">
                  <Package className="w-6 h-6 text-[#2F5D50]" />
                </div>
                <div>
                  <p className="font-medium text-[#2C3531] mb-1">
                    Order #{order.id}
                  </p>
                  <p className="text-sm text-[#6B7468]">
                    {new Date(order.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric"
                    })}
                  </p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </div>

            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#2C3531]">
                      {item.product.name}
                    </p>
                    <p className="text-sm text-[#6B7468]">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium text-[#2F5D50]">
                    ₹{item.product.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#2F5D50]/15 flex justify-between items-center">
              <span className="text-[#6B7468]">Total</span>
              <span className="text-lg font-semibold text-[#2C3531]">
                ₹{order.total}
              </span>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
