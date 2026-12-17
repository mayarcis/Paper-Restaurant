import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  MenuList,
  MenuItem,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

export default function Header() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  return (
    <AppBar position="static" sx={{ backgroundColor: "#112d44" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            component="img"
            src="favicon.svg"
            alt="logo"
            sx={{ width: 60 }}
          />
          <Typography variant="h5">My Application</Typography>
        </Box>

        <MenuList sx={{ display: "flex", flexDirection: "row" }}>
          <MenuItem onClick={() => navigate("/")}>Home</MenuItem>

          <MenuItem onClick={() => navigate("/contact")}>Contact</MenuItem>

          {!currentUser || Object.keys(currentUser).length === 0 ? (
            <>
              <MenuItem onClick={() => navigate("/register")}>
                Register
              </MenuItem>

              <MenuItem onClick={() => navigate("/login")}>
                Login
              </MenuItem>
            </>
          ) : (
            <MenuItem onClick={logout}>Logout</MenuItem>
          )}
        </MenuList>
      </Toolbar>
    </AppBar>
  );
}