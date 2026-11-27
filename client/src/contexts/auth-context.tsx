import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { AuthenticatedUser, AuthenticationResponse } from "@/commons/type";
import { api } from "@/lib/axios";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
    authenticated: boolean;
    authenticatedUser?: AuthenticatedUser;
    handleLogin: (authenticationResponse: AuthenticationResponse) => Promise<any>;
    handleLogout: () => void;
};

interface AuthProviderProps {
    children: ReactNode;
};

const AuthContext = createContext({} as AuthContextType);

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [ authenticated, setAuthenticated ] = useState(false);
    const [ authenticatedUser, setAuthenticatedUser ] = 
        useState<AuthenticatedUser>();
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        const storedToken = localStorage.getItem("token");

        if(storedUser && storedToken){
            try {
                setAuthenticatedUser(JSON.parse(storedUser));
                setAuthenticated(true);

                api.defaults.headers.common["Authorization"] = 
                    `Bearer ${JSON.parse(storedToken)}`; 
            } catch {
                localStorage.removeItem("user");
                localStorage.removeItem("token");
            }

            navigate("/");
        }
    }, []);

    const handleLogin = async (
        authenticationResponse: AuthenticationResponse
    ) => {
        try {
            localStorage.setItem(
                "token", 
                JSON.stringify(authenticationResponse.token)
            );

            localStorage.setItem(
                "user",
                JSON.stringify(authenticationResponse.user)
            );

            api.defaults.headers.common[
                "Authorization"
            ] = `Bearer ${authenticationResponse.token}`;

            setAuthenticated(true);
            setAuthenticatedUser(authenticationResponse.user);
        } catch {
            setAuthenticated(false);
            setAuthenticatedUser(undefined);
        }
    };

    const handleLogout = async () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        api.defaults.headers.common["Authorization"] = "";

        setAuthenticated(false);
        setAuthenticatedUser(undefined);
    };

    return(
        <AuthContext.Provider
            value={{ 
                authenticated, 
                authenticatedUser, 
                handleLogin, 
                handleLogout 
            }}
        >
            {children}
        </AuthContext.Provider>
    );

};

export { AuthContext };
