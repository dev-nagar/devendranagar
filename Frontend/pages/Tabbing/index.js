"use client";

import { useState, useEffect } from "react";
import Videos from "./Videos/index";
import Product from "./Products";
import Service from "./Services";
import Images from "./Images";
import MapPage from "./Maps";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchReelsRequest } from "@/store/reelVideo/action";
import { Box, Skeleton } from "@mui/material";

const TabbingButtons = ({
  activeTab,
  onTabChange,
  activeCategory,
  onCategoryChange,
  selectedSubCategories,
  onApplyFilter,
  locationFilter,
  getSubCategoryStoreAll,
  headerFilter,
  cruiseHeaderFilter,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchparam = useSearchParams();
  const content_type = searchparam.get("email");
  const {
    reels,
    loading: reduxLoading,
    error,
  } = useSelector((state) => state.reels);
  const [localLoading, setLocalLoading] = useState(false);
  const [geoLocation, setGeoLocation] = useState({
    latitude: null,
    longitude: null,
  });
  const [selectedSubCategoriesNew, setSelectedSubCategoriesNew] = useState([]);
  const [center, setCenter] = useState(null);

  const centerLocation = () => {
    if (navigator?.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position?.coords?.latitude;
          const lng = position?.coords?.longitude;
          console.log("positionposition", position);

          setGeoLocation({ latitude: lat, longitude: lng });
          setCenter({ lat, lng });
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  };
  console.log("xxxxxxxxxxxxxxxxxxxxxx", headerFilter);

  useEffect(() => {
    if (
      (activeCategory?.id && activeTab) ||
      onApplyFilter ||
      locationFilter ||
      headerFilter ||
      cruiseHeaderFilter
    ) {
      const subcategoriesArray = Array.isArray(selectedSubCategories)
        ? selectedSubCategories.map(Number).filter((n) => !isNaN(n))
        : selectedSubCategories
          ? [Number(selectedSubCategories)].filter((n) => !isNaN(n))
          : [];

      const filteredData = getSubCategoryStoreAll.filter((item) =>
        subcategoriesArray.includes(item.id)
      );
      setSelectedSubCategoriesNew(filteredData);

      const categoryKeyMap = {
        travel: "hotel",
        relaxation: "astAndRelx",
        aesthetics: "astAndRelx",
        art_and_culture: "artCulture",
        music: "music",
        experiences: "experienceBooking",
        food_drink: "foodanddrink",
        product_purchase: "productpurchase",
      };

      // Pick the right key based on slug
      const dynamicKey = categoryKeyMap[activeCategory?.slug] || null;
      const payload = {
        category: Number(activeCategory?.id),
        subcategories: subcategoriesArray,
        content_type: activeTab === "service" ? "products" : activeTab,
        max_distance: onApplyFilter?.distance,
        max_price: onApplyFilter?.price,
        latitude: locationFilter?.latitude || geoLocation?.latitude,
        longitude: locationFilter?.longitude || geoLocation?.longitude,
        search_name: locationFilter?.search_name,
        date: locationFilter?.date,
        cruise: cruiseHeaderFilter,
        // headerFilter
        ...(dynamicKey ? { [dynamicKey]: headerFilter } : {}),
        // hotel: headerFilter,
        // astAndRelx:headerFilter,
        // artCulture:headerFilter,
        // music:headerFilter,
        // experienceBooking:headerFilter,
        // foodanddrink:headerFilter,
        // productpurchase:headerFilter
       
      };
      if(activeTab === "products"){
        payload.onsite="True"
      }

      dispatch(fetchReelsRequest(payload));
    }
    if (activeTab == "maps") {
      if (headerFilter?.latitude && headerFilter?.longitude) {
        const lat = headerFilter.latitude;
        const lng = headerFilter.longitude;
        setCenter({ lat, lng });
      } else {
        centerLocation();
      }
    } else {
      setGeoLocation({ latitude: null, longitude: null });
    }
  }, [
    activeCategory?.id,
    activeTab,
    selectedSubCategories,
    onApplyFilter,
    locationFilter,
    headerFilter,
    cruiseHeaderFilter,
  ]);

  const isLoading = reduxLoading || localLoading;

  const renderSkeletonByTab = () => {
    switch (activeTab) {
      case "reel":
        return (
          <Box sx={{ paddingTop: "10px" }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Box
                  key={item}
                  sx={{
                    width: { xs: "100%", sm: "48%", md: "31%", lg: "23%" },
                    minWidth: "280px",
                  }}
                >
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={400}
                    sx={{ borderRadius: 2, marginBottom: 1 }}
                    animation="pulse"
                  />
                </Box>
              ))}
            </Box>
          </Box>
        );

      case "image":
        return (
          <Box sx={{}}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3.5 }}>
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Box
                  key={item}
                  sx={{
                    width: { xs: "100%", sm: "48%", md: "31%", lg: "23%" },
                    minWidth: "250px",
                  }}
                >
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={200}
                    sx={{ borderRadius: 2, marginBottom: 0 }}
                    animation="pulse"
                  />
                  <Skeleton
                    variant="text"
                    width="80%"
                    height={24}
                    sx={{ marginBottom: 0 }}
                    animation="pulse"
                  />
                  <Skeleton
                    variant="text"
                    width="60%"
                    height={20}
                    sx={{ marginBottom: 0 }}
                    animation="pulse"
                  />
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Skeleton
                      variant="text"
                      width="40%"
                      height={20}
                      animation="pulse"
                    />
                    <Skeleton
                      variant="rectangular"
                      width={80}
                      height={32}
                      sx={{ borderRadius: 1 }}
                      animation="pulse"
                    />
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        );

      case "maps":
        return (
          <Box sx={{ paddingTop: "10px" }}>
            <Skeleton
              variant="rectangular"
              width="100%"
              height="70vh"
              sx={{ borderRadius: 2, marginBottom: 0 }}
              animation="pulse"
            />
          </Box>
        );

      case "products":
      case "service":
        return null; // No Skeleton UI for products and service using this page

      default:
        return (
          <Box sx={{ padding: 2 }}>
            <Skeleton
              variant="rectangular"
              width="100%"
              height={200}
              sx={{ marginBottom: 2 }}
              animation="pulse"
            />
            <Skeleton
              variant="text"
              width="60%"
              height={40}
              sx={{ marginBottom: 1 }}
              animation="pulse"
            />
            <Skeleton
              variant="text"
              width="80%"
              height={30}
              sx={{ marginBottom: 1 }}
              animation="pulse"
            />
            <Skeleton
              variant="text"
              width="40%"
              height={30}
              sx={{ marginBottom: 2 }}
              animation="pulse"
            />
            <Box sx={{ display: "flex", gap: 2, marginBottom: 2 }}>
              <Skeleton
                variant="rectangular"
                width={120}
                height={80}
                animation="pulse"
              />
              <Skeleton
                variant="rectangular"
                width={120}
                height={80}
                animation="pulse"
              />
              <Skeleton
                variant="rectangular"
                width={120}
                height={80}
                animation="pulse"
              />
            </Box>
            <Skeleton
              variant="text"
              width="90%"
              height={25}
              animation="pulse"
            />
            <Skeleton
              variant="text"
              width="70%"
              height={25}
              animation="pulse"
            />
          </Box>
        );
    }
  };

  return (
    <div className="TabButtons-slide-tab w-full py-6 pb-8">
      {isLoading && renderSkeletonByTab() ? (
        renderSkeletonByTab()
      ) : (
        <div className="tab-content">
          {activeTab === "reel" && (
            <Videos
              activeCategory={activeCategory}
              selectedSubCategoriesNew={selectedSubCategoriesNew}
              reelsData={reels}
            />
          )}
          {activeTab === "image" && (
            <Images
              imageData={reels}
              activeCategory={activeCategory}
              selectedSubCategoriesNew={selectedSubCategoriesNew}
            />
          )}
          {activeTab === "products" && (
            <Product ProductData={reels} activeCategory={activeCategory} />
          )}
          {activeTab === "service" && (
            <Service ProductData={reels} activeCategory={activeCategory} />
          )}
          {activeTab === "maps" && (
            <MapPage mapData={reels?.data} center={center} />
          )}
        </div>
      )}
    </div>
  );
};

export default TabbingButtons;
