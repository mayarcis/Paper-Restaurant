
import { Link } from "react-router-dom";
import { Container, Paper, Typography, Divider, TextField, Button, Box, Alert } from "@mui/material";
import { useState } from "react";
import toast from "react-hot-toast";
import {useAuth} from "../Hooks/useAuth"; //import fun 

export default function Register() {
    
    const {register}=useAuth();
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const handelSubmit=()=>{
        //reset data
        register();//call the fun
        setUserData({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""

    });
}
    
    
    
  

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

                    <TextField
                        label="Confirm Your Password"
                        type="password"
                        value={userData.confirmPassword}
                        onChange={(e) => setUserData({ ...userData, confirmPassword: e.target.value })}
                    />

                    <Button variant="contained" onClick={handelSubmit}>Register</Button>

                    <Box>
                        <Typography>
                            Already have an account?
                            <Link to="/login"> Login</Link>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </>
    );
}
