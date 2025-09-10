import React from "react";
// import MapComponent from "./Map";
import Layout from "@/components/layout/Layout";
import { Box, Typography, Button, IconButton } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState, useRef, useEffect } from "react";
import Script from "next/script";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { toast } from "react-toastify";

const MapPage = ({ mapData, center }) => {
  const router = useRouter();
  // const [center, setCenter] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerInstance = useRef(null);
  const userMarkerRef = useRef(null);
  const [userMarker, setUserMarker] = useState(null);
  const scrollerRef = useRef(null);
  const mapContainerStyle = {
    width: "100%",
    height: "100%",
  };
 
  useEffect(() => {
    if (mapRef.current && window.google && center) {
      if (!mapInstance.current) {
        mapInstance.current = new window.google.maps.Map(mapRef.current, {
          center,
          zoom: 13,
        });
      }
      if (markerInstance.current) {
        markerInstance.current.setPosition(center);
      } else {
        markerInstance.current = new window.google.maps.Marker({
          position: center,
          map: mapInstance.current,
        });
      }
    }
  }, [center]);
  const handleDetailsClick = (
    categorySlug,
    productId,
    subcategorySlug,
    companyId
  ) => {
    const routeMap = {
      travel: '/Tabbing/travelHotelDetails',
      hairsalons: '/Tabbing/aestheticsDetails',
      hotels: '/Tabbing/travelHotelDetails',
      cruises_pleasure_boats: '/Tabbing/travelCruiseDetails',
    };
    const routePath = routeMap[subcategorySlug];
    if (!routePath) {
      console.warn("No route found for subcategory:", subcategorySlug);
      return;
    }
    let fullRoute = `${routePath}?productId=${encodeURIComponent(productId)}&categorySlugs=${encodeURIComponent(categorySlug)}&subCategoryslugs=${encodeURIComponent(subcategorySlug)}`;
    if (companyId) {
      fullRoute += `&companyID=${encodeURIComponent(companyId)}`;
    }
    console.log("Navigating to:", fullRoute);
    router.push(fullRoute);
  };

  const handleScrollLeft = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    }
  };
  const handleScrollRight = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  };
  return (
    <div style={{ position: "relative" }}>
      <div className="map-container">
        <div className="flex justify-center items-center h-screen">
          <Box
            sx={{
              width: "100%",
              position: "relative",
              boxShadow: "none",
              borderRadius: "12px",
              overflow: "hidden",
              // marginTop: "70px",
              // paddingLeft: "20px"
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
              <div
                ref={mapRef}
                style={{ width: "100%", height: "100%" }}
              />
              {/* <GoogleMap
                ref={mapRef}
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={13}
                onLoad={(map) => {
                  mapRef.current = map;
                  setMapLoaded(true);
                }}
              >
                {center && <Marker position={center} />}
              </GoogleMap> */}
            </Box>
            <Box
              sx={{
                position: "absolute",
                bottom: "0px",
                left: "6px",
                backgroundColor: "transparent",
                zIndex: 10,
                width: "calc(100% - 60px)",
                overflow: "hidden",
              }}
            >
              <Box position="relative">
                <IconButton
                  onClick={handleScrollLeft}
                  sx={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 1,
                    // backgroundColor: 'rgba(255,255,255,0.8)',
                    backgroundColor: "#cccccc",
                    color: "white",
                    '&:hover': {
                      backgroundColor: "#cccccc",
                      color: "white",
                    }
                  }}
                >
                  <ChevronLeft />
                </IconButton>
                <Box
                  ref={scrollerRef}
                  sx={{
                    display: "flex",
                    gap: "6px",
                    overflowX: "auto",
                    scrollBehavior: "smooth",
                    "&::-webkit-scrollbar": { height: "6px" },
                    "&::-webkit-scrollbar-thumb": {
                      backgroundColor: "rgba(0,0,0,0.2)",
                      borderRadius: "3px",
                    },
                  }}
                >
                  {mapData?.productStatus?.map((statusGroup, groupIndex) => (
                    <React.Fragment key={`group-${groupIndex}`}>
                      {statusGroup?.products?.map((product, productIndex) => (
                        <React.Fragment key={`product-${productIndex}`}>
                          {product?.items?.map((item, itemIndex) => (
                            <Box
                              key={`item-${itemIndex}`}
                              sx={{
                                display: "flex",
                                backgroundColor: "#fff",
                                borderRadius: "12px",
                                overflow: "hidden",
                                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                                flexShrink: 0,
                              }}
                            >
                              <Box sx={{
                                width: { xs: "150px", sm: "200px" },
                                height: "150px",
                                position: "relative",
                                backgroundColor: "#f5f5f5",
                              }}>
                                <Image
                                  src={item?.company?.profilePhoto}
                                  alt=""
                                  fill
                                  style={{ objectFit: "cover" }}
                                  onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                  }}
                                  unoptimized={true}
                                  priority
                                />
                              </Box>
                              <Box sx={{
                                padding: "10px",
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",

                              }}>
                                <Box>
                                  <Typography fontWeight="600" fontSize="20px" >
                                    {item?.company?.companyName || "Untitled"}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    color="textSecondary"
                                    sx={{
                                      fontSize: "16px",
                                      margin: "6px 0",
                                      display: "-webkit-box",
                                      WebkitLineClamp: 2,
                                      WebkitBoxOrient: "vertical",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      width: { xs: "150px", sm: "220px" },
                                    }}
                                  >
                                    {item?.company?.manual_address?.address1 || "No address"}
                                  </Typography>

                                </Box>
                                <Button
                                  variant="contained"
                                  sx={{
                                    backgroundColor: "#00C29B",
                                    color: "#fff",
                                    textTransform: "none",
                                    "&:hover": { backgroundColor: "#3A946A" },
                                    fontSize: "14px",
                                    borderRadius: "20px",
                                    alignSelf: "flex-start",
                                  }}
                                  onClick={() => handleDetailsClick(
                                    mapData?.filtertype,
                                    item?.item_id,
                                    product?.subcategory_slug,
                                    item?.company?.companyID
                                  )}
                                >
                                  View details
                                </Button>
                              </Box>
                            </Box>
                          ))}
                        </React.Fragment>
                      ))}
                    </React.Fragment>
                  ))}
                </Box>
                <IconButton
                  onClick={handleScrollRight}
                  sx={{
                    position: 'absolute',
                    right: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 1,
                    // backgroundColor: 'rgba(255,255,255,0.8)',
                    backgroundColor: "#cccccc",
                    color: "white",
                    '&:hover': {
                      backgroundColor: "#cccccc",
                      color: "white",
                    }
                  }}>
                  <ChevronRight />
                </IconButton>
              </Box>
            </Box>
          </Box>
        </div>
      </div>

    </div>
  );
};

export default MapPage;
