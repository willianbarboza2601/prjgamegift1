import { useForm, Controller } from "react-hook-form";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import type { IAddress } from "@/commons/type";
import { save } from "@/services/address-service";
import "./style.css";
import { useState } from "react";
import { findByCep } from "@/services/viacep-service";
import { Divider } from "primereact/divider";

interface AddressFormProps {
    visible: boolean;
    onHide: () => void;
    onSaved: () => void;
}

export default function AddressForm({
    visible,
    onHide,
    onSaved
}: AddressFormProps) {
    const {
        control,
        handleSubmit,
        reset,
        setError,
        setValue,
        getValues,
        clearErrors,
        formState: { errors, isSubmitting }
    } = useForm<IAddress>({
        defaultValues: {
            street: "",
            complement: "",
            cep: ""
        }
    });

    const [loadingCep, setLoadingCep] = useState(false);

    const searchCep = async (cep: string) => {
        const cleanCep = cep.replace(/\D/g, "");

        if (cleanCep.length !== 8) {
            return;
        }
        setLoadingCep(true);
        clearErrors("cep");

        try {
            const data = await findByCep(cleanCep);

            if (getValues("cep").replace(/\D/g, "") !== cleanCep) {
                return;
            }

            if (data.erro === true || data.erro === "true") {
                setError("cep", {
                    message: "CEP não encontrado."
                });

                return;
            }

            if (data.logradouro) {
                setValue("street", data.logradouro, {
                    shouldValidate: true
                });
            }

        } catch (error) {
            console.error("Erro ao consultar CEP:", error);

            if (getValues("cep").replace(/\D/g, "") === cleanCep) {
                setError("cep", {
                    message: "Não foi possível consultar o CEP."
                });
            }

        } finally {
            setLoadingCep(false);

        }
    };

    const onSubmit = async (data: IAddress) => {
        try {
            await save(data);

            reset();
            onSaved();
            onHide();

        } catch (error) {
            console.error("Erro ao cadastrar endereço:", error);

            setError("root", {
                message: "Não foi possível cadastrar o endereço."
            });
        }
    };

    return (
        <Dialog
            header="Cadastrar endereço"
            visible={visible}
            onHide={onHide}
            className="address-dialog"
        >

            <form
                className="address-form"
                onSubmit={handleSubmit(onSubmit)}
            >

                <div className="address-field">

                    <label htmlFor="cep">CEP</label>

                    <Controller
                        name="cep"
                        control={control}
                        rules={{
                            required: "Informe o CEP.",
                            pattern: {
                                value: /^\d{5}-?\d{3}$/,
                                message: "CEP inválido."
                            }
                        }}
                        render={({ field }) => (
                            <div>
                                <InputText
                                    {...field}
                                    id="cep"
                                    placeholder="00000-000"
                                    maxLength={9}
                                    disabled={loadingCep}
                                />

                                <Button
                                    label="Buscar"
                                    icon="pi pi-search"
                                    type="button"
                                    loading={loadingCep}
                                    onClick={() => searchCep(field.value)}
                                />
                            </div>  
                        )}
                    />

                    {loadingCep && (
                        <small>Buscando endereço...</small>
                    )}

                    <small className="p-error">
                        {errors.cep?.message}
                    </small>

                </div>

                <div className="address-field">

                    <label htmlFor="street">Rua e número</label>

                    <Controller
                        name="street"
                        control={control}
                        rules={{
                            required: "Informe a rua.",
                            minLength: {
                                value: 5,
                                message: "Informe pelo menos 5 caracteres."
                            },
                            maxLength: {
                                value: 100,
                                message: "Limite de 100 caracteres."
                            }
                        }}
                        render={({ field }) => (
                            <InputText {...field} id="street" />
                        )}
                    />

                    <small className="p-error">
                        {errors.street?.message}
                    </small>

                </div>

                <div className="address-field">

                    <label htmlFor="complement">
                        Complemento
                    </label>

                    <Controller
                        name="complement"
                        control={control}
                        rules={{
                            maxLength: {
                                value: 50,
                                message: "Limite de 50 caracteres."
                            }
                        }}
                        render={({ field }) => (
                            <InputText
                                {...field}
                                id="complement"
                            />
                        )}
                    />

                    <small className="p-error">
                        {errors.complement?.message}
                    </small>

                </div>

                {errors.root && (
                    <small className="p-error">
                        {errors.root.message}
                    </small>
                )}

                <Button
                    label="Cadastrar"
                    type="submit"
                    loading={isSubmitting}
                />
            </form>
        </Dialog>
    );
}