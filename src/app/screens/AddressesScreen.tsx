import { ChevronLeft, MapPin, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BottomNav } from "@/app/components/BottomNav";

const addresses = [
  {
    id: 1,
    type: "Home",
    address: "123 Main Street, Koramangala, Bangalore, Karnataka 560034",
    isDefault: true
  },
  {
    id: 2,
    type: "Office",
    address: "456 Tech Park, Whitefield, Bangalore, Karnataka 560066",
    isDefault: false
  }
];

export function AddressesScreen() {
  const navigate = useNavigate();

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
          <h1 className="text-2xl font-medium text-[#2C3531]">Addresses</h1>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="bg-white rounded-2xl p-4">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-[#2F5D50] flex-shrink-0 mt-1" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium text-[#2C3531]">{addr.type}</p>
                  {addr.isDefault && (
                    <span className="text-xs bg-[#2F5D50] text-[#F6F1EA] px-2 py-0.5 rounded-full">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#6B7468] leading-relaxed">
                  {addr.address}
                </p>
              </div>
            </div>
          </div>
        ))}

        <button className="w-full py-4 rounded-2xl border border-[#2F5D50] text-[#2F5D50] font-medium flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          Add New Address
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
