import React, { useRef, useState, useEffect } from "react";
import Head from "next/head";
import { IoAddCircleOutline, FaBeer } from "react-icons/io5";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { LocationOn, Check } from "@mui/icons-material";
import {
  Checkbox,
  IconButton,
  Tooltip,
  Avatar,
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
} from "@mui/material";
// import WifiIcon from "@mui/icons-material/Wifi";
// import AccessibleIcon from "@mui/icons-material/Accessible";
// import LocalParkingIcon from "@mui/icons-material/LocalParking";
// import RestaurantIcon from "@mui/icons-material/Restaurant";
// import GroupsIcon from "@mui/icons-material/Groups";
// import SpaIcon from "@mui/icons-material/Spa";
// import FavoriteIcon from "@mui/icons-material/Favorite";
// import ProposModal from "../ProposModal";
import MapComponent from "@/pages/Tabbing/Maps/Map";

import PhoneIcon from "@mui/icons-material/Phone";
import { useTranslation } from "react-i18next";

const AboutPage = ({ aboutData }) => {
  const {t}=useTranslation();
  //console.log("aboutDataaboutData", aboutData);
  const center = {
    lat: aboutData?.company_lat,
    lng: aboutData?.company_lon,
  };
  return (
    <>
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontSize: { xs: "13px", sm: "14px", md: "16px", lg: "16px" },
            // mb: "10px",
            fontWeight: "bold",
          }}
        >
          {t("categoryVideo.wheretoFindUs")}
        </Typography>
        <Typography variant="h6">
          <LocationOn sx={{ fontSize: { xs: 19, md: 25 } }} />
          <Box
            component="span"
            sx={{
              fontSize: { xs: "13px", sm: "14px", md: "16px", lg: "16px" },
              fontWeight: "bold",
              mb: "10px",
            }}
          >
            {aboutData?.distance_km} km {aboutData?.automatic_address?.address1}
          </Box>
        </Typography>
        <MapComponent center={center} />
        <Box sx={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <PhoneIcon sx={{ fontSize: { xs: 19, md: 25 }, mr: 1 }} />
          <Box
            component="span"
            sx={{
              fontSize: { xs: "13px", sm: "14px", md: "16px", lg: "16px" },
            }}
          >
            {t("addEmployee.contactNo")} : {aboutData?.feedback[0]?.user?.phone}
          </Box>
        </Box>
        <Box
          sx={{
            mt: 1.4,
            border: "1px solid #eee",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          {aboutData?.opening_hours?.map((place, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                borderBottom:
                  index !== aboutData.opening_hours.length - 1
                    ? "1px solid #eee"
                    : "none",
                p: 1,
              }}
            >
              <Box
                sx={{
                  fontWeight: 600,
                  width: "40%",
                  whiteSpace: "nowrap",
                  fontSize: { xs: "13px", sm: "14px", md: "15px" },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-start",
                }}
              >
                {place?.day}
              </Box>
              <Box
                sx={{
                  width: "60%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.6,
                }}
              >
                {place?.hours?.map((hour, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      p: "4px 8px",
                      fontSize: { xs: "12px", sm: "13px", md: "14px" },
                      backgroundColor: "#f9f9f9",
                      borderRadius: "6px",
                      width: "fit-content",
                    }}
                  >
                    {hour?.time}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        <Typography
          variant="h6"
          sx={{
            mr: { sm: "20px", xs: 0 },
            textAlign: { xs: "left", sm: "left" },
            mt: { xs: 0.5, sm: 1 },
            fontSize: { xs: "13px", sm: "14px", md: "16px", lg: "18px" },
            fontWeight: "bold",
          }}
        >
          {t("categoryVideo.icons")}
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            justifyContent: { xs: "flex-start", sm: "flex-start" },
            mt: { xs: 0.5, sm: 1 },
          }}
        >
          {aboutData?.facilities?.map((item) => (
            <Tooltip key={item?.id} title={item?.name}>
              <IconButton
                sx={{
                  backgroundColor: "#00C29B",
                  color: "#fff",
                  padding: "0px",
                  width: { xs: 40, sm: 45, md: 50 },
                  height: { xs: 40, sm: 45, md: 50 },
                  borderRadius: "50px",
                  "&:hover": {
                    backgroundColor: "#00C29B",
                    color: "#fff",
                  },
                }}
              >
                <img
                  src={item?.icon}
                  alt={item?.name}
                  style={{ width: "70%" }}
                />
              </IconButton>
            </Tooltip>
          ))}
        </Box>
      </Box>
    </>
  );
};

export default AboutPage;
