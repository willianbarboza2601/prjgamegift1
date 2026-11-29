import type { ICartItem, IProduct } from "@/commons/type";

const CART_KEY = "gamegift_cart";

export function getCart(): ICartItem[] {
    const storedCart = localStorage.getItem(CART_KEY);

    if (!storedCart) {
        return [];
    }

    return JSON.parse(storedCart) as ICartItem[];
}

export function addToCart(product: IProduct, quantity: number): boolean {
    const cart = getCart();

    const existingItem = cart.find(
        item => item.productId === product.id
    );

    //"!!" transforma em booleano
    //Se o "find()" encontrar retorna true e retorna o objeto
    //Se não encontrar retorna false e não retorna nada
    const incremented = !!existingItem;

    if (existingItem) {
        existingItem.quantity += quantity;

    } else {
        const newItem: ICartItem = {
            productId: product.id,
            name: product.name,
            price: product.price,
            url_image: product.url_image,
            quantity: quantity,
        };

        cart.push(newItem);
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    return incremented;
}

export function updateCartItemQuantity(productId: number, quantity: number): ICartItem[] {
    const cart = getCart();

    const updatedCart = cart.map((item) =>
        item.productId === productId
            ? { ...item, quantity }
            : item
    );

    localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));

    return updatedCart;
}

export function removeCartItem(productId: number): ICartItem[] {
    const cart = getCart();

    const updatedCart = cart.filter(item =>
        item.productId !== productId
    );

    localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));

    return updatedCart;
}

export function clearCart(): void {
    localStorage.removeItem(CART_KEY);
}