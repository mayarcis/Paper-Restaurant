import {Card,CardHeader,CardContent,CardMedia,Button,Typography,CardActions, Container} from '@mui/material';
export default function Cards(){
    return(
        <>
        <Container sx={{ mt:"100px", color: 'white' }}>
        <Card sx={{maxWidth: 345}}>
            <CardHeader title="Card" />
            <CardMedia component={"img"} src="../../assets/hero.png"/>
            <CardContent>
                <Typography variant="h3">title</Typography>
                <Typography variant="body2" color="text.secondary">
                    This is a card component
                </Typography>
            </CardContent>
            <CardActions>
                <Button variant="text" >Click Me</Button>
                <Button variant="contained">Cancel</Button>
                <Button variant="outlined">subscribe</Button>
            </CardActions>
        </Card>
        </Container>
        </>
    );
}