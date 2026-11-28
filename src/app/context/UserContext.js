"use client";
import { createContext, useState } from "react";

export const UserContext=createContext();

export default function UserProvider({ children }) {
    const [name, setname] = useState("Jnana");
    const [cart, setCart] = useState([]);

    function addToCart(product) {
        setCart((currentCart) => {
            const existingProduct = currentCart.find((item) => item.id === product.id);

            if (existingProduct) {
                return currentCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }

            return [...currentCart, { ...product, quantity: 1 }];
        });
    }

    function updateCartQuantity(productId, quantity) {
        if (quantity < 1) {
            setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
            return;
        }

        setCart((currentCart) =>
            currentCart.map((item) =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    }

    function removeFromCart(productId) {
        setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
    }

    function clearCart() {
        setCart([]);
    }

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <UserContext.Provider
            value={{ name, setname, cart, cartCount, addToCart, updateCartQuantity, removeFromCart, clearCart }}
        >
            {children}
        </UserContext.Provider>
    );
}