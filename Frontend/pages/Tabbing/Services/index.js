import React, { useState, useEffect } from "react";
// import Head from "next/head";
// import { FaMinus, FaPlus } from "react-icons/fa6";
// import { GoDotFill } from "react-icons/go";
// import { useRouter } from "next/router";
import { Box, Button, CircularProgress } from "@mui/material";
// import {
//   LocationOn,
//   CalendarMonth,
//   AccessTime,
//   Check,
// } from "@mui/icons-material";
// import { BedDouble, Calendar, Shrink } from "lucide-react";
// import { useDispatch } from "react-redux";
// import { addCart } from "@/store/addCart/action";
// import { toast } from "react-toastify";
import TravelHotel from "@/pages/commanView/travelCategry/travelHotel";
import TravelCruises from "@/pages/commanView/travelCategry/travelCruises";
import AestheticsHairsalon from "@/pages/commanView/aestheticsCategry/aestheticsHairsalons";
import ArtCultureMusic from "@/pages/commanView/ArtCultureMusicCategry/ArtCultureMusic";
import ExperiencesCategory from "@/pages/commanView/experiencesCategry/experiences";
import ProductPurchaseCategory from "@/pages/commanView/productPurchaseCategry/productPurchase";
import FoodDrinkCategory from "@/pages/commanView/foodAndDrinkCategry";
import Music from "@/pages/commanView/MusicCategory/Music";

const Service = ({ ProductData, activeCategory }) => {
  const [activeFilter, setActiveFilter] = useState("Onsite");

  // const [quantities, setQuantities] = useState({
  //   Onsite: {},
  //   "Click and Collect": {},
  //   Delivery: {},
  // });
  // const [isLoading, setIsLoading] = useState({});
  // const router = useRouter();
  // const dispatch = useDispatch();

  const handleFilter = (label) => {
    setActiveFilter(label);
  };

  const getButtonStyle = (label) => ({
    flex: 1,
    // py: 2,
    background: activeFilter === label ? "#00C29B" : "#D9D9D942",
    color: activeFilter === label ? "white" : "black",
    fontSize: "18px",
    boxShadow: "none", // Remove default shadow
    "&:hover": {
      backgroundColor: activeFilter === label ? "#00C29B" : "#D9D9D942",
      boxShadow: "none", // Remove shadow on hover as well
    },
    textTransform: "none",
    maxWidth: "250px",
    marginRight: " 10px",
  });
  const activeProducts =
    ProductData?.data?.productStatus?.find(
      (status) => status.label === activeFilter
    )?.products || [];

  return (
    <>
      <div className="product-main-container">
        {activeCategory?.slug == "food_drink" && (
          <Box
            className="tab-button-product"
            sx={{
              display: "flex",
              gap: 1,
              mb: {xs:1,sm:2,md:3},
              "& button": {
                borderRadius: "8px !important",
              },
            }}
          >
            <Button
              variant="contained"
              sx={getButtonStyle("Onsite")}
              onClick={() => handleFilter("Onsite")}
            >
              Onsite
            </Button>

            <Button
              variant="contained"
              sx={getButtonStyle("Click and Collect")}
              onClick={() => handleFilter("Click and Collect")}
            >
              Click and Collect
            </Button>
            <Button
              className="button-delivery"
              variant="contained"
              sx={getButtonStyle("Delivery")}
              onClick={() => handleFilter("Delivery")}
            >
              Delivery
            </Button>
          </Box>
        )}
        {activeProducts.map((productGroup) => (
          <>
            {activeCategory?.slug === "travel" && (
              <>
                {productGroup?.subcategory_slug !==
                  "cruises_pleasure_boats" && (
                  <TravelHotel
                    activeCategory={activeCategory}
                    productGroup={productGroup}
                  />
                )}
                {productGroup?.subcategory_slug ===
                  "cruises_pleasure_boats" && (
                  <TravelCruises
                    activeCategory={activeCategory}
                    productGroup={productGroup}
                  />
                )}
              </>
            )}

            {(activeCategory?.slug === "aesthetics" ||
              activeCategory?.slug === "relaxation") && (
              <>
                <AestheticsHairsalon
                  activeCategory={activeCategory}
                  productGroup={productGroup}
                />
              </>
            )}
            {activeCategory?.slug === "art_and_culture" && (
              <>
                <ArtCultureMusic
                  activeCategory={activeCategory}
                  productGroup={productGroup}
                />
              </>
            )}
            {activeCategory?.slug === "music" && (
              <>
                <Music
                  activeCategory={activeCategory}
                  productGroup={productGroup}
                />
              </>
            )}
            {activeCategory?.slug === "experiences" && (
              <>
                <ExperiencesCategory
                  activeCategory={activeCategory}
                  productGroup={productGroup}
                />
              </>
            )}
            {activeCategory?.slug === "product_purchase" && (
              <>
                <ProductPurchaseCategory
                  activeCategory={activeCategory}
                  productGroup={productGroup}
                />
              </>
            )}
            {activeCategory?.slug === "food_drink" && (
              <>
                <FoodDrinkCategory
                  activeCategory={activeCategory}
                  productGroup={productGroup}
                />
              </>
            )}
          </>
        ))}
      </div>
    </>
  );
};
export default Service;
