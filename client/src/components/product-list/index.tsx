import "./style.css";
import ProductCard from "../product-card";
import { useState, useEffect } from "react";
import { findAll } from "@/services/product-service";
import type { IProduct } from "@/commons/type";
import { useSearchParams } from "react-router-dom";

export default function ProductList() {
    const [ products, setProducts ] = useState<IProduct[]>([]);
    const [ loading, setLoading ] = useState(false);
    const [ error, setError ] = useState(false);

    const [ searchParams ] = useSearchParams();

    const categoryId = searchParams.get("category");
    const query = (searchParams.get("q") ?? "").trim();

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);

            try {
                const data = await findAll();

                setProducts(data);

            } catch(error) {
                console.error("Erro ao carregar produtos:", error);
                setError(true);

            } finally {
                setLoading(false);
            }
        };

        loadProducts();

    }, []);

    const normalizedQuery = query.toLowerCase();
    const filteredProducts = products.filter((product) =>
        (!categoryId || product.category.id === Number(categoryId)) &&
        (!normalizedQuery || product.name.toLowerCase().includes(normalizedQuery))
    );

    return(
        <section className="products-list">

            <h1>
                {query ? `Resultados para “${query}”` : categoryId
                    ? "Produtos da categoria"
                    : "Todos os produtos"}
            </h1>

            {loading ? (
                <p>Carregando produtos...</p>

            ) : error ? (
                <p>Não foi possível carregar os produtos.</p>

            ) : filteredProducts.length === 0 ? (
                <p>Nenhum produto encontrado.</p>

            ) : (
                <div className="products-grid">

                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>
            )}

        </section>

    );

}
