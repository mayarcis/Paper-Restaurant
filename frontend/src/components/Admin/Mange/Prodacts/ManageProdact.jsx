import {
    Box,
    Button,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    MenuItem,
    Typography,
} from "@mui/material";

import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import toast from "react-hot-toast";

export default function ManageProdact() {
   const [prodact, setProdacts] = useState(
    (JSON.parse(localStorage.getItem("users")) || []).map(
      (user, index) => ({
        ...user,
        id: user.id ?? index + 1
      })
    )
  );
    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h3" sx={{ p: 1 }}>
                Manage Prodact
            </Typography>
            <Box sx={{ display: "flex", justifyContent:"flex-start" }}>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                >

                </Button>

            </Box>

            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>#</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Descraption</TableCell>
                        <TableCell>Price</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody></TableBody>
            </Table>
        </Box>
    );
}
