import {Paper,Box,TextField,Typography,Button} from '@mui/material';
export default function Papers() {
    return (
        <Box sx={{my:4,mx:3}}>
            <Typography>Login to Your Account</Typography>
            <Paper sx={{height: "320px",display:"flex",p:2,flexDirection:"column",gap:3}}>
                <TextField label="Name"  type="text" variant="outlined" />
                <TextField label="Email"  type="email" variant="outlined" />
                <TextField label="Password"  type="password" variant="outlined" />
                <Button variant="contained">Login</Button>
                
            </Paper>
            
        </Box>
    );
}