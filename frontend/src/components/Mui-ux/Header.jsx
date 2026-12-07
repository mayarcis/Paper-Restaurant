import {AppBar,Toolbar,Typography} from '@mui/material';
export default function Header() {
    return (
        <AppBar>
            <Toolbar>
                <Typography variant="body1">Home</Typography>
                <Typography variant="body1">About</Typography>
                <Typography variant="body1">Contact</Typography>
                <Typography variant="body1">Login</Typography>
            </Toolbar>
            
        </AppBar>
    );
}
/* <Typography> to write in it h1,....,h6,body1,body2,caption */