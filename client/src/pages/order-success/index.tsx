import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function OrderSuccessPage() {

    const navigate = useNavigate();

    return (
        <section className="order-success-page">

            <i className="pi pi-check-circle" />

            <h1>Compra realizada com sucesso!</h1>

            <p>
                Seu pedido foi registrado com sucesso.
                Obrigado pela preferência!
            </p>

            <Button
                label="Continuar comprando"
                onClick={() => navigate("/products")}
            />

            <Button
                label="Meus pedidos"
                icon="pi pi-shopping-bag"
                outlined
                onClick={() => navigate("/orders")}
            />

        </section>
    );
}