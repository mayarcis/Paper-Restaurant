import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { useAuth } from "../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from '@mui/icons-material/People';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import LogoutIcon from '@mui/icons-material/Logout';
import CategoryIcon from '@mui/icons-material/Category';
import MessageIcon from '@mui/icons-material/Message';
export default function Sidebar() {
  const { Logout } = useAuth;
  const navigate = useNavigate();
  return (
    <>
      <Box
        sx={{
          position: "fixed",
          width: "235px",
          height: "100vh",
          borderRadius: 1,
          bgcolor: "#090770",
          color: "white",
          fontSize: "17px",
          fontWeight: "bold",
        }}
      >
        <List>
          <ListItem>
            <DashboardIcon />
            <ListItemButton nClick={() => navigate("/AdminDashboard")}>
              Dashboard
            </ListItemButton>
          </ListItem>

          <ListItem>
            <PeopleIcon/>
            <ListItemButton>Manage User</ListItemButton>
          </ListItem>

          <ListItem>
            <ProductionQuantityLimitsIcon/>
            <ListItemButton>Manage Prodact</ListItemButton>
          </ListItem>

          <ListItem>
            <CategoryIcon/>
            <ListItemButton>Manage Categories</ListItemButton>
          </ListItem>
          <ListItem>
            <MessageIcon/>
            <ListItemButton>Manage Message</ListItemButton>
          </ListItem>

          <ListItem>
            <LogoutIcon/>
            <ListItemButton onClick={() => navigate("/")}>
              Layout
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </>
  );
}
