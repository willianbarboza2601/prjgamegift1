import { useEffect, useState } from "react";
import type { ICategory } from "@/commons/type";
import { findAll } from "@/services/category-service";
import "./style.css";
import { Link, useSearchParams } from "react-router-dom";

export default function CategoryMenu() {
    const [ categories, setCategories ] = useState<ICategory[]>([]);
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");

    function productsLink(categoryId?: number) {
        const params = new URLSearchParams();
        if (categoryId !== undefined) params.set("category", String(categoryId));
        if (query) params.set("q", query);
        return { pathname: "/products", search: params.toString() };
    }

    useEffect(() => {
        const loadCategories = async () => {

            try {
                const data = await findAll();

                setCategories(data);

            } catch (error) {
                console.error("Erro ao carregar categorias:", error);
            }
        };

        loadCategories();

    }, []);

    return (
        <nav className="category-menu">
            <Link
                to={productsLink()}
                className="category-menu-items"
            >
                Todos
            </Link>

            {categories.map((category) => (
                <Link
                    key={category.id}
                    to={productsLink(category.id)}
                    className="category-menu-item"
                >
                    {category.name}
                </Link>
            ))}
        </nav>
    );
}
