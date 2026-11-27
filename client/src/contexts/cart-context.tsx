import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { IProduct, ICartItem } from "@/commons/type";
import { getCart, addToCart, updateCartItemQuantity, removeCartItem } from "@/services/cart-service";

interface CartContextType {
    cart: ICartItem[];
    handleAddProduct: (product: IProduct, quantity: number) => boolean;
    handleUpdateQuantity: (productId: number, quantity: number) => void;
    handleRemoveProduct: (productId: number) => void;
};

interface CartProviderProps {
    children: ReactNode;
}

const CartContext = createContext({} as CartContextType);

export const CartProvider = ({ children }: CartProviderProps) => {
    const [cart, setCart] = useState<ICartItem[]>(() => getCart());

    const handleAddProduct = (product: IProduct, quantity: number): boolean => {
        const incremented = addToCart(product, quantity);

        setCart(getCart());

        return incremented;
    };

    const handleUpdateQuantity = (productId: number, quantity: number) => {
        const updatedCart = updateCartItemQuantity(productId, quantity);

        setCart(updatedCart);
    };

    const handleRemoveProduct = (productId: number) => {
        const updatedCart = removeCartItem(productId);

        setCart(updatedCart);
    };

    return(
        <CartContext.Provider
            value={{
                cart,
                handleAddProduct,
                handleUpdateQuantity,
                handleRemoveProduct
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export { CartContext };