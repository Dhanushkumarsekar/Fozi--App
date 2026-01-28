import { ChevronRight, User, Package, Heart, MapPin, Globe, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/app/components/BottomNav";
import { mockUser } from "@/app/data/mockData";

export function ProfileScreen() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Package, label: "My Orders", path: "/orders" },
    { icon: Heart, label: "Wishlist", path: "/wishlist" },
    { icon: MapPin, label: "Addresses", path: "/addresses" },
    { icon: Globe, label: "Language", path: "/language" }
  ];

  return (
    <div className="min-h-screen bg-[#F6F1EA] pb-24">
      <div className="bg-white px-6 py-8">
        <h1 className="text-2xl font-medium text-[#2C3531] mb-6">Profile</h1>
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-[#2F5D50] flex items-center justify-center">
            <User className="w-10 h-10 text-[#F6F1EA]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#2C3531]">
              {mockUser.name}
            </h2>
            <p className="text-[#6B7468]">{mockUser.email}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F6F1EA] flex items-center justify-center">
                <Icon className="w-6 h-6 text-[#2F5D50]" />
              </div>
              <span className="flex-1 text-left text-[#2C3531] font-medium">
                {item.label}
              </span>
              <ChevronRight className="w-5 h-5 text-[#6B7468]" />
            </button>
          );
        })}

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
        >
          <div className="w-12 h-12 rounded-xl bg-[#A85454]/10 flex items-center justify-center">
            <LogOut className="w-6 h-6 text-[#A85454]" />
          </div>
          <span className="flex-1 text-left text-[#A85454] font-medium">
            Logout
          </span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
