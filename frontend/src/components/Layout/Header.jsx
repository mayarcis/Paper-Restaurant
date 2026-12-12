
import { Box, AppBar, Toolbar, Typography, MenuList, MenuItem } from "@mui/material";
import {useNavigate}  from "react-router-dom";
export default function Header() {
  const navigate = useNavigate();
  return (
    <AppBar position="static" sx={{ backgroundColor: "#d3bbbb" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

        
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box component="img" src="favicon.svg" alt="logo" sx={{ width: 60 }} />
          <Typography variant="h5">My Applaction</Typography>
        </Box>

        
        <MenuList sx={{ display: "flex", flexDirection: "row" }}>
          <MenuItem onClick={() => navigate("/")}>Home</MenuItem>
          <MenuItem onClick={() => navigate("/contact")}>Contact</MenuItem>
          <MenuItem onClick={() => navigate("/login")}>Login</MenuItem>
          <MenuItem onClick={() => navigate("/register")}>Register</MenuItem>
        </MenuList>

      </Toolbar>
    </AppBar>
  );
}