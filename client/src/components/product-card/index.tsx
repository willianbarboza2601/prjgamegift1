import type { IProduct } from "@/commons/type";
import "./style.css"
import { Link } from "react-router-dom";

interface ProductCardProps {
    product: IProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
    return(
        <Link
            to={`/products/${product.id}`}
            className="product-card"
        >
            <img
                src={product.url_image}
                alt={product.name}
                className="product-card-image"
            />

            <div className="product-card-content">
                <h3>{product.name}</h3>

                <strong className="product-card-price">
                    {product.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </strong>

                <span className="product-card-button">
                    Ver produto
                </span>
            </div>
        
        
        </Link>

    );
}