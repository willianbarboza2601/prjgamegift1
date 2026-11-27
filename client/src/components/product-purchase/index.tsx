import { useState, useRef } from "react";
import type { IProduct } from "@/commons/type";
import "./style.css";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useCart } from "@/contexts/hooks/use-cart";
        
type ProductPurchaseProps = {
    product: IProduct;
};

export default function ProductPurchase({product}: ProductPurchaseProps) {
    const [quantity, setQuantity] = useState<number>(1);

    const totalPrice = product.price * quantity;

    const formattedPrice = totalPrice.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
    
    const increaseQuantity = () => {
        setQuantity(current => current + 1);
    };

    const decreaseQuantity = () => {
        setQuantity(current => Math.max(1, current - 1));
    };

    const toast = useRef<Toast>(null);

    const { handleAddProduct } = useCart();

    const handleAddToCart = () => {
        const incremented = handleAddProduct(product, quantity);

            if (incremented) {
                toast.current?.show({
                    severity: "info",
                    summary: "Quantidade atualizada!",
                    detail: `Mais ${quantity} unidade(s) adicionada(s) ao carrinho.`,
                    life: 3000
                });
            } else {
                toast.current?.show({
                    severity: "success",
                    summary: "Produto adicionado!",
                    detail: `${product.name} foi adicionado ao carrinho.`,
                    life: 3000
                });
            }
        };

    return (
        <aside className="product-purchase">
            <Toast ref={toast} position="top-right" />

            <p className="product-purchase-category">
                {product.category.name}
            </p>

            <div className="product-purchase-price">
                <span>Preço unitário</span>
                <strong>
                    {product.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </strong>
            </div>

            <div className="product-purchase-quantity">
                <span>Quantidade</span>

                <div className="product-purchase-quantity-controls">
                    <button
                        type="button"
                        onClick={decreaseQuantity}
                        disabled={quantity === 1}
                    >
                        -
                    </button>

                    <span>{quantity}</span>

                    <button
                        type="button"
                        onClick={increaseQuantity}
                    >
                        +
                    </button>
                </div>
            </div>

            <div className="product-purchase-total">
                <span>Total</span>
                <strong>{formattedPrice}</strong>
            </div>

            <div className="product-purchase-payment">
                <h3>Métodos de pagamento</h3>

                <img
                    src="/imgFooter/formas-pagamento.png"
                    alt="Pix, Visa e Mastercard"
                />
            </div>

            <Button
                label="Adicionar ao carrinho"
                icon="pi pi-shopping-cart"
                onClick={handleAddToCart}
            />
        </aside>
    );
}