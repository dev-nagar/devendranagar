"use client";
import { useState } from "react";
import {
  Container,
  TextField,
  Typography,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Card,
  CardContent,
  MenuItem,
  Select,
  Grid,
  InputLabel,
  Box,
} from "@mui/material";
import Layout from "@/components/layout/Layout";
import MapComponent from "./Tabbing/Maps/Map";
import { useRouter } from "next/router";

const RelaxactionPaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState("");
  const router = useRouter();

  const handleClick = () => {
    router.push("/ratingsReviews");
  }

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Home
        </Typography>
        <Typography variant="subtitle1" align="center" gutterBottom>
          Book on-site appointments for your beauty and relaxation needs.
        </Typography>
        <Grid container spacing={4}>
          {/* Home Address Input */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mt: 3 }}>
              Home Address
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter your complete address"
              variant="outlined"
              sx={{ mt: 1 }}
            />
            {/* Map Placeholder */}
            <Card sx={{ mt: 2, height: 200 }}>
              <CardContent>
                <Typography align="center">
                  <MapComponent /> Map will be displayed here
                </Typography>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <Typography variant="h6" sx={{ mt: 3 }}>
              Additional Info
            </Typography>
            <FormControlLabel control={<Checkbox />} label="Parking location" />
            <FormControlLabel
              control={<Checkbox />}
              label="Elevator availability"
            />
          </Grid>

          {/* Payment Method */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mt: 3 }}>
              Select Payment Method
            </Typography>
            {/* Credit / Debit Card Option */}
            <FormControl
              fullWidth
              sx={{ mt: 2, borderBottom: "1px solid #ccc" }}
            >
              <InputLabel>Credit / Debit Card</InputLabel>
              <Select
                variant="standard"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <MenuItem value="Visa">Visa</MenuItem>
                <MenuItem value="MasterCard">MasterCard</MenuItem>
              </Select>
            </FormControl>
            {/* PayPal Option */}
            <FormControl
              fullWidth
              sx={{ mt: 2, borderBottom: "1px solid #ccc" }}
            >
              <InputLabel>Paypal</InputLabel>
              <Select
                variant="standard"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <MenuItem value="Paypal">Paypal</MenuItem>
              </Select>
            </FormControl>

            {/* Stripe Option with Radio Button */}
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              sx={{ mt: 2, borderBottom: "1px solid #ccc", pb: 2 }}
            >
              <Typography variant="body1">Stripe</Typography>
              <input type="radio" name="payment" />
            </Box>

            {/* Pay Now Button */}
            <Button
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                bgcolor: "black",
                color: "white",
                "&:hover": { bgcolor: "#333" },
              }}
              onClick={handleClick}
            >
              Pay now
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
};

export default RelaxactionPaymentPage;
