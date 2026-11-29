import { useEffect, useState } from "react";
import type { IAddress } from "@/commons/type";
import { findAll } from "@/services/address-service";
import "./style.css";
import AddressForm from "@/components/address-form";
import { Button } from "primereact/button";

export default function AddressesPage() {
    const [addresses, setAddresses] = useState<IAddress[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const [visible, setVisible] = useState(false);

    
    const loadAddresses = async () => {
        try {
            const data = await findAll();

            setAddresses(data);

        } catch (error) {
            console.error("Erro ao carregar endereços:", error);
            setError(true);

        } finally {
            setLoading(false);

        }
    };
    
    useEffect(() => {
        loadAddresses();

    }, []);

    return (
        <section className="addresses-page">

            <div className="addresses-header">

                <h1>Meus endereços</h1>

                <Button
                    label="Novo endereço"
                    icon="pi pi-plus"
                    onClick={() => setVisible(true)}
                />

            </div>

            {loading ? (
                <p>Carregando endereços...</p>
            ) : error ? (
                <p>Não foi possível carregar os endereços.</p>
            ) : addresses.length === 0 ? (
                <p>Nenhum endereço cadastrado.</p>
            ) : (

                <div className="addresses-grid">
                    {addresses.map((address, index) => (

                        <div
                            key={address.id}
                            className="address-card"
                        >
                            <h3>
                                <i className="pi pi-map-marker" />
                                Endereço {index + 1}
                            </h3>

                            <p>{address.street}</p>
                            <p>{address.complement}</p>
                            <p>CEP: {address.cep}</p>

                        </div>
                    ))}
                </div>
            )}

            <AddressForm
                visible={visible}
                onHide={() => setVisible(false)}
                onSaved={loadAddresses}
            />

        </section>
    );
}
