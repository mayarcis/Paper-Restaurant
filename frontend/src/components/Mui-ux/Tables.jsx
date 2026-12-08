import {Table,TableContainer,TableHead,TableRow,TableCell, TableBody,  Paper, Alert, LinearProgress, CircularProgress} from '@mui/material';
export default function Tables() {
    return (
        <TableContainer sx={{my:3,p:3}} component={Paper}>
          <LinearProgress></LinearProgress>
          <Alert>This is a simple table</Alert>
          <CircularProgress></CircularProgress>
            <Table sx={{size:"large",width: "70%"}}>
                <TableHead>
                    <TableRow>
                        <TableCell>Dessert</TableCell>
                        <TableCell align="right">Calories</TableCell>
                        <TableCell align="right">Fat (g)</TableCell>
                        <TableCell align="right">Carbs (g)</TableCell>
                        <TableCell align="right">Protein (g)</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    <TableRow>
                        <TableCell>Cupcake</TableCell>
                        <TableCell align="right">305</TableCell>
                        <TableCell align="right">3.7</TableCell>
                        <TableCell align="right">67</TableCell>
                        <TableCell align="right">4.3</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell>Donut</TableCell>
                        <TableCell align="right">452</TableCell>
                        <TableCell align="right">25</TableCell>
                        <TableCell align="right">51</TableCell>
                        <TableCell align="right">4.9</TableCell>
                    </TableRow>

                    <TableRow>
                        <TableCell>Eclair</TableCell>
                        <TableCell align="right">262</TableCell>
                        <TableCell align="right">16</TableCell>
                        <TableCell align="right">24</TableCell>
                        <TableCell align="right">6</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </TableContainer>
    );
}
