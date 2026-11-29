import { useState, useEffect } from "react";
import CheckoutSteps from "@/components/checkout-steps";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/hooks/use-cart";
import { Button } from "primereact/button";
import type { IAddress } from "@/commons/type";
import { findAll } from "@/services/address-service";
import AddressForm from "@/components/address-form";
import "./style.css";
import type { IFreight } from "@/commons/type";
import { calculate } from "@/services/freight-service";

export default function CheckoutPage() {
    const { cart } = useCart();
    const navigate = useNavigate();
    const [addresses, setAddresses] = useState<IAddress[]>([]);
    const [selectedAddress, setSelectedAddress] = 
        useState<number | null>(null);

    const [visible, setVisible] = useState(false);
    const [loadingAddresses, setLoadingAddresses] = useState(true);
    const [addressError, setAddressError] = useState(false);

    const [freights, setFreights] = useState<IFreight[]>([]);
    const [selectedFreight, setSelectedFreight] =
        useState<IFreight | null>(null);

    const [loadingFreight, setLoadingFreight] = useState(false);
    const [freightError, setFreightError] = useState(false);

    const destinationCep = addresses.find(
        (address) => address.id === selectedAddress
    )?.cep;


    useEffect(() => {

        let cancelled = false;

        setFreights([]);
        setSelectedFreight(null);
        setFreightError(false);
        setLoadingFreight(false);

        sessionStorage.removeItem("checkout_freight");

        if (!destinationCep) {
            return;
        }

        const loadFreights = async () => {

            setLoadingFreight(true);

            try {

                const data = await calculate(destinationCep);

                if (!cancelled) {
                    setFreights(data);
                }

            } catch (error) {

                console.error("Erro ao calcular frete:", error);

                if (!cancelled) {
                    setFreightError(true);
                }

            } finally {

                if (!cancelled) {
                    setLoadingFreight(false);
                }

            }
        };

        loadFreights();

        return () => {
            cancelled = true;
        };

    }, [destinationCep, selectedAddress]);


    const loadAddresses = async () => {
        setLoadingAddresses(true);
        setAddressError(false);

        try {
            const data = await findAll();

            console.log("Endereços recebidos:", data);

            setAddresses(data);

            const savedAddress = sessionStorage.getItem(
                "checkout_address"
            );

            const addressExists = data.some(
                (address) => address.id === Number(savedAddress)
            );

            if (savedAddress && addressExists) {
                setSelectedAddress(Number(savedAddress));
            } else {
                setSelectedAddress(null);
                sessionStorage.removeItem("checkout_address");
            }

        } catch (error) {
            console.error("Erro ao carregar endereços:", error);
            setAddressError(true);

        } finally {
            setLoadingAddresses(false);

        }
    };

    useEffect(() => {
        loadAddresses();
    }, []);

    const handleFreightChange = (freight: IFreight) => {

        setSelectedFreight(freight);

        sessionStorage.setItem(
            "checkout_freight",
            JSON.stringify(freight)
        );
    };

    const handleAddressChange = (id: number) => {
        setSelectedAddress(id);

        sessionStorage.setItem(
            "checkout_address",
            String(id)
        );
    };

    const [ payment, setPayment ] = useState(
        () => sessionStorage.getItem("checkout_payment") || ""
    );

    const handlePaymentChange = (method: string) => {
        setPayment(method);
        sessionStorage.setItem("checkout_payment", method);
    };

    const handleContinue = () => {
        if (
            cart.length === 0 ||
            !payment ||
            selectedAddress === null ||
            loadingAddresses ||
            addressError ||
            selectedFreight === null ||
            loadingFreight ||
            freightError
        ) {
            return;
        }

        navigate("/checkout/review");
    };

    return(
        <section className="checkout-page">
            <CheckoutSteps activeStep={1}/>

            <h1>Checkout</h1>

            <div className="checkout-content">
                <div className="checkout-content-address">

                    <h2>Endereço de entrega</h2>

                    {loadingAddresses ? (
                        <p>Carregando endereços...</p>
                    ) : addressError ? (
                        <p>Não foi possível carregar os endereços.</p>
                    ) : addresses.length === 0 ? (
                        <p>Nenhum endereço cadastrado.</p>
                    ) : (
                        addresses.map((address) => (
                            <label
                                key={address.id}
                                className="checkout-address-option"
                            >

                                <input
                                    type="radio"
                                    name="address"
                                    checked={selectedAddress === address.id}
                                    onChange={() => {
                                        if (address.id !== undefined) {
                                            handleAddressChange(address.id);
                                        }
                                    }}
                                />

                                <div>
                                    <strong>{address.street}</strong>
                                    <p>{address.complement}</p>
                                    <p>CEP: {address.cep}</p>
                                </div>
                            </label>
                        ))
                    )}

                    <Button
                        label="Novo endereço"
                        icon="pi pi-plus"
                        type="button"
                        outlined
                        onClick={() => setVisible(true)}
                    />
                </div>

                <div className="checkout-content-freight">

                    <h2>Modalidades de entrega</h2>

                    {!destinationCep ? (
                        <p>Selecione um endereço de entrega.</p>
                    ) : loadingFreight ? (
                        <p>Calculando frete...</p>
                    ) : freightError ? (
                        <p>Não foi possível calcular o frete.</p>
                    ) : freights.length === 0 ? (
                        <p>Nenhuma modalidade disponível.</p>
                    ) : (
                        freights.map((freight) => (

                            <label
                                key={freight.id}
                                className="checkout-freight-option"
                            >
                                <input
                                    type="radio"
                                    name="freight"
                                    checked={selectedFreight?.id === freight.id}
                                    onChange={() => handleFreightChange(freight)}
                                />

                                <i className="pi pi-truck" />

                                <div className="freight-information">
                                    <strong>
                                        {freight.company} - {freight.name}
                                    </strong>
                                    <p>
                                        Até {freight.deliveryTime} dias úteis
                                    </p>
                                </div>

                                <strong className="freight-price">
                                    {freight.price.toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL"
                                    })}
                                </strong>
                            </label>
                        ))
                    )}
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
                disabled={
                    cart.length === 0 ||
                    !payment ||
                    selectedAddress === null ||
                    loadingAddresses ||
                    addressError ||
                    selectedFreight === null ||
                    loadingFreight ||
                    freightError
                }
            />

            <AddressForm
                visible={visible}
                onHide={() => setVisible(false)}
                onSaved={loadAddresses}
            />
                
        </section>
    );
}