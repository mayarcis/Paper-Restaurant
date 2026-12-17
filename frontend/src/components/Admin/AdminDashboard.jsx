import { Container, Typography } from "@mui/material";
import { useAuth } from "../Hooks/useAuth";
import Sidebar from "../Admin/Sidebar/Sidebar";
import {Box} from '@mui/material'
export default function AdminDashboard(){
    const {currentUser}=useAuth();
    return(
     <>
     <Box sx={{display:"flex",flexDirection:"row"}}>
        <Box sx={{ flex: 1 }} >
            <Sidebar/>
        </Box>
        
        <Container sx={{mt:2}}>
        <Typography sx={{ flex: 4 }}> Hello {currentUser.name}</Typography>
        </Container>

     </Box>
     
     
     
     </>
    );
}