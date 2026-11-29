import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { IOrderResponse } from "@/commons/type";
import { findAll as findAllOrders } from "@/services/order-service";
import "./style.css";

export default function OrdersPage() {
    const [orders, setOrders] = useState<IOrderResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const data = await findAllOrders();

                setOrders(data);

            } catch (error) {
                console.error("Erro ao carregar pedidos:", error);
                setError(true);

            } finally {
                setLoading(false);
            }
        };

        loadOrders();

    }, []);

    const formatPrice = (price: number) => {
        return price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    };

    const sortedOrders = [...orders].sort(
        (a, b) => b.id - a.id
    );

    return (
        <section className="orders-page">

            <h1>Meus pedidos</h1>

            {loading ? (
                <p>Carregando pedidos...</p>
            ) : error ? (
                <p>Não foi possível carregar os pedidos.</p>
            ) : orders.length === 0 ? (

                <div className="orders-empty">

                    <i className="pi pi-shopping-bag" />

                    <h2>Nenhum pedido realizado.</h2>

                    <Link to="/products">
                        Ver produtos
                    </Link>

                </div>

            ) : (
                <div className="orders-list">

                    {sortedOrders.map((order) => (
                        <article
                            key={order.id}
                            className="order-card"
                        >

                            <div className="order-card-header">

                                <h2>Pedido #{order.id}</h2>

                                <span>
                                    {new Date(order.date)
                                        .toLocaleString("pt-BR")}
                                </span>

                            </div>

                            <div className="order-card-items">

                                {order.items.map((item) => (
                                    <div
                                        key={item.productId}
                                        className="order-card-item"
                                    >

                                        <Link to={`/products/${item.productId}`}>
                                            {item.productName}
                                        </Link>

                                        <span>
                                            {item.quantity} unidade(s)
                                        </span>

                                        <strong>
                                            {formatPrice(
                                                item.price * item.quantity
                                            )}
                                        </strong>
                                    </div>
                                ))}
                            </div>

                            <div className="order-card-details">

                                <p>
                                    <strong>Pagamento: </strong>

                                    {order.payment === "PIX"
                                        ? "Pix"
                                        : "Cartão de crédito"}
                                </p>

                                <p>
                                    <strong>Entrega: </strong>

                                    {order.freightCompany} - {order.freightName}
                                </p>

                                <p>
                                    <strong>Prazo: </strong>

                                    {order.deliveryTime} dias úteis
                                </p>

                                <p>
                                    <strong>Frete: </strong>

                                    {formatPrice(order.freightPrice)}
                                </p>

                            </div>

                            <div className="order-card-total">

                                <span>Total do pedido</span>

                                <strong>
                                    {formatPrice(order.totalPrice)}
                                </strong>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
