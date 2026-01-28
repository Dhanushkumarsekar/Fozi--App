import { ChevronLeft, Package, DollarSign, ShoppingBag, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function SellerDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "My Products", value: "24", icon: ShoppingBag, color: "bg-[#2F5D50]" },
    { label: "Orders", value: "156", icon: Package, color: "bg-[#8B9871]" },
    { label: "Revenue", value: "₹3.2L", icon: DollarSign, color: "bg-[#8BA888]" }
  ];

  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      <div className="bg-white px-6 py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 rounded-full bg-[#F6F1EA] flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-[#2F5D50]" />
          </button>
          <h1 className="text-2xl font-medium text-[#2C3531]">Seller Dashboard</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-2xl p-5 flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-7 h-7 text-[#F6F1EA]" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-[#2C3531]">{stat.value}</p>
                  <p className="text-sm text-[#6B7468]">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button className="w-full py-4 rounded-full bg-[#2F5D50] text-[#F6F1EA] font-medium flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Add New Product
        </button>

        <div className="space-y-3">
          <h2 className="text-lg font-medium text-[#2C3531]">Recent Orders</h2>
          <div className="bg-white rounded-2xl p-4 text-center text-[#6B7468]">
            No recent orders
          </div>
        </div>
      </div>
    </div>
  );
}
