
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Button
} from "@mui/material";

import { useAuth } from "../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";
import LogoutIcon from "@mui/icons-material/Logout";
import CategoryIcon from "@mui/icons-material/Category";
import MessageIcon from "@mui/icons-material/Message";
import ReorderIcon from "@mui/icons-material/Reorder";

export default function Sidebar({ isOpen, handleToggle }) {
  const { Logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          width: isOpen ? "235px" : "90px",
          height: "100vh",
          borderRadius: 1,
          bgcolor: "#090770",
          color: "white",
          fontSize: isOpen ? "17px" : "10px",
          fontWeight: "bold",
          overflowY: "scroll",
          textAlign: "left",
        }}
      >
        <Button onClick={handleToggle}>
          <ReorderIcon sx={{ fontSize: 30, color: "primary.main" }} />
        </Button>

        <List>
          <ListItem>
            <DashboardIcon />
            {isOpen && (
              <ListItemButton onClick={() => navigate("/admin/dashboard")}>
                <ListItemText primary="Dashboard" />
              </ListItemButton>
            )}
          </ListItem>

          <ListItem>
            <PeopleIcon />
            {isOpen && (
              <ListItemButton onClick={() => navigate("/admin/manage/user")}>
                <ListItemText primary="Manage User" />
              </ListItemButton>
            )}
          </ListItem>

          <ListItem>
            <ProductionQuantityLimitsIcon />
            {isOpen && (
              <ListItemButton onClick={() => navigate("/admin/manage/prodact")}>
                <ListItemText primary="Manage Product" />
              </ListItemButton>
            )}
          </ListItem>

          <ListItem>
            <CategoryIcon />
            {isOpen && (
              <ListItemButton>
                <ListItemText primary="Manage Categories" />
              </ListItemButton>
            )}
          </ListItem>

          <ListItem>
            <MessageIcon />
            {isOpen && (
              <ListItemButton>
                <ListItemText primary="Manage Message" />
              </ListItemButton>
            )}
          </ListItem>

          <ListItem>
            <LogoutIcon />
            {isOpen && (
              <ListItemButton onClick={() => navigate("/")}>
                <ListItemText primary="Logout" />
              </ListItemButton>
            )}
          </ListItem>
        </List>
      </Box>
    </>
  );
}
