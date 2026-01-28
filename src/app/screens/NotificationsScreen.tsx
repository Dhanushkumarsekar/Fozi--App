import { ChevronLeft, Package, Tag, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const notifications = [
  {
    id: 1,
    type: "order",
    title: "Order Delivered",
    message: "Your order #ORD001 has been delivered successfully",
    time: "2 hours ago",
    icon: Package
  },
  {
    id: 2,
    type: "offer",
    title: "New Offer Available",
    message: "Get 30% off on all floral fragrances this weekend",
    time: "5 hours ago",
    icon: Tag
  },
  {
    id: 3,
    type: "shipping",
    title: "Order Shipped",
    message: "Your order #ORD002 is on the way",
    time: "1 day ago",
    icon: Truck
  }
];

export function NotificationsScreen() {
  const navigate = useNavigate();

  const getIconBg = (type: string) => {
    switch (type) {
      case "order":
        return "bg-[#8BA888]/20";
      case "offer":
        return "bg-[#2F5D50]/20";
      case "shipping":
        return "bg-[#8B9871]/20";
      default:
        return "bg-[#F6F1EA]";
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "order":
        return "text-[#8BA888]";
      case "offer":
        return "text-[#2F5D50]";
      case "shipping":
        return "text-[#8B9871]";
      default:
        return "text-[#6B7468]";
    }
  };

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
          <h1 className="text-2xl font-medium text-[#2C3531]">Notifications</h1>
        </div>
      </div>

      <div className="p-6 space-y-3">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <div
              key={notification.id}
              className="bg-white rounded-2xl p-4 flex gap-4"
            >
              <div
                className={`w-12 h-12 rounded-xl ${getIconBg(
                  notification.type
                )} flex items-center justify-center flex-shrink-0`}
              >
                <Icon
                  className={`w-6 h-6 ${getIconColor(notification.type)}`}
                />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-[#2C3531] mb-1">
                  {notification.title}
                </h3>
                <p className="text-sm text-[#6B7468] mb-2">
                  {notification.message}
                </p>
                <p className="text-xs text-[#6B7468]">{notification.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
