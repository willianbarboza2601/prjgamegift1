import "./style.css";
import { Button } from "primereact/button";
import CartItem from "@/components/cart-item";
import { useCart } from "@/contexts/hooks/use-cart";
import CheckoutSteps from "@/components/checkout-steps";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
    const { cart, handleUpdateQuantity, handleRemoveProduct } = useCart();
    const navigate = useNavigate();

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cart.reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );

    const formattedSubtotal = subtotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    return(
        <section className="cart-page">
            <CheckoutSteps activeStep={0} />

            <h1>Carrinho de Compras</h1>

            <div className="cart-content">
                <div className="cart-itens">
                    {cart.length === 0 ? (
                        <p>Seu carrinho está vazio!</p>
                    ) : (
                    cart.map((item) => (
                        <CartItem
                            key={item.productId}
                            item={item}
                            onQuantityChange={handleUpdateQuantity}
                            onRemove={handleRemoveProduct}
                        />
                    )))}
                </div>

                {cart.length > 0 && (
                    <aside className="cart-summary">
                        <h2>Resumo do Pedido</h2>

                        <div className="cart-summary-row">
                            <span>Produtos ({totalQuantity})</span>
                            <span>{formattedSubtotal}</span>
                        </div>

                        <div className="cart-summary-row">
                            
                        </div>

                        <div className="cart-summary-total">
                            <strong>Total</strong>
                            <strong>{formattedSubtotal}</strong>
                        </div>

                        <Button
                            label="Continuar para Checkout" 
                            type="button"
                            className="cart-summary-button"
                            onClick={() => navigate("/checkout")}
                            disabled={cart.length === 0}
                        />
                    </aside>
                )}
            </div>

            
        </section>
    );
}


