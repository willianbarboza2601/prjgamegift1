import { useState } from "react";
import CheckoutSteps from "@/components/checkout-steps";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/hooks/use-cart";
import { Button } from "primereact/button";

export default function CheckoutPage() {
    const [ coupon, setCoupon ] = useState("");
    const { cart } = useCart();
    const navigate = useNavigate();

    const [ payment, setPayment ] = useState(
        () => sessionStorage.getItem("checkout_payment") || ""
    );

    const handlePaymentChange = (method: string) => {
        setPayment(method);
        sessionStorage.setItem("checkout_payment", method);
    };

    const handleContinue = () => {
        if (cart.length === 0 || !payment) {
            return;
        }

        navigate("/checkout/review");
    };

    return(
        <section className="checkout-page">
            <CheckoutSteps activeStep={1}/>

            <h1>Checkout</h1>

            <div className="checkout-content">
                <div className="checkout-content-coupon">
                    <h2>Cupom de Desconto</h2>

                    <input
                        type="text"
                        placeholder="Digite seu cupom"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                    />

                    <Button
                        label="Aplicar" 
                        type="button" 
                        disabled
                    />
                        
                </div>

                <div className="checkout-content-payment">
                    <h2>Forma de Pagamento</h2>

                    <label>
                        <input
                            type="radio"
                            name="payment"
                            value="PIX"
                            checked={payment === "PIX"}
                            onChange={() => handlePaymentChange("PIX")}
                        />
                        Pix
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="payment"
                            value="CARD"
                            checked={payment === "CARD"}
                            onChange={() => handlePaymentChange("CARD")}
                        />
                        Cartão
                    </label>
                </div>

            </div>

            <Button
                label="Continuar para Revisão" 
                type="button"
                onClick={handleContinue}
                disabled={cart.length === 0 || !payment}
            />
                
        </section>
    );
}