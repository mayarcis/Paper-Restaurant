import { AppBar, Box, Toolbar, Typography, IconButton } from "@mui/material";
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
                    <IconButton sx={{ color: "white" }} onClick={() => navigate("/")}>
                        Home
                    </IconButton>

                    <IconButton sx={{ color: "primary" }} onClick={() => navigate("/contact")}>
                        Contact
                    </IconButton>

                    <IconButton sx={{ color: "red" }} onClick={() => navigate("/about")}>
                        About
                    </IconButton>
                </Box>

            </Toolbar>
        </AppBar>
    );
}