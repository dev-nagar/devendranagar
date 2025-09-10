import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import { useRouter,useSearchParams } from "next/navigation";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Box,
  Typography,
  IconButton,
  Grid,
  Button,
  TextField
} from "@mui/material";
import Layout from "@/components/layout/Layout";
import Head from "next/head";
import {
  FaSearch,
  FaVideo,
  FaImage,
  FaBox,
  FaConciergeBell,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { searchProductRequest } from "@/store/searchProducts/action";
import { RxCross2 } from "react-icons/rx";
import { GrSubtract } from "react-icons/gr";
import { fetchfeatures } from "@/store/filterFeatures/action";
import CloseIcon from "@mui/icons-material/Close"; 

export let storedResponse = [];

const Header = ({
  handleOpen,
  handleRemove,
  openClass,
  addClass,
  sideBarOpen,

}) => {
  const dispatch = useDispatch();
  const [scroll, setScroll] = useState(0);
  const [isSearchToggled, setSearchToggled] = useState(false);
  const [isLanguageToggled, setLanguageToggled] = useState(false);
  const [isLanguageToggled1, setLanguageToggled1] = useState(false);
  const [isLanguageToggled2, setLanguageToggled2] = useState(false);
  const [isLanguageToggled3, setLanguageToggled3] = useState(false);
  const [isLanguageToggled4, setLanguageToggled4] = useState(false);
  const [openDialogBox, setOpenDialogBox] = useState(false);
  const [contentType, setContentType] = useState("");
  const [isClickedApply, setIsClickedApply] = useState(false);
  const [inputsearch, setInputSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [openDialog, setIsDialogOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef(null);
  const toggleSearchTrueFalse = () => setSearchToggled(!isSearchToggled);
  const toggleLanguageTrueFalse = () => setLanguageToggled(!isLanguageToggled);
  const toggleLanguageTrueFalse1 = () =>
    setLanguageToggled1(!isLanguageToggled1);
  const toggleLanguageTrueFalse2 = () =>
    setLanguageToggled2(!isLanguageToggled2);
  const toggleLanguageTrueFalse3 = () =>
    setLanguageToggled3(!isLanguageToggled3);
  const toggleLanguageTrueFalse4 = () => {
    setLanguageToggled4((prev) => !prev);
  };

  const { features, loading, error } = useSelector((state) => state.features);

  useEffect(() => {
  
    dispatch(fetchfeatures());
  }, [dispatch]);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLanguageToggled4(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.addEventListener("scroll", () => {
      const scrollCheck = window.scrollY > 100;
      if (scrollCheck !== scroll) {
        setScroll(scrollCheck);
      }
    });
  });
  const handleFilterClickss = () => {
    setIsDialogOpen(true);
  };

  const handleClosefilterDialog = (e) => {
    e.stopPropagation(); // Stop event bubbling
    setIsDialogOpen(false);
  };
  const buttonData = [
    { logo: "/images/Halal.png", text: "Halal", id: 1 },
    { logo: "/images/organic.png", text: "Organic", id: 2 },
    { logo: "/images/kosher.png", text: "Kosher", id: 3 },
    { logo: "/images/gluten.png", text: "Gluten free", id: 4 },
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
  const [reelResponse, setReelResponse] = useState([]);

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

  const handleApplyFilters = () => {
      const payload = {
      distance: distance, // Replace with actual selected distance
      price: price, // Replace with actual selected price
      features: selectedFeatures.join(","), // Join the array into a comma-separated string
    };
    router.push({
      pathname: "/reels",
      query: payload,
    });
  };

  const handleSearchClick = () => {
    setOpenDialogBox(true);
  };

  const handleCloseDialogBox = () => {
    setOpenDialogBox(false);
  };

  const handleInputSearch = (evt) => {
    setInputSearch(evt.target.value);
  }

  const handleClick = () => {
    const payload = {
      input_search: inputsearch,
      content_type: contentType,
      category: 1,
      subcategories: [1, 2, 3],
      latitude: 43.7102,
      longitude: 7.2620,
      date: selectedDate,
    };
    dispatch(searchProductRequest(payload));
    setInputSearch("");
    setContentType("");
    setOpenDialogBox(false);
    setIsClickedApply(false);
  }
  return (
    <>
      <header
        className={`${scroll && !sideBarOpen
          ? "header sticky-bar stick"
          : "header sticky-bar"
          } ${addClass}`}
      >
        <div>
          <div className="main-header">
            <div
              className="header-left"
              style={{ display: "flex", padding: "17px" }}
            >
              <div
                className="header-logo"
                style={{ display: "flex", gap: "20px", padding: "12px" }}
              >
                <h3 className="stylenone" style={{ lineHeight: "37px" }}>
                  Wheres
                </h3>
                <div
                  className={`burger-icon burger-icon-white ${openClass}`}
                  onClick={() => {
                    handleOpen();
                    handleRemove();
                  }}
                >
                  <span className="burger-icon-top" />
                  <span className="burger-icon-mid" />
                  <span className="burger-icon-bottom" />
                </div>
              </div>

              <div className="d-inline-block box-search-top" onClick={handleSearchClick}>
                <form >
                  <input
                    className="input-search searchsarea"
                    type="text"
                    placeholder="Search..."
                    // onClick={handleSearchClick}
                  />
                  <button className="btn btn-search">
                    <img
                      src="/assets/icons/icons8-search-24.png"
                      alt="Search"
                      className="search-icon"
                    />
                  </button>
                </form>
              </div>

              <div className="paddleftright">
                <div
                  className="d-inline-block box-dropdown-cart"
                  onClick={handleFilterClickss}
                >
                  <span className="font-lg icon-list icon-account">
                    <span className="font-lg color-grey-900 arrow-down"></span>{" "}
                    <img
                      src="/assets/icons/image_filter.png"
                      alt="image_filter"
                      className="search-icon"
                    />
                  </span>
                  {/* Dialog */}
                  <Head>
                    <link rel="stylesheet" href="/assets/css/filter.css" />
                  </Head>
                  <Dialog open={openDialog} onClose={(e) => handleClosefilterDialog(e)} fullWidth maxWidth="lg" style={{ marginTop: '60px' }}>
                    <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
                      <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Typography variant="h6" fontWeight="bold">
                          Filter
                        </Typography>
                        <RxCross2
                          className="cross-logo"
                          onClick={(e) => handleClosefilterDialog(e)}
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
                            {features?.data?.map((feature, id) => (
                              <button
                                key={feature.id}
                                className={`custom-button ${selectedFeatures.includes(feature.name) ? "active" : ""
                                  }`}
                                onClick={() => toggleFeature(feature.id)}
                              >
                                <img src={feature.icon} className="button-logo" alt={feature.name} />
                                <span>{feature.name}</span>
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
                        // variant="contained"
                        fullWidth
                        className="apply-btn"
                        onClick={handleApplyFilters}
                      >
                        Apply
                      </Button>
                    </DialogActions>
                  </Dialog>
                </div>
                <div className="d-inline-block box-dropdown-cart">
                  <span className="font-lg icon-list icon-account">
                    <span className="font-lg color-grey-900 arrow-down"></span>{" "}
                    <img
                      src="/assets/icons/image_cart1.png"
                      alt="image_cart1"
                      className="search-icon"
                    />
                  </span>
                </div>
                <div className="d-inline-block box-dropdown-cart">
                  <span className="font-lg icon-list icon-account">
                    <span className="font-lg color-grey-900 arrow-down"></span>{" "}
                    <img
                      src="/assets/icons/Group_notification.png"
                      alt="Group_notification"
                      className="search-icon"
                    />
                  </span>
                </div>
                <div className="d-inline-block box-dropdown-cart">
                  <span className="font-lg icon-list icon-account">
                    <span className="font-lg color-grey-900 arrow-down"></span>
                    <img
                      src="/assets/icons/image_like_heart.png"
                      alt="Group_message"
                      className="search-icon"
                    />
                  </span>
                </div>
                <div
                  ref={dropdownRef}
                  className="d-inline-block box-dropdown-cart"
                  onClick={toggleLanguageTrueFalse4}
                >
                  <span className="font-lg icon-list icon-account">
                    <img
                      src="/assets/icons/image_profile.png"
                      alt="image_profile"
                      className="search-icon"
                    />
                  </span>
                  {isLanguageToggled4 && (
                    <div
                      className={
                        isLanguageToggled4
                          ? "dropdown-account dropdown-open"
                          : "dropdown-account"
                      }
                    >
                      <ul>
                        <li>
                          <Link className="font-md" href="/UserProfile">
                            <img
                              src="/assets/icons/image_sidebar_profile.png"
                              alt="iori"
                              className="settingprofileimg"
                            />
                            <span>Profile</span>
                          </Link>
                        </li>
                        <li>
                          <Link className="font-md" href="#">
                            <img
                              src="/assets/icons/cart_sidebar.png"
                              alt="iori"
                              className="settingprofileimg"
                            />
                            <span>Reservation</span>
                          </Link>
                        </li>
                        <li>
                          <Link className="font-md" href="#">
                            <img
                              src="/assets/icons/image_like_heart.png"
                              alt="iori"
                              className="settingprofileimg"
                            />
                            <span>Favourite</span>
                          </Link>
                        </li>
                        <li>
                          <Link className="font-md" href="/UserProfile">
                            <img
                              src="/assets/icons/setting.png"
                              alt="iori"
                              className="settingprofileimg"
                            />
                            <span>Settings</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <Head>
        <link rel="stylesheet" href="/assets/css/foods.css" />
      </Head>
      <Dialog open={openDialogBox} onClose={handleCloseDialogBox} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontWeight: "bold", display: "flex", justifyContent: "space-between", alignItems: "center", }}>
          Search
          <IconButton
            onClick={handleCloseDialogBox}
            // sx={{
            //   backgroundColor: "#ff0000",
            //   color: "white",
            //   borderRadius: "50%",
            //   width: "36px",
            //   height: "36px",
            //   transition: "all 0.3s ease", 
            //   "&:hover": {
            //     backgroundColor: "#ff0000", 
            //     transform: "scale(1.1)",
            //   },
            // }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ padding: 3 }}>
          {/* What Section */}
          <div style={{ marginBottom: "20px" }}>
            <label className="block mb-2 text-gray-600 font-medium">What</label>
            <TextField
              fullWidth
              placeholder="MilkShake, Kebab, hairdresser, Spa..."
              size="small"
              value={inputsearch}
              onChange={handleInputSearch}
              sx={{
                borderRadius: "10px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  "& fieldset": {
                    border: "0.81px solid #00C29B",
                  },
                  "&:hover fieldset": {
                    borderColor: "#00C29B",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#00C29B",
                  },
                },
              }}
            />

            <div className="flex space-x-2 mt-2 column-gap-3 ">
              <button
                className={`product-search-btn mr-20 ${contentType === 'video' ? 'active-tab' : ''}`}
                onClick={() => setContentType('video')}
              >
                <FaVideo className="mr-10" /> Video
              </button>
              <button
                className={`product-search-btn mr-20 ${contentType === 'image' ? 'active-tab' : ''}`}
                onClick={() => setContentType('image')}
              >
                <FaImage className="mr-10" /> Images
              </button>
              <button
                className={`product-search-btn mr-20 ${contentType === 'product' ? 'active-tab' : ''}`}
                onClick={() => setContentType('product')}
              >
                <FaBox className="mr-10" /> Product
              </button>
              <button
                className={`product-search-btn ${contentType === 'service' ? 'active-tab' : ''}`}
                onClick={() => setContentType('service')}
              >
                <FaConciergeBell className="mr-10" /> Service
              </button>
            </div>

          </div>

          {/* Where Section */}
          <div style={{ marginBottom: "20px" }}>
            <label className="block mb-2 text-gray-600 font-medium">Where</label>
            <TextField
              fullWidth
              placeholder="Around me"
              variant="outlined"
              size="small"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              InputProps={{
                startAdornment: (
                  <FaMapMarkerAlt style={{ marginRight: "10px", color: "#888" }} />
                )
              }}
              sx={{
                borderRadius: "10px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  "& fieldset": {
                    border: "0.81px solid #00C29B",
                  },
                  "&:hover fieldset": {
                    borderColor: "#00C29B",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#00C29B",
                  },
                },
              }}
            />
          </div>
          {/* When Section */}
          <div style={{ marginBottom: "30px" }}>
            <label className="block mb-2 text-gray-600 font-medium">When</label>
            <TextField
              fullWidth
              type="date"
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: (
                  <FaCalendarAlt style={{ marginRight: "10px", color: "#888" }} />
                )
              }}
              sx={{
                borderRadius: "10px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  "& fieldset": {
                    border: "0.81px solid #00C29B",
                  },
                  "&:hover fieldset": {
                    borderColor: "#00C29B",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#00C29B",
                  },
                },
              }}
            />
          </div>
          {/* Apply Button */}
          <div
            className="mt-20"
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <button className="product-search-apply"
              onClick={handleClick}
              // onMouseEnter={() => setIsClickedApply(true)}
              // onMouseLeave={() => setIsClickedApply(false)}
              // style={{ backgroundColor: isClickedApply ? "green" : "", color: isClickedApply ? "white" : "" }}
              style={{backgroundColor: "green",color:"#FFF"}}
            >Apply</button>
          </div>
        </DialogContent>
      </Dialog>
      <style jsx>{`
        .active-tab {
          background-color: green;
          color: white;
        }
      `}</style>

    </>
  );
};

export default Header;
