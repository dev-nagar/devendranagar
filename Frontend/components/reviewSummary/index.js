"use client";

import React from "react";
import {
  Container,
  Card,
  Typography,
  Button,
  Divider,
  Grid,
  Box,
} from "@mui/material";
import "bootstrap/dist/css/bootstrap.min.css";

const ReviewSummary = ({ movieData, cruiseData }) => {
  const orderOptions = movieData || cruiseData; // Fix destructuring reference

  if (!orderOptions) {
    return <Typography>No booking data available</Typography>;
  }

  return (
    <Container className="d-flex justify-content-center align-items-start min-vh-100 mt-130">
      <Card
        elevation={3}
        sx={{
          width: 450,
          height: 450,
          p: 3,
          textAlign: "center",
          boxShadow: "none",
          border: "1px solid #D9D9D9",
        }}
      >
        {/* Header */}
        <Typography variant="h6" fontWeight="bold">
          Review Summary
        </Typography>

        {/* Event Details */}
        <Box mt={2} textAlign="left">
          <Typography variant="subtitle1" fontWeight="bold">
            {orderOptions?.title || "N/A"}{" "}
            <span style={{ float: "right" }}>
              {orderOptions?.price || orderOptions?.pricePerTicket}
            </span>
          </Typography>
          <Typography variant="body2" fontWeight="bold">
            {orderOptions?.date || "N/A"}
          </Typography>
          <Typography variant="body2" fontWeight="bold">
            {orderOptions?.category || "N/A"}{" "}
            <span style={{ float: "right" }}>
              {orderOptions?.tickets || "N/A"}
            </span>
          </Typography>
        </Box>

        <Divider sx={{ my: 2, borderBottom: "1.7px solid #E0E0E0" }} />

        {/* Price Breakdown */}
        <Grid spacing={1}>
          <Box mt={2} textAlign="left">
            <Typography variant="body2">
              Amount
              <span
                style={{
                  float: "right",
                  fontWeight: "600",
                  fontSize: "18.59px",
                  lineHeight: "26.29px",
                }}
              >
                {orderOptions?.amount ? `${orderOptions.amount} €` : "N/A"}
              </span>
            </Typography>

            <Typography variant="body2" paddingTop="15px">
              Tax & Fees
              <span
                style={{
                  float: "right",
                  fontWeight: "600",
                  fontSize: "18.59px",
                  lineHeight: "26.29px",
                }}
              >
                {orderOptions?.tax ? `${orderOptions.tax} €` : "N/A"}
              </span>
            </Typography>
          </Box>
          <Divider sx={{ my: 2, borderBottom: "1.7px solid #E0E0E0" }} />
          <Box mt={2} textAlign="left">
            <Typography variant="body2">
              Sub Total
              <span
                style={{
                  float: "right",
                  fontWeight: "600",
                  fontSize: "18.59px",
                  lineHeight: "26.29px",
                }}
              >
                {orderOptions?.subtotal ? `${orderOptions.subtotal} €` : "N/A"}
              </span>
            </Typography>

            <Typography variant="body2" paddingTop="15px">
              Total
              <span
                style={{
                  float: "right",
                  fontWeight: "600",
                  fontSize: "18.59px",
                  lineHeight: "26.29px",
                }}
              >
                {orderOptions?.total ? `${orderOptions.total} €` : "N/A"}
              </span>
            </Typography>
          </Box>
        </Grid>

        <Divider sx={{ my: 2, borderBottom: "1.7px solid #E0E0E0" }} />

        {/* Pay Now Button */}
        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: "#00C29B",
            color: "#fff",
            marginTop: "10px",
            height: "51px",
            borderRadius: "10px",
            fontWeight: "600",
            fontSize: "20px",
            lineHeight: "41.43px",
          }}
        >
          Pay Now
        </Button>
      </Card>
    </Container>
  );
};

export default ReviewSummary;
