import { Paper, Box, TextField, Typography, Button, Stack, Radio, FormControl, FormLabel, RadioGroup, FormControlLabel, Slider, Container,Avatar} from "@mui/material";
export default function Papers() {
    return (
        <Box sx={{ my: 4, mx: 3, gap: 3 }}>
            
            <Typography>Login to Your Account</Typography>
            <Avatar sx={{ bgcolor:"orange"}}>GG</Avatar>
            <Paper
                sx={{
                    minHeight: "340px",
                    display: "flex",
                    p: 2,
                    flexDirection: "column",
                    gap: 3,
                }}
            >
                
                <TextField label="Name" type="text" variant="outlined" />
                <TextField label="Email" type="email" variant="outlined" />
                <TextField label="Password" type="password" variant="outlined" />
                <Container>

                <FormControl component="fieldset">
                    <FormLabel component="legend">
                        Gender
                    </FormLabel>
                    <RadioGroup
                        row
                        aria-labelledby="gender-label"
                        name="row-radio-buttons-group"
                    >
                        <FormControlLabel
                            value="female"
                            control={<Radio />}
                            label="Female"
                        />
                        <FormControlLabel value="male" control={<Radio />} label="Male" />
                        <FormControlLabel value="other" control={<Radio />} label="Other" />
                        <FormControlLabel
                            value="disabled"
                            disabled
                            control={<Radio />}
                            label="other"
                        />
                    </RadioGroup>
                </FormControl>
               </Container>
                <Slider
                    size="small"
                    defaultValue={70}
                    aria-label="Small"
                    valueLabelDisplay="auto"
                />
                <Slider defaultValue={50} aria-label="Default" valueLabelDisplay="auto" />

                <Stack
                    sx={{
                        display: "flex",
                        flexDirection: "row",
                        gap: 2,
                        justifyContent: "center",
                        flexWrap: "wrap"
                    }}
                >
                    <Button variant="contained">Login</Button>
                    <Button variant="contained">Login</Button>
                    <Button variant="contained">Login</Button>
                    <Button variant="contained">Login</Button>
                </Stack>
            </Paper>
        </Box>
    );
}
