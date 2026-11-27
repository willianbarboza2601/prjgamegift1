import { Button } from "primereact/button";
import { useNavigate, Navigate } from "react-router-dom";
import { useCart } from "@/contexts/hooks/use-cart";
import CheckoutSteps from "@/components/checkout-steps";
import "./style.css";

export default function OrderReviewPage() {

    const navigate = useNavigate();
    const { cart } = useCart();

    const payment = sessionStorage.getItem("checkout_payment");

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const formattedSubtotal = subtotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    if (cart.length === 0) {
        return <Navigate to="/cart" replace />;
    }

    if (payment !== "PIX" && payment !== "CARD") {
        return <Navigate to="/checkout" replace />;
    }

    return (
        <section className="order-review-page">

            <CheckoutSteps activeStep={2} />

            <h1>Revisão do Pedido</h1>

            <div className="order-review-content">

                <div className="order-review-products">
                    <h2>Produtos</h2>

                    {cart.map((item) => (
                        <div
                            className="order-review-item"
                            key={item.productId}
                        >
                            <span>{item.name}</span>

                            <span>
                                {item.quantity} unidade(s)
                            </span>

                            <span>
                                {(item.price * item.quantity).toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL"
                                })}
                            </span>
                        </div>
                    ))}
                </div>

                <aside className="order-review-summary">
                    <h2>Resumo da Compra</h2>

                    <p>
                        Forma de pagamento:{" "}
                        {payment === "PIX" ? "Pix" : "Cartão de Crédito"}
                    </p>

                    <p>Subtotal: {formattedSubtotal}</p>

                    <h3>Total: {formattedSubtotal}</h3>

                    <Button 
                        label="Confirmar Compra" 
                        type="button" 
                        disabled 
                    />
                    
                </aside>

            </div>
        </section>
    );
}
