import { Button } from "primereact/button";
import { useNavigate, Navigate } from "react-router-dom";
import { useCart } from "@/contexts/hooks/use-cart";
import CheckoutSteps from "@/components/checkout-steps";
import "./style.css";
import { useEffect, useState } from "react";
import type { IAddress, IFreight } from "@/commons/type";
import { findById as findAddressById } from "@/services/address-service";
import type { IOrderRequest } from "@/commons/type";
import { save as saveOrder } from "@/services/order-service";
import { useRef } from "react";
import { Toast } from "primereact/toast";

function getSelectedFreight(): IFreight | null {
    const freightData = sessionStorage.getItem("checkout_freight");

    if (!freightData) {
        return null;
    }

    try {
        const freight = JSON.parse(freightData) as IFreight;
        if (
            !freight ||
            !Number.isSafeInteger(freight.id) ||
            !Number.isFinite(freight.price) ||
            freight.price < 0
        ) {
            return null;
        }
        return freight;

    } catch {
        return null;
    }
}

export default function OrderReviewPage() {
    const navigate = useNavigate();
    const { cart, handleClearCart } = useCart();

    const [submitting, setSubmitting] = useState(false);
    const toast = useRef<Toast>(null);
    
    const payment = sessionStorage.getItem("checkout_payment");
    const addressId = Number(
        sessionStorage.getItem("checkout_address")
    );

    const freight = getSelectedFreight();

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
    const freightPrice = freight?.price ?? 0;
    const total = subtotal + freightPrice;
    
    const formattedSubtotal = subtotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const formattedFreight = freightPrice.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const formattedTotal = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const [address, setAddress] = useState<IAddress | null>(null);
    const [loadingAddress, setLoadingAddress] = useState(true);
    const [addressError, setAddressError] = useState(false);

    const [orderConfirmed, setOrderConfirmed] = useState(false);

    useEffect(() => {
        const loadAddress = async () => {

            if (!Number.isSafeInteger(addressId) || addressId <= 0) {
                setLoadingAddress(false);
                setAddressError(true);
                return;
            }

            try {
                const data = await findAddressById(addressId);
                setAddress(data);

            } catch (error) {
                console.error("Erro ao buscar endereço:", error);

                setAddressError(true);

            } finally {
                setLoadingAddress(false);

            }
        };
        loadAddress();

    }, [addressId]);


    const handleConfirmOrder = async () => {
        if (
            submitting ||
            cart.length === 0 ||
            !address ||
            loadingAddress ||
            addressError ||
            !freight ||
            (payment !== "PIX" && payment !== "CARD")
        ) {
            return;
        }

        if (cart.some(item => item.productId === undefined)) {
            toast.current?.show({
                severity: "error",
                summary: "Erro",
                detail: "Existem produtos inválidos no carrinho.",
                life: 3000
            });

            return;
        }

        const order: IOrderRequest = {
            addressId: addressId,
            freightId: freight.id,
            payment: payment,

            orderItems: cart.map((item) => ({
                productId: item.productId!,
                quantity: item.quantity
            }))
        };

        setSubmitting(true);
        try {

            await saveOrder(order);

            setOrderConfirmed(true);

            sessionStorage.removeItem("checkout_address");
            sessionStorage.removeItem("checkout_freight");
            sessionStorage.removeItem("checkout_payment");

            navigate("/order-success", { replace: true });

            handleClearCart();

        } catch (error) {
            console.error("Erro ao finalizar pedido:", error);

            toast.current?.show({
                severity: "error",
                summary: "Erro",
                detail: "Não foi possível finalizar a compra.",
                life: 3000
            });

        } finally {
            setSubmitting(false);
        }
    };

    if(orderConfirmed){
        return <Navigate to="/order-success" replace />
    }

    if (cart.length === 0) {
        return <Navigate to="/cart" replace />;
    }

    if (payment !== "PIX" && payment !== "CARD") {
        return <Navigate to="/checkout" replace />;
    }

    if (!Number.isSafeInteger(addressId) || addressId <= 0 || !freight) {
        return <Navigate to="/checkout" replace />;
    }

    return (
        <section className="order-review-page">
            <Toast ref={toast} />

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

                    <div className="order-review-address">

                        <h2>
                            <i className="pi pi-map-marker" />
                            {" "}Endereço de entrega
                        </h2>

                        {loadingAddress ? (
                            <p>Carregando endereço...</p>
                        ) : addressError || !address ? (
                            <p>Não foi possível carregar o endereço.</p>
                        ) : (
                            <>
                                <p>{address.street}</p>
                                <p>{address.complement}</p>
                                <p>CEP: {address.cep}</p>
                            </>
                        )}
                    </div>

                    <div className="order-review-freight">

                        <h2>
                            <i className="pi pi-truck" />
                            {" "}Modalidade de entrega
                        </h2>

                        <p>{freight.company} - {freight.name}</p>
                        <p>Até {freight.deliveryTime} dias úteis</p>
                        <p>Valor do frete: {formattedFreight}</p>

                    </div>
                </div>

                <aside className="order-review-summary">

                    <h2>Resumo da Compra</h2>

                    <p>
                        Forma de pagamento:{" "}
                        {payment === "PIX" ? "Pix" : "Cartão de Crédito"}
                    </p>

                    <p>Subtotal: {formattedSubtotal}</p>
                    <p>Frete: {formattedFreight}</p>
                    <h3>Total: {formattedTotal}</h3>

                    <Button
                        label="Confirmar Compra"
                        type="button"
                        onClick={handleConfirmOrder}
                        disabled={
                            submitting ||
                            loadingAddress ||
                            addressError ||
                            !address ||
                            !freight
                        }
                    />

                    <Button
                        label="Voltar ao Checkout"
                        type="button"
                        outlined
                        onClick={() => navigate("/checkout")}
                    />
                </aside>

            </div>
        </section>
    );
}
