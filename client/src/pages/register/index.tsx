import { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from "primereact/toast";
import { Link, useNavigate } from "react-router-dom";
import type { IUserRegister } from "@/commons/type";
import AuthService from "@/services/auth-service";
import "./style.css";

export const RegisterPage = () => {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<IUserRegister>({
        defaultValues: {
            name: "",
            email: "",
            password: ""
        }
    });

    const { register } = AuthService;
    const [ loading, setLoading ] = useState(false);
    const navigate = useNavigate();
    const toast = useRef<Toast>(null);

    const onSubmit = async (data: IUserRegister) => {
        setLoading(true);

        try {
            const response = await register(data);

            console.log("Resposta do cadastro:", response);

            if (response.status === 201) {

                toast.current?.show({
                    severity: "success",
                    summary: "Sucesso",
                    detail: "Usuário cadastrado com sucesso!",
                    life: 3000
                });

                setTimeout(() => {
                    navigate("/login");
                }, 1000);

            } else {

                toast.current?.show({
                    severity: "error",
                    summary: "Erro",
                    detail: "Não foi possível cadastrar o usuário.",
                    life: 3000
                });

            }

        } catch {
            toast.current?.show({
                severity: "error",
                summary: "Erro",
                detail: "Erro ao cadastrar usuário.",
                life: 3000
            });

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <Toast ref={toast} />

            <Card title="Criar Conta" className="register-card">

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="register-form"
                >

                    <div className="register-field">

                        <label htmlFor="name" className="register-label">
                            Nome
                        </label>

                        <Controller
                            name="name"
                            control={control}
                            rules={{ required: "Informe seu nome" }}
                            render={({ field }) => (
                                <InputText
                                    id="name"
                                    {...field}
                                    className={`register-input ${errors.name ? "p-invalid" : ""}`}
                                    placeholder="Digite seu nome"
                                />
                            )}
                        />

                        {errors.name && (
                            <small className="register-error">
                                {errors.name.message}
                            </small>
                        )}

                    </div>

                    <div className="register-field">

                        <label htmlFor="email" className="register-label">
                            E-mail
                        </label>

                        <Controller
                            name="email"
                            control={control}
                            rules={{
                                required: "Informe seu e-mail",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Informe um e-mail válido"
                                }
                            }}
                            render={({ field }) => (
                                <InputText
                                    id="email"
                                    {...field}
                                    className={`register-input ${errors.email ? "p-invalid" : ""}`}
                                    placeholder="Digite seu e-mail"
                                />
                            )}
                        />

                        {errors.email && (
                            <small className="register-error">
                                {errors.email.message}
                            </small>
                        )}

                    </div>

                    <div className="register-field">

                        <label htmlFor="password" className="register-label">
                            Senha
                        </label>

                        <Controller
                            name="password"
                            control={control}
                            rules={{
                                required: "Informe sua senha",
                                minLength: {
                                    value: 5,
                                    message: "A senha deve ter pelo menos 5 caracteres"
                                },
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                                    message: "Use letras maiúsculas, minúsculas e números"
                                }
                            }}
                            render={({ field }) => (
                                <Password
                                    id="password"
                                    {...field}
                                    toggleMask
                                    feedback={false}
                                    className={`register-input ${errors.password ? "p-invalid" : ""}`}
                                    inputClassName="register-password-input"
                                />
                            )}
                        />

                        {errors.password && (
                            <small className="register-error">
                                {errors.password.message}
                            </small>
                        )}

                    </div>

                    <Button
                        type="submit"
                        label="Criar Conta"
                        className="register-button"
                        loading={loading || isSubmitting}
                        disabled={loading || isSubmitting}
                    />

                </form>

                <div className="register-footer">
                    <small>
                        Já possui uma conta?{" "}
                        <Link to="/login" className="register-link">
                            Fazer login
                        </Link>
                    </small>
                </div>
            </Card>
        </div>
    );
};
