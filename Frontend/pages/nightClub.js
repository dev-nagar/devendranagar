import React from 'react';
import {
    Box,
    Button,
    Container,
    FormControl,
    FormHelperText,
    MenuItem,
    Select,
    TextField,
    Typography,
} from '@mui/material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import HeaderUser from './header/Header';
import SidebarUser from './sidebarUser';
import UserFooter from './footer/Footer';

const roomData = [
    {
        roomType: 'Deluxe',
        roomPrice: 3000,
        isAvailable: true,
        roomQuantity: 5,
        totalMembers: 2,
    },
    {
        roomType: 'Suite',
        roomPrice: 5000,
        isAvailable: false,
        roomQuantity: 0,
        totalMembers: 4,
    },
    {
        roomType: 'Standard',
        roomPrice: 2000,
        isAvailable: true,
        roomQuantity: 3,
        totalMembers: 8,
    },
];

const validationSchema = Yup.object().shape({
    roomCategory: Yup.string().required('Table type is required'),
    numberOfTables: Yup.number()
        .required('Number of tables is required')
        .min(1, 'At least 1 table is required'),
        
    date: Yup.string().required('Date is required'),
    time: Yup.string().required('Time is required'),
});

const styles = {
    label: {
        fontWeight: '500 !important',

    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: "22px"
    },
}
const customTextFieldSx = {
    "& .MuiOutlinedInput-root": {
        borderRadius: "10px",
        height: "50px",
        "& fieldset": { borderColor: "#00C29B" },
        "&:hover fieldset": { borderColor: "#00C29B" },
        "&.Mui-focused fieldset": {
            borderColor: "#00C29B",
        },
    },
};

const NightClubForm = () => {
    return (
        <Formik
            initialValues={{
                roomCategory: '',
                roomPrice: '',
                totalMembers: '',
                numberOfTables: '',
                date: '',
                time: '',
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
                console.log('Form submitted:', values);
            }}
        >
            {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                setFieldValue,
            }) => (
                <>
                    <div className="all-main-container">
                        <HeaderUser />
                        <SidebarUser />
                        <Container fluid className="container-main">
                            <Form>
                                <Box sx={{ p: 4 }}>
                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                        textAlign="center"
                                        sx={{ fontWeight: 600 }}
                                    >
                                        Availability
                                    </Typography>
                                    <div style={styles.formGroup}>
                                        <label htmlFor="roomCategory" style={styles.label}>
                                            Select Table Type
                                        </label>
                                        <FormControl
                                            fullWidth
                                            error={touched.roomCategory && Boolean(errors.roomCategory)}
                                            sx={{
                                                "& .MuiOutlinedInput-root": {
                                                    borderRadius: "10px",
                                                    height: "50px",
                                                    "& fieldset": { borderColor: "#00C29B" },
                                                    "&:hover fieldset": { borderColor: "#00C29B" },
                                                    "&.Mui-focused fieldset": {
                                                        borderColor: "#00C29B",
                                                    },
                                                   
                                                },
                                            }}
                                        >
                                            <Select
                                                id="roomCategory"
                                                name="roomCategory"
                                                value={values.roomCategory}
                                                onChange={(e) => {
                                                    const selectedType = e.target.value;
                                                    const selected = roomData.find(room => room.roomType === selectedType);
                                                    setFieldValue('roomCategory', selectedType);
                                                    setFieldValue('roomPrice', selected?.roomPrice || '');
                                                    setFieldValue('totalMembers', selected?.totalMembers || '');
                                                }}
                                                onBlur={handleBlur}
                                                displayEmpty
                                                renderValue={(selected) => {
                                                    if (!selected) {
                                                        return <em>Select Table</em>;
                                                    }
                                                    return selected;
                                                }}
                                                
                                            >
                                                <MenuItem value="" disabled>
                                                    <em>Select Table</em>
                                                </MenuItem>
                                                {roomData.map((room, index) => (
                                                    <MenuItem
                                                        key={`${room.roomType}-${index}`}
                                                        value={room.roomType}
                                                        disabled={!room.isAvailable}
                                                    >
                                                        <Box display="flex" flexDirection="column">
                                                            <Typography>
                                                                {room.roomType} - ₹{room.roomPrice}
                                                            </Typography>
                                                            <Typography
                                                                sx={{
                                                                    color: room.isAvailable ? "#00C29B" : "red",
                                                                    fontSize: "0.9rem",
                                                                    fontWeight: 500,
                                                                }}
                                                            >
                                                                {room.isAvailable ? "✔ Available" : "✖ Not Available"} - {room.roomQuantity}
                                                            </Typography>
                                                            <Typography>
                                                                Total Members Allow - {room.totalMembers}
                                                            </Typography>
                                                        </Box>
                                                    </MenuItem>
                                                ))}
                                            </Select>

                                            <FormHelperText>
                                                {touched.roomCategory && errors.roomCategory}
                                            </FormHelperText>
                                        </FormControl>
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label htmlFor="roomPrice" style={styles.label}>
                                            Price
                                        </label>
                                        <TextField
                                            id="roomPrice"
                                            name="roomPrice"
                                            value={values.roomPrice}
                                            fullWidth
                                            placeholder="Enter price"
                                            InputProps={{ readOnly: true }}
                                            sx={customTextFieldSx}
                                        />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label htmlFor="totalMembers" style={styles.label}>
                                            Number of Members
                                        </label>
                                        <TextField
                                            id="totalMembers"
                                            name="totalMembers"
                                            type="number"
                                            value={values.totalMembers}
                                            fullWidth
                                            placeholder="Number of members"
                                            InputProps={{ readOnly: true }}
                                            sx={customTextFieldSx}
                                        />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label htmlFor="numberOfTables" style={styles.label}>
                                            Number of Tables
                                        </label>
                                        <TextField
                                            id="numberOfTables"
                                            name="numberOfTables"
                                            type="number"
                                            value={values.numberOfTables}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            fullWidth
                                            placeholder="Enter number of tables"
                                            error={touched.numberOfTables && Boolean(errors.numberOfTables)}
                                            helperText={touched.numberOfTables && errors.numberOfTables}
                                            sx={customTextFieldSx}
                                        />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label htmlFor="date" style={styles.label}>
                                            Select Date
                                        </label>
                                        <TextField
                                            id="date"
                                            name="date"
                                            type="date"
                                            value={values.date}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            fullWidth
                                            InputLabelProps={{ shrink: true }}
                                            error={touched.date && Boolean(errors.date)}
                                            helperText={touched.date && errors.date}
                                            sx={customTextFieldSx}
                                        />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label htmlFor="time" style={styles.label}>
                                            Select Time
                                        </label>
                                        <TextField
                                            id="time"
                                            name="time"
                                            type="time"
                                            value={values.time}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            fullWidth
                                            InputLabelProps={{ shrink: true }}
                                            error={touched.time && Boolean(errors.time)}
                                            helperText={touched.time && errors.time}
                                            sx={customTextFieldSx}
                                        />
                                    </div>
                                    <Box textAlign="center">
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            sx={{
                                                backgroundColor: '#00C29B',
                                                fontSize: '1rem',
                                                textTransform: 'none',
                                                borderRadius: '10px',
                                                fontWeight: 'bold',
                                                height: '50px',
                                                width: '400px',
                                                margin: '0 auto',
                                            }}
                                        >
                                            Continue
                                        </Button>
                                    </Box>

                                </Box>
                            </Form>
                        </Container>
                    </div>
                    <div className="footer-sidebar-space">
                        <UserFooter />
                    </div>
                </>
            )}
        </Formik>
    );
};

export default NightClubForm;
