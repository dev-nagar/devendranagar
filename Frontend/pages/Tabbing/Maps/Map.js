import React, { useRef, useEffect, useState } from "react";
import { GoogleMap } from "@react-google-maps/api";
import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";
import Script from "next/script";

const MapComponent = () => {
  const mapContainerStyle = {
    width: "100%",
    height: "300px",
  };

  const center = {
    lat: 30.2672, // Austin, TX coordinates
    lng: -97.7431,
  };

  const locations = [
    { id: 1, name: "Le Relais Plaza", position: { lat: 30.268, lng: -97.744 } },
    { id: 2, name: "Cafe Mocha", position: { lat: 30.2675, lng: -97.7435 } },
    { id: 3, name: "Bellefuille", position: { lat: 30.2665, lng: -97.7425 } },
  ];

  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapRef.current || !window.google || !window.google.maps) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    // Add new markers
    locations.forEach((location) => {
      const marker = new window.google.maps.Marker({
        position: location.position,
        map: mapRef.current,
        title: location.name,
      });

      marker.addListener("click", () => {
        setSelectedLocation(location);
      });

      markersRef.current.push(marker);
    });
  }, [locations]);

  return (
    <div style={{ position: "relative", width: "100%", height: "300px"}}>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=AIzaSyDB3ujPknZhjMVS9l8-Opqa-yIoQPssFCA&libraries=places`}
        strategy="beforeInteractive"
      />
      
      <Box className="NAGAR"
        sx={{
          position: "relative",
          width: "100%",
          // height: "70vh",
        }}
      >
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={13}
          onLoad={(map) => {
            mapRef.current = map;
          }}
        >
        </GoogleMap>
      </Box>
    </div>
  );
};

export default MapComponent;