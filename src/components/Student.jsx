import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useState } from 'react';

const Student = ({ student }) => {
    const [attendance, setAttendance] = useState("Absent")
    const markAttendance = () => {
        setAttendance("Present")
    }
    return (
        <>
            <Box sx={{display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Card>
                    <CardContent>
                        <Typography data-testid='student-info' gutterBottom sx={{ color: 'text.primary', fontSize: 17 }}>
                            {student.name} - {student.grade}
                        </Typography>
                        <Typography sx={{ fontSize: 14 }}>Status:{attendance}</Typography>
                    </CardContent>
                    <CardActions>
                        <Button size="small" onClick={markAttendance} variant="contained">Mark Attendance</Button>
                    </CardActions>
                </Card>
            </Box>
        </>
    )
}

export default Student