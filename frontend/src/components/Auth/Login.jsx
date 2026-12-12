

import { Container, Paper, Typography, Divider, TextField, Button, Box } from "@mui/material";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

export default function Login() {
    const { login } = useAuth();

    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handelSubmit = () => {
         login();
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
                        onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                    />

                    <TextField
                        label="Enter Your Password"
                        type="password"
                        value={userData.password}
                        onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                    />

                

                    <Button variant="contained" onClick={handelSubmit}>
                        Login
                    </Button>

                    
                </Paper>
            </Container>
        </>
    );
}
