
import { Box, Button, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function AddProdactForm({ open, onClose, onSave, editProduct }) {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");

    useEffect(() => {
        if (editProduct) {
            setName(editProduct.name);
            setDescription(editProduct.description);
            setPrice(editProduct.price);
            setQuantity(editProduct.quantity);
        } else {
            setName("");
            setDescription("");
            setPrice("");
            setQuantity("");
        }
    }, [editProduct, open]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !price || quantity === "") {
            return;
        }

        onSave({
            name,
            description,
            price: Number(price),
            quantity: Number(quantity)
        });

        onClose();
    };

    if (!open) return null;

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ p: 3, maxWidth: 500 }}>

            <Typography variant="h5" sx={{ mb: 2 }}>
                {editProduct ? "Update Product" : "Add Product"}
            </Typography>

            <TextField
                fullWidth
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                sx={{ mb: 2 }}
                required
            />

            <TextField
                fullWidth
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                sx={{ mb: 2 }}
            />

            <TextField
                fullWidth
                label="Price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                sx={{ mb: 2 }}
                required
            />

            <TextField
                fullWidth
                label="Quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                sx={{ mb: 2 }}
                required
            />

            <Button type="submit" variant="contained">
                {editProduct ? "Update" : "Save"}
            </Button>

            <Button onClick={onClose} sx={{ ml: 1 }}>
                Cancel
            </Button>

        </Box>
    );
}
