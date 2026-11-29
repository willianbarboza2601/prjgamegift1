import "./style.css";
import type { ICartItem } from "@/commons/type";
import { Button } from "primereact/button";

type CartItemProps = {
    item: ICartItem;
    onQuantityChange: (productId: number, quantity: number) => void;
    onRemove: (productId: number) => void;
};

export default function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
    const subtotal = item.price * item.quantity;

    const formattedSubtotal = subtotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const { productId } = item;

    return(
        <article className="cart-item">
            <img
                src={item.url_image}
                alt={item.name}
                className="cart-item-image"
            />

            <div className="cart-item-info">
                <h2>{item.name}</h2>
                <p>Preço unitário: {item.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </p>
                <div className="cart-item-quantity">
                    <p>Quantidade: {item.quantity}</p>
                </div>
                <p>Subtotal: {formattedSubtotal}</p>
            </div>
            <div className="cart-item-quantity-buttons">
                         <button
                            type="button"
                            disabled={productId === undefined || item.quantity <= 1}
                            onClick={() => {
                                if(productId !== undefined){
                                    onQuantityChange(productId, item.quantity - 1)
                                }
                            }}
                        >
                            -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                            type="button"
                            onClick={() => {
                                if(productId !== undefined){
                                    onQuantityChange(productId, item.quantity + 1)
                                }         
                            }}
                        >
                            +
                        </button>
                    </div>
            <div className="cart-item-remove">
                <Button
                    type="button"
                    icon="pi pi-trash"
                    severity="danger"
                    text
                    rounded
                    aria-label={`Remover ${item.name} do carrinho`}
                    onClick={() => {
                        if(productId !== undefined){
                            onRemove(productId)
                        }         
                    }}
                />
            </div>
        </article>
    );
}