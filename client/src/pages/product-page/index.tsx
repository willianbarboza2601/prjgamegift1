import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { findById } from "@/services/product-service";
import type { IProduct } from "@/commons/type";
import "./style.css";
import ProductPurchase from "@/components/product-purchase";


export default function ProductPage() {
    const { id } = useParams();

    const [product, setProduct] = useState<IProduct | null>(null);

    useEffect(() => {
    const productId = Number(id);

    if (!Number.isInteger(productId) || productId <= 0) {
        return;
    }

    async function loadProduct() {
        try {
            const data = await findById(productId);
            setProduct(data);
        } catch (error) {
            console.error("Erro ao carregar produto:", error);
        }
    }

    loadProduct();
}, [id]);
    
    return (
        <section className="product-page">
            {product ? (
                <>
                    <h1 className="product-page-title">
                        {product.name}
                    </h1>

                    <div className="product-details">

                        <div className="product-details-info">
                            <img
                                src={product.url_image}
                                alt={product.name}
                                className="product-details-image"
                            />

                            <p className="product-details-description">
                                {product.description}
                            </p>
                        </div>

                        <div className="product-details-purchase">
                            <ProductPurchase product={product} />
                        </div>

                    </div>
                </>
            ) : (
                <p>Carregando produto...</p>
            )}
        </section>
    );
}