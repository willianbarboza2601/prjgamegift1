import { Outlet } from "react-router-dom";
import TopMenu from "@/components/top-menu";
import CategoryMenu from "../category-menu";
import Footer from "../footer";
import "./style.css";

export function Layout() {

    return (
        <div className="app-layout">
            <TopMenu />
            <CategoryMenu />
            <main className="app-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}