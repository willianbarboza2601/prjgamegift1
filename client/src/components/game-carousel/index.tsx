import { Carousel } from "primereact/carousel";
import "./style.css";
import { useState, useEffect } from "react";
import type { IProduct } from "@/commons/type";
import { findAll } from "@/services/product-service";
import { Link } from "react-router-dom";

type Game = {
    id: number;
    name: string;
    image: string;
};

export default function GameCarousel(){
    const [products, setProducts] = useState<IProduct[]>([]);

    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await findAll();
                
                const featuredIds = [2, 3, 5];

                const featuredProducts = data.filter((product) =>
                    featuredIds.includes(product.id)
                );

                setProducts(featuredProducts);
            } catch (error) {
                console.error("Erro ao carregar produtos:", error);
            }
        }

        loadProducts();
    }, []);

    const productTemplate = (product: IProduct) => {
        return (
            <>
                <div className="game-carousel-item">
                    <Link to={`/products/${product.id}`}>
                        <img
                            src={product.url_image}
                            alt={product.name}
                        />
                    </Link> 
                </div>
            </>
            
        );
    };

    return(
        <Carousel
            value={products}
            itemTemplate={productTemplate}
            numVisible={1}
            numScroll={1}
            circular
            autoplayInterval={5000}
            showNavigators={false}
            className="game-carousel"
        />
    );
}