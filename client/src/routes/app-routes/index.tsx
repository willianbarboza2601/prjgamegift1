import { Route, Routes } from "react-router-dom";
import { Home } from "@/pages/home";
import { Layout } from "@/components/layout";
import ProductPage from "@/pages/product-page";
import CartPage from "@/pages/cart";
import CheckoutPage from "@/pages/checkout";
import OrderReviewPage from "@/pages/order-review";
import { RequireAuth } from "@/components/require-auth";
import { LoginPage } from "@/pages/login";
import { RegisterPage } from "@/pages/register";
import ProductList from "@/components/product-list";
import AddressesPage from "@/pages/addresses";
import OrderSuccessPage from "@/pages/order-success";
import OrdersPage from "@/pages/orders";

export function AppRoutes(){
    return(
        <Routes>
            <Route path="/" element={<Layout />}>

                {/* Rotas públicas */}
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/products/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/products" element={<ProductList />}/>

                <Route element={<RequireAuth />}>

                    {/* Rotas protegidas */}
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/checkout/review" element={<OrderReviewPage />} />
                    <Route path="/addresses" element={<AddressesPage />} />
                    <Route path="/order-success" element={<OrderSuccessPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                </Route>

            </Route>

        </Routes>
    );
}