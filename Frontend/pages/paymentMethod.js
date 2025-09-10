import React from "react";
import Layout from "@/components/layout/Layout";
import {
  Box,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { FaCreditCard, FaPaypal, FaWallet, FaMoneyBill } from "react-icons/fa";

const PaymentMethod = () => {
  return (
    <Layout>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <Box
          sx={{
            width: 400,
            border: "2px solid #ddd",
            borderRadius: 2,
            boxShadow: "none",
            backgroundColor: "white",
            border: "1px solid #D9D9D9",
          }}
        >
          <Typography
            variant="h6"
            align="left"
            sx={{
              mb: 3,
              color: "#00C29B",
              fontSize: "22px",
              borderBottom: "1px solid #D9D9D9",
              padding: 3,
            }}
          >
            Add Payment Method
          </Typography>
          <FormControl component="fieldset" sx={{ padding: 3 }}>
            <Typography
              component="div"
              className="d-flex align-items-center"
              sx={{
                fontWeight: "600",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                mb: 2,
              }}
            >
              <FaCreditCard style={{ marginRight: "8px", color: "#FFB400" }} />
              Credit card or debit card
            </Typography>
            <Typography
              component="div"
              className="d-flex align-items-center"
              sx={{
                fontWeight: "600",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                mb: 2,
              }}
            >
              <FaPaypal style={{ marginRight: "8px", color: "#003087" }} />
              PayPal
            </Typography>
            <Typography
              component="div"
              className="d-flex align-items-center"
              sx={{
                fontWeight: "600",
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                mb: 2,
              }}
            >
              <FaWallet style={{ marginRight: "8px", color: "#4CAF50" }} />
              Wallets
            </Typography>
          </FormControl>
        </Box>
      </Box>
    </Layout>
  );
};

export default PaymentMethod;
