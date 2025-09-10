import Layout from "@/components/layout/Layout";
import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState, useRef, useEffect } from "react";
import Script from "next/script";
import { GoogleMap, LoadScript } from "@react-google-maps/api";

const RestaurantCard = () => {
  const mapContainerStyle = {
    width: "100%",
    height: "100%",
  };

  const center = {
    lat: 30.2672, // Example: Austin, TX coordinates
    lng: -97.7431,
  };

  const locations = [
    { id: 1, name: "Le Relais Plaza", position: { lat: 30.268, lng: -97.744 } },
    { id: 2, name: "Cafe Mocha", position: { lat: 30.2675, lng: -97.7435 } },
    { id: 3, name: "Bellefuille", position: { lat: 30.2665, lng: -97.7425 } },
  ];

  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || !window.google || !window.google.maps?.marker)
      return;

    const map = mapRef.current;

    locations.forEach((location) => {
      const marker = new window.google.maps.marker.AdvancedMarkerElement({
        position: location.position,
        map: map,
        title: location.name,
      });
    });
  }, [locations]);
  return (
    <>
      <Layout>
        <div className="flex justify-center items-center h-screen mt-40">
          <Box
            sx={{
              width: "90%",
              position: "relative",
              boxShadow: "none",
              borderRadius: "12px",
              overflow: "hidden",
              marginTop: "70px",
              paddingLeft: "20px"
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "70vh",
              }}
            >
              <Script
                src={`https://maps.googleapis.com/maps/api/js?key=AIzaSyDB3ujPknZhjMVS9l8-Opqa-yIoQPssFCA&libraries=places`}
                strategy="beforeInteractive" 
              />
                <GoogleMap
                  ref={mapRef}
                  mapContainerStyle={mapContainerStyle}
                  center={center}
                  zoom={13}
                  onLoad={(map) => {
                    mapRef.current = map;
                  }}
                >
                 
                </GoogleMap>
              
            </Box>


            <Box
              sx={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                display: "flex",
                alignItems: "center",
                backgroundColor: "#fff",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                borderRadius: "12px",
                overflow: "hidden",
                width: "550px",
                zIndex: 10,
                height: "200px",
              }}
            >
              {/* Restaurant Image */}
              <Box
                sx={{
                  width: "200px",
                  height: "200px",
                  flexShrink: 0,
                  padding: "10px",
                  marginRight: "10px"
                }}
              >
                <Image
                  src="/images/restaurent1.png" // Replace with actual image
                  alt="Restaurant"
                  width={200}
                  height={180}
                  objectFit="cover"
                />
              </Box>

              {/* Info Section */}
              <Box sx={{
                padding: "12px", flex: 1, height: "200px",
              }}>
                <Typography fontWeight="600" fontSize="25px">
                  Le Relais Plaza{" "}
                  <span style={{ color: "#00C29B", fontSize: "40px" }}>●</span>
                </Typography>

                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ fontSize: "20px", margin: "4px 0" }}
                >
                  13 Rue Alfort 75012, ABS Road
                </Typography>

                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ fontSize: "20px" }}
                >
                  Restaurant
                </Typography>

                <Button
                  variant="contained"
                  sx={{
                    mt: 1,
                    backgroundColor: "#00C29B",
                    color: "#fff",
                    textTransform: "none",
                    "&:hover": { backgroundColor: "#3A946A" },
                    fontSize: "20px",
                    borderRadius: "20px",
                    paddingLeft: "20px",
                    paddingRight: "20px"
                  }}
                  size="small"
                // onClick={handleClick}
                >
                  View details
                </Button>
              </Box>
            </Box>
          </Box>
        </div>
      </Layout >
    </>
  );
};

export default RestaurantCard;