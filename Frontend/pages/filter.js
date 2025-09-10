
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { RxCross2 } from "react-icons/rx";
import { GrSubtract } from "react-icons/gr";
import { useDispatch } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box,
  Button,
} from "@mui/material";
const Filter = ({ setIsfilterDialogOpen }) => {
  const buttonData = [
    { logo: "/images/Halal.png", text: "Halal" },
    { logo: "/images/organic.png", text: "Organic" },
    { logo: "/images/kosher.png", text: "Kosher" },
    { logo: "/images/gluten.png", text: "Gluten free" },
    { logo: "/images/lactoseFree.png", text: "Lactose free" },
    { logo: "/images/veg.png", text: "Vegetarian" },
    { logo: "/images/vegan.png", text: "Vegan" },
    { logo: "/images/plantBased.png", text: "Plant based" },
    { logo: "/images/noSuger.png", text: "No added sugar" },
    { logo: "/images/ketogenic.png", text: "Ketogenic" },
    { logo: "/images/artisanal.png", text: "Artisanal" },
    { logo: "/images/rooftop.png", text: "Rooftop" },
    { logo: "/images/freeParking.png", text: "Free parking" },
    { logo: "/images/freeWifi.png", text: "Free wi-fi" },
    { logo: "/images/wheelchair.png", text: "Wheel chair" },
    { logo: "/images/petfriendly.png", text: "Pet friendly" },
    { logo: "/images/refferal.png", text: "Referral Program" },
  ];

  const [distance, setDistance] = useState(50);
  const [price, setPrice] = useState(450);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [onSite, setOnSite] = useState(false);
  const [clickAndCollect, setClickAndCollect] = useState(false);
  const [freeCancellation, setFreeCancellation] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const distanceSliderRef = useRef(null);
  const priceSliderRef = useRef(null);

  useEffect(() => {
    if (distanceSliderRef.current) {
      distanceSliderRef.current.style.setProperty("--value", distance);
    }
    if (priceSliderRef.current) {
      priceSliderRef.current.style.setProperty("--value", price);
    }
  }, []);

  const handleDistanceChange = (e) => {
    const newValue = e.target.value;
    setDistance(newValue);
    e.target.style.setProperty("--value", newValue);
  };

  const handlePriceChange = (e) => {
    const newValue = e.target.value;
    setPrice(newValue);
    const percentageValue = (newValue / 900) * 100;
    e.target.style.setProperty("--value", percentageValue);
  };

  const toggleFeature = (feature) => {
    setSelectedFeatures((prevFeatures) =>
      prevFeatures.includes(feature)
        ? prevFeatures.filter((f) => f !== feature)
        : [...prevFeatures, feature]
    );
  };

  const handleApplyFilters = async () => {
    const filters = {
      distance,
      price,
      features: selectedFeatures,
      onSite,
      clickAndCollect,
      freeCancellation,
    };
  };

  const handleBack = () => {

  };

  return (
    <>

      <Head>
        <link rel="stylesheet" href="/assets/css/filter.css" />
      </Head>
      <Dialog onClose={setIsfilterDialogOpen(false)} fullWidth maxWidth="lg">
        <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Typography variant="h6" fontWeight="bold">
              Filter
            </Typography>
            <RxCross2
              className="cross-logo"
              onClick={handleBack}
              style={{ cursor: "pointer" }}
            />

          </Box>
        </DialogTitle>

        <DialogContent >
          <div className="main-container">
            {/* Sliders */}
            <div className="manage-container">
              <div className="filter-section">
                <h5>Distance (km)</h5>
                <div className="filter-distance">
                  <div className="slider-container">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={distance}
                      className="distance-slider"
                      onChange={handleDistanceChange}
                    />
                  </div>
                  <div className="values">
                    <span className="range-label">0</span>
                    <span className="range-label">{distance}</span>
                  </div>
                </div>
              </div>

              <div className="filter-section">
                <h5>Price</h5>
                <div className="filter-price">
                  <div className="slider-container">
                    <input
                      type="range"
                      min="0"
                      max="900"
                      value={price}
                      className="price-slider"
                      onChange={handlePriceChange}
                    />
                  </div>
                  <div className="values">
                    <input
                      type="text"
                      value={`$ ${0}`}
                      className="price-value"
                      readOnly
                    />
                    <GrSubtract className="sub-icon" />
                    <input
                      type="text"
                      value={`$ ${price}`}
                      className="price-value"
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="homeDelivery-container">
              <h5 className="homeDelivery-text">Features</h5>
              <div className="filter-btns">
                {buttonData.map((button, index) => (
                  <button
                    key={index}
                    className={`custom-button ${selectedFeatures.includes(button.text) ? "active" : ""
                      }`}
                    onClick={() => toggleFeature(button.text)}
                  >
                    <img src={button.logo} className="button-logo" alt={button.text} />
                    <span>{button.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Checkbox */}
            <div className="checkbox-container">
              <div className="checkbox-flex">
                <label>
                  <input
                    type="checkbox"
                    checked={freeCancellation}
                    onChange={(e) => setFreeCancellation(e.target.checked)}
                  />
                  Free Cancellation
                </label>
              </div>
            </div>
          </div>
        </DialogContent>

        <DialogActions sx={{ borderTop: "1px solid #dbdbdb", p: 2 }}>
          <Button
            variant="contained"
            fullWidth
            sx={{
              borderRadius: "4px",
              textTransform: "none",
              fontWeight: "bold",
              py: 1,
            }}
            onClick={handleApplyFilters}
          >
            Apply
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Filter;
