import { AppBar, Box, Toolbar, Typography, IconButton, Menu, MenuList } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();

    return (
        <AppBar position="static" sx={{ backgroundColor: "#456c73" }}>
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box component="img" src="favicon.svg" alt="logo" sx={{ width: 60 }} />
                    <Typography variant="h6">My App</Typography>
                </Box>

                <Box>
                    <Menu>
                        <MenuItem onClick={() => navigate("/")}>Home</MenuItem>
                        <MenuItem onClick={() => navigate("/contact")}>Contact</MenuItem>
                        <MenuItem onClick={() => navigate("/about")}>About</MenuItem>
                    </Menu>
                </Box>

            </Toolbar>
        </AppBar>
    );
}