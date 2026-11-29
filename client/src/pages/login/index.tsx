import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Link, useNavigate } from "react-router-dom";
import type { AuthenticationResponse, IUserLogin } from "@/commons/type";
import { useAuth } from  "@/contexts/hooks/use-auth"; // adicionar a importação do hook useAuth
import AuthService from "@/services/auth-service";
import { Toast } from "primereact/toast";
import "./style.css";

export const LoginPage = () => {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<IUserLogin>({ 
        defaultValues: { 
            email: "", 
            password: "" 
        }
    });

    const navigate = useNavigate();
    const { login } = AuthService;
    const toast = useRef<Toast>(null);
    const [ loading, setLoading ] = useState(false);
    const { handleLogin } = useAuth();

    const onSubmit = async (userLogin: IUserLogin) => {
        setLoading(true);

        try {
            const response = await login(userLogin);

            if(response.status === 200 && response.data){
                const authenticationResponse = response.data as AuthenticationResponse;
                handleLogin(authenticationResponse);

                toast.current?.show({
                    severity: "success",
                    summary: "Sucesso",
                    detail: "Login efetuado com sucesso",
                    life: 3000,
                });

                setTimeout(() => {
                    navigate("/");
                }, 1000);
            } else {
                toast.current?.show({
                    severity: "error",
                    summary: "Erro",
                    detail: "Falha ao efetuar login.",
                    life: 3000,
                });
            }

        } catch {
            toast.current?.show({
                severity: "error",
                summary: "Erro",
                detail: "Falha ao efetuar login.",
                life: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    
    return (
        <div className="login-page">

            <Toast ref={toast} />

            <Card title="Login" className="login-card">

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="login-form"
                >

                    <div className="login-field">
                        <label htmlFor="email" className="login-label">
                            E-mail
                        </label>

                        <Controller
                            name="email"
                            control={control}
                            rules={{ required: "Informe seu e-mail" }}
                            render={({ field }) => (
                                <InputText
                                    id="email"
                                    {...field}
                                    className={`login-input ${errors.email ? "p-invalid" : ""}`}
                                    placeholder="Digite seu e-mail"
                                />
                            )}
                        />

                        {errors.email && (
                            <small className="login-error">
                                {errors.email.message}
                            </small>
                        )}
                    </div>

                    <div className="login-field">
                        <label htmlFor="password" className="login-label">
                            Senha
                        </label>

                        <Controller
                            name="password"
                            control={control}
                            rules={{ required: "Informe sua senha" }}
                            render={({ field }) => (
                                <Password
                                    id="password"
                                    {...field}
                                    toggleMask
                                    feedback={false}
                                    className={`login-input ${errors.password ? "p-invalid" : ""}`}
                                    inputClassName="login-password-input"
                                />
                            )}
                        />

                        {errors.password && (
                            <small className="login-error">
                                {errors.password.message}
                            </small>
                        )}
                    </div>

                    <Button
                        type="submit"
                        label="Entrar"
                        icon="pi pi-sign-in"
                        className="login-button"
                        loading={loading || isSubmitting}
                        disabled={loading || isSubmitting}
                    />

                </form>

                <div className="login-footer">
                    <small>
                        Não tem uma conta?{" "}
                        <Link to="/register" className="login-link">
                            Criar conta
                        </Link>
                    </small>
                </div>

            </Card>
        </div>
    );

}