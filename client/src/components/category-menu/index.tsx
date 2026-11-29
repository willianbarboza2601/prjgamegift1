import { useEffect, useState } from "react";
import type { ICategory } from "@/commons/type";
import { findAll } from "@/services/category-service";
import "./style.css";
import { Link } from "react-router-dom";

export default function CategoryMenu() {
    const [ categories, setCategories ] = useState<ICategory[]>([]);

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
                to="/products"
                className="category-menu-items"
            >
                Todos
            </Link>

            {categories.map((category) => (
                <Link
                    key={category.id}
                    to={`/products?category=${category.id}`}
                    className="category-menu-item"
                >
                    {category.name}
                </Link>
            ))}
        </nav>
    );
}