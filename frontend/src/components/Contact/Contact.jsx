import { Paper, Box, TextField, Typography, Button, Stack, Radio, FormControl, FormLabel, RadioGroup, FormControlLabel, Slider, Container,Avatar} from "@mui/material";
export default function Contact() {
    return (
        <Box sx={{ my: 4, mx: 3, gap: 3 }}>
            
            <Typography>Contact Us</Typography>
            <Paper
                sx={{
                    minHeight: "340px",
                    display: "flex",
                    p: 2,
                    flexDirection: "column",
                    gap: 3,
                }}
            >
                
                <TextField label="Name" type="text"  />
                <TextField label="Email" type="email"  />
                <TextField label="Message" type="text" rows={4} multiline />
                <Button variant="contained">Login</Button>
                
                
            </Paper>
        </Box>
    );
}
