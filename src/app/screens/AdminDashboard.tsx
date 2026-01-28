import { ChevronLeft, Users, Package, DollarSign, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Total Users", value: "12,543", icon: Users, color: "bg-[#2F5D50]" },
    { label: "Orders", value: "8,234", icon: Package, color: "bg-[#8B9871]" },
    { label: "Revenue", value: "₹45.2L", icon: DollarSign, color: "bg-[#8BA888]" },
    { label: "Growth", value: "+23%", icon: TrendingUp, color: "bg-[#6B7468]" }
  ];

  const menuItems = [
    "Manage Products",
    "Manage Orders",
    "Approve Sellers",
    "View Analytics"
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
          <h1 className="text-2xl font-medium text-[#2C3531]">Admin Dashboard</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-2xl p-5 space-y-3">
                <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-[#F6F1EA]" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-[#2C3531]">{stat.value}</p>
                  <p className="text-sm text-[#6B7468]">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-medium text-[#2C3531]">Quick Actions</h2>
          {menuItems.map((item) => (
            <button
              key={item}
              className="w-full bg-white rounded-2xl p-4 text-left text-[#2C3531] font-medium hover:shadow-md transition-shadow"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
