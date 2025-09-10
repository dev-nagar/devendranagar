import Link from "next/link";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  InputBase,
  IconButton,
  Menu,
  MenuItem,
  Grid,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  TextField,
  useMediaQuery,
  Container,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  InputAdornment,
  InputLabel,
  Select,
  Switch,
  Stack,
  Divider,
  FormControl,
} from "@mui/material";
// import Digisidebar from "./digisidebar";
import Image from "next/image";
import "@fontsource/montserrat";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SendIcon from "@mui/icons-material/Send";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { GoDotFill } from "react-icons/go";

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
import Head from "next/head";
import { logoutUser } from "@/store/auth/logoutUser/action";
import { getFavoritesRequest } from "@/store/favorites/action";
import { ExitToApp } from "@mui/icons-material";

const Header = ({
  handleOpen,
  handleRemove,
  openClass,
  addClass,
  sideBarOpen,
  setIsSidebarOpen,
  toggleSidebar,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isMobile = useMediaQuery("(max-width:998px)");
  const [anchorEl, setAnchorEl] = useState(null);
  // const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  const [scroll, setScroll] = useState(0);
  const [isLanguageToggled4, setLanguageToggled4] = useState(false);
  const [openDialogBox, setOpenDialogBox] = useState(false);
  const [contentType, setContentType] = useState("");
  const [isClickedApply, setIsClickedApply] = useState(false);
  const [inputsearch, setInputSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [openDialog, setIsDialogOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const toggleLanguageTrueFalse4 = () => {
    setLanguageToggled4((prev) => !prev);
  };
  const [openFavorite, setOpenFavorite] = useState(false);
  // const headericons = [
  //   { src: "/assets/icons/image_filter.png", alt: "Filter" },
  //   { src: "/assets/icons/image_cart1.png", alt: "Cart" },
  //   { src: "/assets/icons/Group_notification.png", alt: "Notification" },
  //   { src: "/assets/icons/image_like_heart.png", alt: "Liked" },
  //   { src: "/assets/icons/image_profile.png", alt: "Profile" },
  // ];
  const { favoritesList, favoriteloading, favoriteerror } = useSelector(
    (state) => state.favoritesLike
  );
  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    dispatch(getFavoritesRequest());
  }, [dispatch]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLanguageToggled4(false)
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // const toggleSidebar = () => {
  //   setIsSidebarOpen(true);
  // };

  const { features, loading, error } = useSelector((state) => state.features);
  useEffect(() => {

    dispatch(fetchfeatures());
  }, [dispatch]);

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
    e.stopPropagation();
    setIsDialogOpen(false);
  };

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
  };

  const handleClick = () => {
    const payload = {
      input_search: inputsearch,
      content_type: contentType,
      category: 1,
      subcategories: [1, 2, 3],
      latitude: 43.7102,
      longitude: 7.262,
      date: selectedDate,
    };
    dispatch(searchProductRequest(payload));
    setInputSearch("");
    setContentType("");
    setOpenDialogBox(false);
    setIsClickedApply(false);
  };
  const handleNotificationClick = () => {
    router.push("/notifications");
  };

  const handleCartClick = () => {
    router.push("/orderShoppingCart");
  };
  const handleSettingClick = () => {
    router.push("/UserProfile");
  };
  const handleLogoClick = () => {
    router.push("/reels");
  };
  const handleLogout = () => {
    dispatch(
      logoutUser((response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          router.push("/login");
        } else {
          router.push("/login");
        }
      })
    );
  };

  const handleFavoriteClick = (reel) => {
    setOpenFavorite(true);
    // setSelectedReel(reel);
  };

  const handleCloseFavorite = () => {
    setOpenFavorite(false);
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "#fff",
          color: "#000",
          boxShadow: "none",
          padding: "10px 20px",
          borderBottom: "1px solid #00000038",
          position: "fixed !important",
          zIndex: "999 !important",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingLeft: '0px !important;',
            paddingRight:'0px !important;'
          }}
        >
          {/* Left Side: H1 Text */}
          {!isMobile && (
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                fontSize: "31px",
                fontFamily: "Montserrat, sans-serif",
                cursor: "pointer",
                color: "#a58e12"
              }}
              onClick={handleLogoClick}
            >
              Pearl Streets
            </Typography>
          )}

          {isMobile && (
            <IconButton onClick={toggleSidebar}>
              <MenuIcon sx={{ fontSize: "30px", color: "#000" }} />
            </IconButton>
          )}
          
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            {/* {!isMobile && ( */}
            <Box sx={{ display: "flex", alignItems: "center", gap: "1.5vh" }}>
              <IconButton onClick={handleFilterClickss}>
                <Image
                  src="/assets/icons/image_filter.png"
                  alt="Filter"
                  width={35}
                  height={35}
                />
              </IconButton>
              <IconButton onClick={handleCartClick}>
                <Image
                  src="/assets/icons/image_cart1.png"
                  alt="Cart"
                  width={35}
                  height={35}
                />
              </IconButton>
              <IconButton onClick={handleNotificationClick}>
                <Image
                  src="/assets/icons/Group_notification.png"
                  alt="Notification"
                  width={35}
                  height={35}
                />
              </IconButton>
              <IconButton onClick={handleFavoriteClick}>
                <Image
                  src="/assets/icons/image_like_heart.png"
                  alt="Liked"
                  width={35}
                  height={35}
                />
              </IconButton>

              <IconButton
                ref={dropdownRef}
                onClick={toggleLanguageTrueFalse4}
                className="d-inline-block box-dropdown-cart"
              >
                <span className="font-lg icon-list icon-account">
                  <Image
                    src="/assets/icons/image_profile.png"
                    alt="Profile"
                    width={35}
                    height={35}
                  />
                </span>
              </IconButton>
              {isLanguageToggled4 && (
                <div
                  className={`dropdown-account ${isLanguageToggled4 ? "dropdown-open" : ""
                    }`}
                  ref={dropdownRef}
                >
                  <ul className="heaser-dropdown" style={{ paddingLeft: "0rem", marginBottom: "0rem" }}>
                    <li
                      className="sideli-dropdown"
                      onClick={handleSettingClick}
                    >
                      <Image
                        src="/assets/icons/image_sidebar_profile.png"
                        alt="Profile Icon"
                        width={24}
                        height={24}
                        className="settingprofileimg"
                      />
                      <span>Profile</span>
                    </li>
                    <li onClick={handleCartClick} className="sideli-dropdown">
                      <Image
                        src="/assets/icons/cart_sidebar.png"
                        alt="Reservation Icon"
                        width={24}
                        height={24}
                        className="settingprofileimg"
                      />
                      <span>Reservation</span>
                    </li>
                    <li
                      className="sideli-dropdown"
                      onClick={handleFavoriteClick}
                    >
                      <Image
                        src="/assets/icons/image_like_heart.png"
                        alt="Favourite Icon"
                        width={24}
                        height={24}
                        className="settingprofileimg"
                      />
                      <span>Favourite</span>
                    </li>
                    <li
                      className="sideli-dropdown"
                      onClick={handleSettingClick}
                    >
                      <Image
                        src="/assets/icons/setting.png"
                        alt="Settings Icon"
                        width={24}
                        height={24}
                        className="settingprofileimg"
                      />
                      <span>Settings</span>
                    </li>
                    <li
                      className="sideli-dropdown"
                      onClick={handleLogout}
                      style={{
                        // justifyContent: "center",
                        // marginLeft: "-30px",
                      }}
                    >
                      {/* <Image
                          src="/assets/icons/setting.png"
                          alt="Settings Icon"
                          width={24}
                          height={24}
                          className="settingprofileimg"
                        /> */}
                         <ExitToApp className="settingprofileimg" />
                      <span className="color-red" style={{ }}>
                        Logout
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      <Head>
        <link rel="stylesheet" href="/assets/css/filter.css" />
      </Head>
      <Dialog
        open={openDialog}
        onClose={(e) => handleClosefilterDialog(e)}
        fullWidth
        maxWidth="lg"
        style={{ marginTop: "60px" }}
      >
        <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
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
        <DialogContent>
          <Container
            maxWidth="md"
            sx={{
              mt: 0,
              mb: 4,
              p: { xs: 0, md: 2, sm: 3 },
              bgcolor: "white",
              boxShadow: 0,
              borderRadius: 2,
            }}
            style={{ marginBottom: "0px" }}
          >
            {/* Sliders */}
            <div className="manage-container">
              <div className="filter-section">
                <h5>Distance (km)</h5>
                <div className="filter-distance">
                  <div className="slider-container-new">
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
                  <div className="slider-container-new">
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
                    <img
                      src={feature.icon}
                      className="button-logo"
                      alt={feature.name}
                    />
                    <span>{feature.name}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Checkbox */}
            <div className="checkbox-container">
              <div className="checkbox-flex">
                <label className="checkbox-flex-label">
                  <input
                    className="checkbox"
                    type="checkbox"
                    checked={freeCancellation}
                    onChange={(e) => setFreeCancellation(e.target.checked)}
                  />
                  Free Cancellation
                </label>
              </div>
            </div>
          </Container>
          <Grid item xs={12} textAlign="center">
            <DialogActions
              sx={{
                justifyContent: "flex-end",
                mt: 2,
              }}
            >
              <Button
                onClick={(e) => handleClosefilterDialog(e)}
                variant="outlined"
                sx={{
                  color: "#fff",
                  backgroundColor: "red",
                  borderColor: "red",
                  "&:hover": {
                    backgroundColor: "red",
                    borderColor: "red",
                  },
                  mr: 2,
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="success"
                // variant="contained"
                sx={{
                  backgroundColor: loading
                    ? "#00C29B !important"
                    : "#00C29B !important",
                  textTransform: "none",
                  maxWidth: "100px",
                }}
                // className="apply-btn"
                onClick={handleApplyFilters}
              >
                Apply
              </Button>
            </DialogActions>
          </Grid>
        </DialogContent>
      </Dialog>

      <Dialog
        open={openFavorite}
        onClose={handleCloseFavorite}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="h6" fontWeight="bold">
              Favorites
            </Typography>
            <Box>
              {/* <IconButton
              onClick={() => setOpenCreateFolderDialog(true)}
              >
                <AddIcon />
              </IconButton> */}

              <IconButton onClick={handleCloseFavorite}>
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {favoritesList.map((item, folder_id) => (
              <Grid item xs={4} key={item.folder_id}>
                <Box>
                  <Box
                    sx={{
                      position: "relative",
                      borderRadius: "10px",
                      overflow: "hidden",
                      // maxHeight:"300px",
                      // maxWidth:"200px",
                      // boxShadow: selectedFolderId.includes(item.folder_id)
                      //   ? "0 0 0 2px #00C29B"
                      //   : "none",

                      cursor: "pointer",

                    }}
                  // onClick={() => handleFolderClick(item.folder_id)}
                  >
                    <img
                      src={item.folder_image}
                      alt={item.folder_name}
                      style={{
                        width: "100%",
                        height: "150px",
                        objectFit: "cover",
                        borderRadius: "10px",
                      }}
                    />

                    {/* {selectedFolderId.includes(item.folder_id) && ( */}
                    {/* <CheckCircleIcon
                    sx={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      color: "#00C29B",
                      backgroundColor: "white",
                      borderRadius: "50%",
                      fontSize: 24,
                    }}
                  /> */}
                    {/* )} */}
                  </Box>

                  {/* <Box
                  sx={{
                    textAlign: "left",
                    mt: 0.5,
                  }}
                >
                  <Typography variant="body2" color="black">
                    {item.folder_name}
                  </Typography>
                  <Box sx={{ textAlign: "left" }}>
                    <Typography variant="body2">
                      Likes:{" "}
                      {item.reels && item.reels.length > 0
                        ? item.reels[0].likes_count
                        : 0}
                    </Typography>
                  </Box>
                </Box> */}
                  <Box className="d-flex gap-1 justify-content-center ">
                    <Typography variant="body2" color="black">
                      {item.folder_name}
                    </Typography>
                    <Typography variant="body2" color="black">
                      Likes:{" "}
                      {item.reels && item.reels.length > 0
                        ? item.reels[0].likes_count
                        : 0}
                    </Typography>

                  </Box>
                </Box>



              </Grid>
            ))}
          </Grid>
        </DialogContent>
        {/* <DialogActions sx={{ borderTop: "1px solid #dbdbdb", p: 2 }}>
          <Button
            variant="contained"
            fullWidth
            sx={{
              borderRadius: "4px",
              textTransform: "none",
              fontWeight: "bold",
              py: 1,
              background: "#00C29B",
            }}
            onClick={handleSelectFolder}
          >
            Apply
          </Button>
        </DialogActions> */}
      </Dialog>
    </>
  );
};
export default Header;
