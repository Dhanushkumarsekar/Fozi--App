import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SplashScreen } from "@/app/screens/SplashScreen";
import { OnboardingScreen } from "@/app/screens/OnboardingScreen";
import { LoginScreen } from "@/app/screens/LoginScreen";
import { RegisterScreen } from "@/app/screens/RegisterScreen";
import { HomeScreen } from "@/app/screens/HomeScreen";
import { CategoriesScreen } from "@/app/screens/CategoriesScreen";
import { ProductListScreen } from "@/app/screens/ProductListScreen";
import { ProductDetailScreen } from "@/app/screens/ProductDetailScreen";
import { CartScreen } from "@/app/screens/CartScreen";
import { CheckoutScreen } from "@/app/screens/CheckoutScreen";
import { OrderSuccessScreen } from "@/app/screens/OrderSuccessScreen";
import { OrdersScreen } from "@/app/screens/OrdersScreen";
import { ProfileScreen } from "@/app/screens/ProfileScreen";
import { WishlistScreen } from "@/app/screens/WishlistScreen";
import { SearchScreen } from "@/app/screens/SearchScreen";
import { NotificationsScreen } from "@/app/screens/NotificationsScreen";
import { AddressesScreen } from "@/app/screens/AddressesScreen";
import { LanguageScreen } from "@/app/screens/LanguageScreen";
import { AdminDashboard } from "@/app/screens/AdminDashboard";
import { SellerDashboard } from "@/app/screens/SellerDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <div className="max-w-md mx-auto min-h-screen bg-[#F6F1EA] relative">
        <Routes>
          {/* Initial Flow */}
          <Route path="/" element={<SplashScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />

          {/* Main App */}
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/categories" element={<CategoriesScreen />} />
          <Route path="/products" element={<ProductListScreen />} />
          <Route path="/product/:id" element={<ProductDetailScreen />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/checkout" element={<CheckoutScreen />} />
          <Route path="/order-success" element={<OrderSuccessScreen />} />
          <Route path="/orders" element={<OrdersScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/wishlist" element={<WishlistScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/notifications" element={<NotificationsScreen />} />
          <Route path="/addresses" element={<AddressesScreen />} />
          <Route path="/language" element={<LanguageScreen />} />

          {/* Dashboards */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/seller" element={<SellerDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
