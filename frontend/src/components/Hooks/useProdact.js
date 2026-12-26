
import { useState } from "react";

const products = [
    {
        id: 1,
        name: "Laptop",
        description: "Dell Inspiron Laptop",
        price: 550,
        quantity: 10
    },
    {
        id: 2,
        name: "Keyboard",
        description: "Mechanical Keyboard",
        price: 45,
        quantity: 20
    },
    {
        id: 3,
        name: "Mouse",
        description: "Wireless Mouse",
        price: 25,
        quantity: 15
    },
    {
        id: 4,
        name: "Monitor",
        description: "Samsung Monitor",
        price: 180,
        quantity: 8
    },
    {
        id: 5,
        name: "Headphones",
        description: "Wireless Headphones",
        price: 75,
        quantity: 12
    }
];

export const useProdacts = () => {

    const [prodacts, setProdacts] = useState(() => {
        const savedProducts = localStorage.getItem("products");

        return savedProducts === null
            ? products
            : JSON.parse(savedProducts);
    });
//add
    const addProduct = (product) => {
        const newProduct = {
            ...product,
            id: Date.now()
        };

        const newProducts = [...prodacts, newProduct];

        setProdacts(newProducts);
        localStorage.setItem("products", JSON.stringify(newProducts));
    };
//update
    const updateProduct = (id, updatedProduct) => {
        const newProducts = prodacts.map((product) =>
            product.id === id
                ? { ...product, ...updatedProduct }
                : product
        );

        setProdacts(newProducts);
        localStorage.setItem("products", JSON.stringify(newProducts));
    };
//delete
    const deleteProduct = (id) => {
        const newProducts = prodacts.filter(
            (product) => product.id !== id
        );

        setProdacts(newProducts);
        localStorage.setItem("products", JSON.stringify(newProducts));
    };

    return {
        prodacts,
        addProduct,
        updateProduct,
        deleteProduct
    };
};
