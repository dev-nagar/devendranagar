import React, { useRef, useState } from "react";
import Head from "next/head";
import { IoAddCircleOutline, FaBeer } from "react-icons/io5";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
// import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Checkbox } from "@mui/material";

const ProposModal = () => {
  const mapContainerStyle = {
    width: "100%",
    height: "311px",
  };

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

  return (
    <>
      <Head></Head>
      <div className="places-service-container">
        <div className="proposmodal-section">
          <div className="borderd">
            <h6>10-15 min</h6>
            <span>Pickup time</span>
          </div>
          {/* <h4>Promotions</h4> */}
          {/* <p>where to find us</p>
          <p>35km Saint Nicolous</p> */}
          <LoadScript googleMapsApiKey="AIzaSyD40Un5clTY-9W0IGEiuKoySeSdaH6eSbU">
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={center}
              zoom={13}
            >
              {/* {locations.map((location) => (
                <Marker
                  key={location.id}
                  position={location.position}
                  title={location.name}
                />
              ))} */}
            </GoogleMap>
          </LoadScript>
          <div className="modalseccont">
            <div className="fontsizep d-flex">
              <img
                src="/assets/icons/image_location.png"
                alt="image_location"
                style={{
                  width: "30px",
                  height: "30px",
                  marginTop: "6px",
                  marginRight: "10px",
                }}
              />{" "}
              <p> 27 Rue Du Château D'Eau, Paris, EMEA 75010 </p>
              <img
                src="/assets/icons/image_copy.png"
                style={{ width: "30px", height: "30px" }}
              />
            </div>
            <div style={{ borderBottom: "1px solid #00000047" }}>
              <h5 className="weightfont">open</h5>
              <span>Open until 6:00 pm</span>
            </div>
            <div>
              <h6 className="weightfont">Sunday - Thursday </h6>
              <span>
                11:45 AM - 2:45 PM • MENU L'ATELIER BURGER 6:30 PM - 10:45
                PM • MENU L'ATELIER BURGER
              </span>
            </div>
            <h6 className="weightfont">Friday - Saturday</h6>
            <span>11:45 AM - 2:45 PM • MENU L'ATELIER BURGER</span>
          </div>
          {/* <div className="places">
            {places.map((place) => (
              <div key={place.id} className="place-card row">
                <div className="place-image col-md-6 d-flex">{place.name}</div>
                <div className="place-details col-md-6 d-flex">
                  
                  <p>{place.time}</p>
                </div>
              </div>
            ))}
          </div> */}
        </div>
        <style>{`
        .modalseccont{
            margin-bottom: 20px;
            padding: 10px 10px 10px 10px;
            border: 1px solid #00000024;
        }
        .borderd{
            padding: 10px 13px 10px 0px;
            text-align: end;
            margin: 8px 0px 7px 0px;
        height: 60px;
        border-radius: 10px;
        opacity: 0px;
        border: 1px solid #00000017;
        }
        .proposmodal-section{
            width: 400px;
        }
        .fontsizep{
            border-bottom: 1px solid #00000047;
        font-family: Montserrat;
        font-size: 25px;
        font-weight: 400;
        line-height: 30.48px;
        text-underline-position: from-font;
        text-decoration-skip-ink: none;

        }
        .weightfont{
        font-family: Montserrat;
        font-size: 18px;
        font-weight: 500;
        line-height: 34.94px;
        text-underline-position: from-font;
        text-decoration-skip-ink: none;

        }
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
        margin-bottom: 30px;
        background-color: red;
      }
        `}</style>
      </div>
    </>
  );
};

export default ProposModal;
