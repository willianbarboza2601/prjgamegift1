import { CartContext } from "../cart-context";
import { useContext } from "react";

export const useCart = () => {
    const context = useContext(CartContext);

    if(!context){
        throw new Error("useCart precisa estar dentro de CartProvider");
    }

    return context;
}