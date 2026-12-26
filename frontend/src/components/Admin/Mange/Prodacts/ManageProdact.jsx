
import {
    Box,
    Button,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
    Modal
} from "@mui/material";

import { useState } from "react";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import { useProdacts } from "../../../Hooks/useProdact";
import AddProdactForm from "./AddProdactForm";

export default function ManageProdact() {

    const {
        prodacts,
        addProduct,
        updateProduct,
        deleteProduct
    } = useProdacts();

    const [isOpen, setIsOpen] = useState(false);
    const [editProduct, setEditProduct] = useState(null);

    const [deleteOpen, setDeleteOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const handleAdd = () => {
        setEditProduct(null);
        setIsOpen(true);
    };

    const handleEdit = (product) => {
        setEditProduct(product);
        setIsOpen(true);
    };

    const handleClose = () => {
        setIsOpen(false);
        setEditProduct(null);
    };

    const handleSave = (product) => {
        if (editProduct) {
            updateProduct(editProduct.id, product);
        } else {
            addProduct(product);
        }
    };

    const handleDelete = (id) => {
        setSelectedId(id);
        setDeleteOpen(true);
    };

    const confirmDelete = () => {
        deleteProduct(selectedId);
        setDeleteOpen(false);
        setSelectedId(null);
    };

    return (
        <Box sx={{ p: 3 }}>

            <Typography variant="h3" sx={{ p: 1 }}>
                Manage Product
            </Typography>

            <Box sx={{ display: "flex", mb: 2 }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                >
                    Add Product
                </Button>
            </Box>

            <AddProdactForm
                open={isOpen}
                onClose={handleClose}
                onSave={handleSave}
                editProduct={editProduct}
            />

            <Table sx={{ minWidth: 900 }}>

                <TableHead>
                    <TableRow>
                        <TableCell>#</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Description</TableCell>
                        <TableCell>Price</TableCell>
                        <TableCell>Quantity</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {prodacts.map((product, idx) => (
                        <TableRow key={product.id}>

                            <TableCell>{idx + 1}</TableCell>
                            <TableCell>{product.name}</TableCell>
                            <TableCell>{product.description}</TableCell>
                            <TableCell>{product.price}</TableCell>
                            <TableCell>{product.quantity}</TableCell>

                            <TableCell>
                                <Tooltip title="Delete Product">
                                    <Button
                                        variant="contained"
                                        color="error"
                                        sx={{ m: 1 }}
                                        onClick={() => handleDelete(product.id)}
                                    >
                                        <DeleteIcon />
                                    </Button>
                                </Tooltip>

                                <Tooltip title="Update Product">
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={() => handleEdit(product)}
                                    >
                                        <EditIcon />
                                    </Button>
                                </Tooltip>
                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>

            </Table>

            <Modal
                open={deleteOpen}
                onClose={() => setDeleteOpen(false)}
            >
                <Box
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: 350,
                        bgcolor: "background.paper",
                        boxShadow: 24,
                        borderRadius: 2,
                        p: 3
                    }}
                >
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Confirm Delete
                    </Typography>

                    <Typography sx={{ mb: 3 }}>
                        Are you sure you want to delete this product?
                    </Typography>

                    <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
                        <Button onClick={() => setDeleteOpen(false)}>
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            color="error"
                            onClick={confirmDelete}
                        >
                            Delete
                        </Button>
                    </Box>
                </Box>
            </Modal>

        </Box>
    );
}
