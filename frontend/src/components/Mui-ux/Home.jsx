import { Container, Box } from "@mui/material";

export default function Home() {
    return (
        <>
            <Container sx={{ backgroundColor: "pink",my:4 , height:"200px",width:"150px" }}></Container>

             <Container sx={{ backgroundColor: "red" ,my:1,height:"200px",width:"150px"}}></Container>

            <Box sx={{ backgroundColor: "blue", width: 100, height:"200px",width:"150px" }}></Box>
            <Box sx={{ backgroundColor: "black", width: 100,height:"200px",width:"150px"}}></Box>
        </>
    );
}