import {
    Container,
    Box,
    TextField,
    Typography,
    Button,

} from "@mui/material";
import { useAuth } from "../components/Hooks/useAuth";
import Header from "../components/Layout/Header";
import toast from "react-hot-toast";
export default function Contact() {
    const { currentUser } = useAuth();
    
    return (
        <>
            <Header />
            <Container sx={{ mt: 4 }}>
                <Box sx={{ bgcolor: "white", color: "black", mt: 4, p: 3 }}>
                    <Typography>Hello {currentUser.name}</Typography>
                    <TextField
                        label="Enter your Message"
                        multiline
                        rows={4}
                        fullWidth
                    ></TextField>

                    <Button variant="contained"
                        onClick={() => {
                            toast.success("Message Saved Successfully");
                            
                        }}
                    >
                        Save
                    </Button>
                </Box>
            </Container>    
            
        </>
    );
}
