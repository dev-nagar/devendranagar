import React, { useState, useEffect, useRef } from "react";
import Head from "next/head";
import OnSite from "./OnSite";
import Appointment from "./OnTheSpot";
import ResidenceClient from "./OnTheResidenceClient";
import { useSelector, useDispatch } from "react-redux";
// import { fetchProductService } from "@/store/productServices/action";
import { CircularProgress, Alert, Box } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";

const ProductService = ({
  productData = [],
  loading = false,
  setCruiseProductServiceFilter,
}) => {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  return (
    <>
      <Box
        sx={{
          px: { xs: 0.5, sm: 1, md: 1 },
          pt: { xs: 0.5, sm: 1, md: 1 },
          pb: { xs: 0.5, sm: 1, md: 1 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 2, sm: 3, md: 5 },
            alignItems: "center",
          }}
        >
          <OnSite
            products={productData || []}
            loading={loading}
            setCruiseProductServiceFilter={setCruiseProductServiceFilter}
          />
        </Box>
      </Box>
      <style jsx>{`
        .radiusborderpadd {
          border: 1px solid #00c29b;
          border-radius: 10px;
          padding: 5px 10px 5px 10px;
          height: 35px;
        }
        button.active {
          padding: 5px 10px 5px 10px;
          height: 35px;
          border-radius: 10px;
          background: #00c29b;
        }
      `}</style>
    </>
  );
};

export default ProductService;
