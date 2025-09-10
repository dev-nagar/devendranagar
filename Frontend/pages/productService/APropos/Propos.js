import React, { useRef, useState, useEffect } from "react";
import Head from "next/head";
import { IoAddCircleOutline, FaBeer } from "react-icons/io5";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
// import { Formik, Form, Field, ErrorMessage } from 'formik';
import {
  Checkbox,
  IconButton,
  Tooltip,
  Avatar,
  Typography,
} from "@mui/material";
import WifiIcon from "@mui/icons-material/Wifi";
import AccessibleIcon from "@mui/icons-material/Accessible";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import GroupsIcon from "@mui/icons-material/Groups";
import SpaIcon from "@mui/icons-material/Spa";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ProposModal from "../ProposModal";
import MapComponent from "@/pages/Tabbing/Maps/Map";

const APropos = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMapClick = () => {
    setIsModalOpen(true);
  };

  const mapContainerStyle = {
    width: "100%",
    height: "162px",
  };

  const icons = [
    { icon: <RestaurantIcon />, label: "Halal", color: "#00C29B" },
    { icon: <AccessibleIcon />, label: "Accessible", color: "#00C29B" },
    { icon: <WifiIcon />, label: "Wifi", color: "#00C29B" },
    { icon: <LocalParkingIcon />, label: "Parking", color: "#00C29B" },
    { icon: <SpaIcon />, label: "Vegan", color: "#00C29B" },
    { icon: <GroupsIcon />, label: "Groups", color: "#FFEB3B" },
    { icon: <SpaIcon />, label: "Plant-Based", color: "#03A9F4" },
    { icon: <FavoriteIcon />, label: "Care", color: "#00C29B" },
  ];

  const center = {
    lat: 30.2672, // Example: Austin, TX coordinates
    lng: -97.7431,
  };

  const places = [
    {
      id: 1,
      name: "lundi",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
      time: "10:00-20:00",
    },
    {
      id: 2,
      name: "mardi",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, fried chicken crunchy, salade, tomate, sauce signature.",
      price: "75 €",
      discount: "20% Off",
      time: "10:00 - 20:00",
    },
    {
      id: 3,
      name: "mercredi",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
      time: "10:00 - 20:00",
    },
    {
      id: 4,
      name: "jeudi",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
      time: "10:00 - 20:00",
    },
    {
      id: 4,
      name: "vendredi",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
      time: "10:00 - 20:00",
    },
  ];

  const locations = [
    {
      id: 1,
      name: "Saint Nicolous",
      position: { lat: 30.2672, lng: -97.7431 },
    },
    {
      id: 2,
      name: "Another Place",
      position: { lat: 30.2675, lng: -97.7434 },
    },
  ];

  return (
    <>
      <Head></Head>
      {!isModalOpen ? (
        <div className="places-service-container">
          <div className="promotions-section">
            {/* <h4>Promotions</h4> */}
            <p>where to find us</p>
            <p>35km Saint Nicolous</p>
            <MapComponent style={{ height: "200px" }} />
            {/* <LoadScript googleMapsApiKey="AIzaSyD40Un5clTY-9W0IGEiuKoySeSdaH6eSbU">
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={13}
                onClick={handleMapClick}
              >
                {locations.map((location) => (
                  <Marker
                    key={location.id}
                    position={location.position}
                    title={location.name}
                  />
                ))}
              </GoogleMap>
            </LoadScript> */}
            {/* {isModalOpen && <ProposModal />} */}

            <br />

            <p>Contact No : 01 47 93 84 88 </p>

            <div className="places">
              {places.map((place) => (
                <div key={place.id} className="place-card row">
                  <div className="place-image col-md-6 d-flex">
                    {place.name}
                  </div>
                  <div className="place-details col-md-6 d-flex">
                    {/* <h6>{place.name}</h6> */}
                    {/* <p style={{ lineHeight: "33.63px" }}>{place.date}</p> */}
                    <p>{place.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Typography variant="h6" style={{ marginRight: "20px" }}>
            Icons
          </Typography>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            {/* <Typography variant="h6" style={{ marginRight: "20px" }}>
              Icons
            </Typography> */}
            {icons.map((item, index) => (
              <Tooltip key={index} title={item.label}>
                <IconButton>
                  <Avatar
                    style={{
                      backgroundColor: item.color,
                      width: "50px",
                      height: "50px",
                    }}
                  >
                    {item.icon}
                  </Avatar>
                </IconButton>
              </Tooltip>
            ))}
          </div>

          <style>{`
       .places {
            margin: 24px 40px 20px 25px;
        }
        .place-card{
        border-bottom: 1px solid #00000038;
        }
        .place-details{
        font-size: 20px;
        font-weight: 600;
        line-height: 50px;
        text-underline-position: from-font;
        text-decoration-skip-ink: none;
        }
        
        .place-image{
        font-size: 20px;
        font-weight: 600;
        line-height: 50px;
        text-underline-position: from-font;
        text-decoration-skip-ink: none;
        color: #000000;
        }
     .promotions-section {
       margin-top: 20px;
        margin-bottom: -14px;
      }
      @media (max-width: 768px){
      .place-details {
      width: 50%;
       }
       .place-image {
        width: 50%;
        }
      }
        `}</style>
        </div>
      ) : (
        <ProposModal />
      )}
    </>
  );
};

export default APropos;
