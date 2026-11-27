import { AuthContext } from "@/contexts/auth-context";
import { useContext } from "react";

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth precisa estar dentro de AuthProvider");
    }
    
    return context;
};