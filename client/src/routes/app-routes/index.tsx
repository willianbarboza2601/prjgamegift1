import { Route, Routes } from "react-router-dom";
import { Home } from "@/pages/home";
import { Layout } from "@/components/layout";
import ProductPage from "@/pages/product-page";
import CartPage from "@/pages/cart";
import CheckoutPage from "@/pages/checkout";
import OrderReviewPage from "@/pages/order-review";

export function AppRoutes(){
    return(
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/products/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/checkout/review" element={<OrderReviewPage />} />
            </Route>
        </Routes>
    );
}