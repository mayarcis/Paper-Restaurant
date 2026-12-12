import { Link } from "react-router-dom";
import { Container, Paper, Typography, Divider, TextField, Button, Box } from "@mui/material";

export default function Register() {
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

          <Divider>Continue your journy</Divider>

          {/* inputs */}
          <TextField label="Enter Your Name" type="text" />
          <TextField label="Enter Your Email" type="email" />
          <TextField label="Enter Your Password" type="password" />
          <TextField label="Confirm Your Password" type="password" />
          <Button variant="contained">Register</Button>
          <Box>
            <Typography>
              You dont have account?
              <Link to={"/login"}>Login</Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </>
  );
}