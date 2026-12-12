import { Link } from "react-router-dom";
import { Container, Paper, Typography, Divider, TextField, Button, Box } from "@mui/material";

export default function Login() {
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
            Sign In
          </Typography>

          <Divider>Continue your journy</Divider>

          {/* inputs */}
          <TextField label="Enter Your Name" type="text" />
          <TextField label="Enter Your Email" type="email" />
          <TextField label="Enter Your Password" type="password" />
          <Button variant="contained">Login</Button>
          <Box>
            <Typography>
              You dont have account?
              <Link to={"/register"}>Register</Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </>
  );
}