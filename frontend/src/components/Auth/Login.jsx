import {
  Container,
  Paper,
  Typography,
  Divider,
  TextField,
  Button,
  Box,

} from "@mui/material";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handelSubmit = () => {
    login({userData});
    setUserData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <>
      <Container sx={{ my: "auto" }}>
        <Paper
          elevation={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            p: 4,
          }}
        >
          <Typography variant="h2" sx={{ color: "primary.main" }}>
            Sign Up
          </Typography>

          <Divider>Continue your journey</Divider>

          <TextField
            label="Enter Your Name"
            type="text"
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
          />

          <TextField
            label="Enter Your Email"
            type="email"
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
          />

          <TextField
            label="Enter Your Password"
            type="password"
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
          />

          <Button variant="contained"  onClick={()=>navigate("/admin")}>
            Login
          </Button>
          <Typography>You Dont Have Account</Typography>
          <Button variant="text" onClick={()=>navigate("/register")}>Register</Button>
        </Paper>
      </Container>
    </>
  );
}
