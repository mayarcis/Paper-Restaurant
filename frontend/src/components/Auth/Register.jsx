
import { Link } from "react-router-dom";
import { Container, Paper, Typography, Divider, TextField, Button, Box } from "@mui/material";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";
import { IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { register } = useAuth();

    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handelSubmit = () => {

        const success = register({ userData });

        if (success) {
            setUserData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });
        }
    };

    return (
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
                    type={showPassword ? "text" : "password"}
                    value={userData.password}
                    onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                    slotProps={{
                        input: {
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }
                    }}
                />

                <TextField
                    label="Confirm Your Password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={userData.confirmPassword}
                    onChange={(e) => setUserData({ ...userData, confirmPassword: e.target.value })}
                    slotProps={{
                        input: {
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }
                    }}
                />

                <Button variant="contained" onClick={handelSubmit}>
                    Register
                </Button>

                <Box>
                    <Typography>
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}
