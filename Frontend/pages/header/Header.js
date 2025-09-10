import React, { useEffect, useState, useRef, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Formik, useFormikContext } from "formik";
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
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import Image from "next/image";
import {
  SlidersHorizontal,
  Bell,
  Heart,
  CircleUserRound,
  ShoppingCart,
  ShoppingCartIcon,
  Settings,
  LogOut,
  AlignJustifyIcon,
  Globe,
  User,
  LayoutGrid,
  MessageSquareMore,
} from "lucide-react";
import "@fontsource/montserrat";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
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
import PearlSearchBar from "@/components/PearStreetSearchbar/searchbar";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";
import CruiseSearchFilter from "@/components/CruiseSearchFilter";
import logoMarketPlace from "../../public/assets/Images/market-place-logo-new.png";
import { setSidebarData } from "@/store/sidebarData/sidebarReducer";
import {
  getLanguagesList,
  getNotificationCount,
  updateLanguage,
} from "@/store/master/action";
import { Badge } from "@mui/material";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
const HeaderUser = ({
  activeCategory,
  selectedSubCategories,
  setLocationFilter,
  setOnApplyFilter = () => {},
  setHeaderFilter,
  getSubCategoryStoreAll,
  setCruiseHeaderFilter,
}) => {
  const {
    values = {},
    errors = {},
    touched = {},
    setFieldValue,
    handleBlur,
  } = useFormikContext() || {};
  const [isFocused, setIsFocused] = useState(false);
  const isSmallScreen = useMediaQuery("(max-width: 1024px)");
  const isMobile = useMediaQuery("(max-width:998px)");
  const isMobilePhone = useMediaQuery("(max-width:425px)");
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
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
  const toggleLanguageTrueFalse4 = () => {
    setLanguageToggled4((prev) => !prev);
  };
  const [error, setError] = useState(null);
  const [geoError, setGeoError] = useState("");
  const [loading, setLoading] = useState(false);
  const [openFavorite, setOpenFavorite] = useState(false);
  const [addressInput, setAddressInput] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: null, lng: null });
  const [isManualAddress, setIsManualAddress] = useState(false);
  const [filteredSubCategories, setFilteredSubCategories] = useState([]);
  const [openHeader, setOpenHeader] = useState(false);
  const { favoritesList, favoriteloading, favoriteerror } = useSelector(
    (state) => state.favoritesLike
  );
  const [distance, setDistance] = useState(50);
  const [price, setPrice] = useState(450);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [freeCancellation, setFreeCancellation] = useState(false);
  const distanceSliderRef = useRef(null);
  const priceSliderRef = useRef(null);
  const [userLogin, setUserLogin] = useState(false);
  const [languagesListData, setLanguagesListData] = useState([]);
  const [notificationtCount, setNotificationtCount] = useState(0);
  const [shopingCartCount, setShopingCartCount] = useState(0);
  const [languagesSelected, setLanguageSelected] = useState("");
  const { t } = useTranslation();
  const userdetails = JSON.parse(localStorage.getItem("Authuserdetails"));
  const pathname = usePathname();
  const [hideShowAdType, setHideShowAdType] = useState(false);

  useEffect(() => {
    if (pathname === "/reels") {
      setHideShowAdType(true);
    } else {
      setHideShowAdType(false);
    }
    const lang =
      userdetails?.user?.languageCode || localStorage.getItem("lang") || "US";

    i18n.changeLanguage(lang);
    setLanguageSelected(lang);
  }, [userdetails?.user?.languageCode,pathname]);

  const handleOpenLanguages = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleChangeLanguagesClick = (lang) => {
    setLanguageSelected(lang?.code);
    handleClose();
    i18n.changeLanguage(lang?.code);
    const userData = JSON.parse(localStorage.getItem("Authuserdetails"));
    const userID = userData?.user?.id;
    if (!userID) {
      toast.error("User ID not found. Please log in again.");
      return;
    }
    const payload = {
      language: lang?.id,
    };
    dispatch(
      updateLanguage(userID, payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          if (userData && userData.user) {
            userData.user.languageCode = lang?.code;
            localStorage.setItem("Authuserdetails", JSON.stringify(userData));
          }
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  const handleAroundMeClick = () => {
    setIsManualAddress(false);
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoordinates({ lat: latitude, lng: longitude });

        try {
          const results = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyDB3ujPknZhjMVS9l8-Opqa-yIoQPssFCA&libraries=places`
          );
          const data = await results.json();

          if (data.results?.length > 0) {
            const formattedAddress = data.results[0].formatted_address;
            setAddressInput(formattedAddress);
            setFieldValue("address", formattedAddress);
          }
        } catch (err) {
          setError("Could not fetch address from coordinates");
        }
      },
      (err) => {
        setError(`Error: ${err.message}`);
      }
    );
  };

  const handleSelect = async (address) => {
    setLoading(true);
    try {
      const results = await geocodeByAddress(address);
      const { lat, lng } = await getLatLng(results[0]);

      setAddressInput(address);
      setCoordinates({ lat, lng });
      setIsManualAddress(true);
      setFieldValue("address", address);
      setFieldValue("lat", lat);
      setFieldValue("lng", lng);

      setGeoError("");
    } catch (error) {
      setGeoError("Could not fetch address details.");
    } finally {
      setLoading(false);
    }
  };

  const clearAddress = () => {
    setAddressInput("");
    setCoordinates({ lat: null, lng: null });
  };

  const toggleDrawerHeader = () => {
    const newOpen = !openHeader;
    setOpenHeader(newOpen);
    dispatch(setSidebarData(newOpen));
  };

  useEffect(() => {
    if (activeCategory?.id) {
      let subcategoriesArray;
      if (Array.isArray(selectedSubCategories)) {
        subcategoriesArray = selectedSubCategories;
      } else if (selectedSubCategories) {
        subcategoriesArray = [selectedSubCategories];
      } else {
        subcategoriesArray = [];
      }
      subcategoriesArray = subcategoriesArray
        .map(Number)
        .filter((n) => !isNaN(n));

      const filteredData = getSubCategoryStoreAll.filter((item) =>
        subcategoriesArray.includes(item.id)
      );

      setFilteredSubCategories(filteredData);
    }
  }, [activeCategory?.id, selectedSubCategories, getSubCategoryStoreAll]);

  useEffect(() => {
    dispatch(getFavoritesRequest());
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

  const { features } = useSelector((state) => state.features);
  useEffect(() => {
    dispatch(fetchfeatures());
    if (languagesListData.length == 0) {
      dispatch(
        getLanguagesList({}, (response, error) => {
          if (response?.statusCode === 200) {
            setLanguagesListData(response?.data);
          } else {
            console.error("Failed to fetch events:", error);
          }
        })
      );
    }

    dispatch(
      getNotificationCount({}, (response, error) => {
        if (response?.statusCode === 200) {
          setNotificationtCount(response?.data?.notification_count);
          setShopingCartCount(response?.data?.cart_count);
        } else {
          setNotificationtCount(0);
          setShopingCartCount(0);
        }
      })
    );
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

  useEffect(() => {
    if (typeof window !== "undefined") {
      const authData = localStorage.getItem("Authuserdetails");
      const UserData = authData ? JSON.parse(authData) : null;
      setUserLogin(UserData !== null ? true : false);
    }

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

  const toggleFeature = (featureId) => {
    setSelectedFeatures((prevFeatures) =>
      prevFeatures.includes(featureId)
        ? prevFeatures.filter((id) => id !== featureId)
        : [...prevFeatures, featureId]
    );
  };

  const handleApplyFilters = () => {
    const payload = {
      distance: distance,
      price: price,
      features: selectedFeatures.join(","),
    };
    //console.log("dddshrihg", payload);
    setOnApplyFilter(payload);
    setIsDialogOpen(false);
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
      search_name: inputsearch,
      latitude: coordinates.lat,
      longitude: coordinates.lng,
      date: selectedDate,
      address: isManualAddress ? addressInput : null,
    };

    console.log("handleClickpayload", payload);
    setLocationFilter(payload);
    setOpenDialogBox(false);
  };

  const handleNotificationClick = () => {
    router.push("/notifications");
  };

  const handleCartClick = () => {
    router.push("/orderShoppingCart");
  };

  const handleProfileClick = () => {
    router.push("/UserProfile/User");
  };

  const handleSettingClick = () => {
    router.push("/helpSupport");
  };

  const handleHomePage = () => {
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

  const handleFavoriteClick = () => {
    router.push("/Tabbing/favorites");
  };
  const handleMessageClick = () => {
    router.push("/UserProfile/MessageBox");
  };
  const handleCloseFavorite = () => {
    setOpenFavorite(false);
  };
  const redirecrLoginPage = () => {
    router.push("/login");
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "#fff",
          color: "#000",
          boxShadow: "none",
          padding: { xs: "10px 18px", sm: "10px 20px" },
          borderBottom: "1px solid #00000038",
          position: "fixed !important",
          zIndex: "1200 !important",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingLeft: "0px !important;",
            paddingRight: "0px !important;",
          }}
        >
          {!isSmallScreen && (
            <Box
              sx={{
                width: { xs: "20%", sm: "5%", md: "5%", lg: "20%" },
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "10px",
                // background: "red",
              }}
            >
              {/* Logo */}
              <Box
                sx={{
                  cursor: "pointer",
                  minWidth: "130px",
                  marginLeft: "20px",
                }}
                onClick={handleHomePage}
              >
                <Image
                  width="110"
                  height="55"
                  src={logoMarketPlace}
                  alt="Logo"
                />
              </Box>

              {/* Ad Type */}
              {pathname === "/reels" && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  minWidth: "53px",
                }}
              >
                <IconButton
                  sx={{ padding: "0 !important", marginTop: "3px" }}
                  onClick={() => toggleDrawerHeader()}
                >
                  <LayoutGrid width={28} height={28} />
                </IconButton>
                <Box
                  component="span"
                  sx={{ fontSize: "10px", lineHeight: "16px" }}
                >
                  {t("sidebar.AdType")}
                </Box>
              </Box>
              )}
            </Box>
          )}
          {isSmallScreen && (
            <Box
              sx={{
                width: { xs: "20%", sm: "0%", md: "0%", lg: "20%" },
                // flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "10px",
                // background:"red"
              }}
            >
              {""}
            </Box>
          )}
          {/* Middle Section (Search bar) */}
          <Box
            sx={{
              // width: { xs: "60%" },
              width: { xs: "60%", sm: "80%", md: "80%", lg: "60%" },
              // flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              // background:"green"
            }}
          >
            <Box
              sx={{
                minWidth: { xs: "150px", sm: "300px", lg: "auto" },
              }}
            >
              {filteredSubCategories?.length === 1 &&
              filteredSubCategories.some(
                (item) => item.slug === "cruises_pleasure_boats"
              ) ? (
                <CruiseSearchFilter
                  setCruiseHeaderFilter={setCruiseHeaderFilter}
                />
              ) : (
                <PearlSearchBar
                  selectedSubCategories={selectedSubCategories}
                  setHeaderFilter={setHeaderFilter}
                  filteredSubCategories={filteredSubCategories}
                  activeCategory={activeCategory}
                />
              )}
            </Box>
          </Box>
          {/* Right Section (Icons) */}
          <Box
            sx={{
              width: "20%",
              // flex: 1,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: "25px",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "1.5vh" }}>
              {isMobilePhone ? (
                userLogin ? (
                  <>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <IconButton
                        onClick={handleOpenLanguages}
                        sx={{ padding: "3px" }}
                      >
                        <Globe width={25} height={25} />
                      </IconButton>
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: "10px", sm: "11px", md: "12px" },
                          lineHeight: "16px",
                        }}
                      >
                        {languagesSelected}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        position: "relative",
                        cursor: "pointer",
                        marginTop: { xs: "0px", sm: "5px" },
                      }}
                      onClick={toggleLanguageTrueFalse4}
                    >
                      {/* <IconButton sx={{ padding: "0px" }}>
                      <PersonOutlineIcon
                        sx={{
                          fontSize: { xs: 28, md: 28 },
                        }}
                      />
                    </IconButton> */}
                      <IconButton sx={{ padding: "0px" }}>
                        <Badge
                          badgeContent={notificationtCount}
                          color="error"
                          overlap="circular"
                          anchorOrigin={{
                            vertical: "top",
                            horizontal: "right",
                          }}
                          sx={{
                            "& .MuiBadge-badge": {
                              fontSize: "10px",
                              borderRadius: "50%",
                              width: 20,
                              height: 20,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backgroundColor: "#00C29B",
                              color: "#fff",
                              marginTop: "1px",
                              marginRight: "-3px",
                              fontWeight: "bold",
                            },
                          }}
                        >
                          <PersonOutlineIcon
                            sx={{
                              fontSize: { xs: 28, md: 28 },
                            }}
                          />
                        </Badge>
                      </IconButton>
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: "11px", sm: "11px", md: "12px" },
                          lineHeight: "16px",
                        }}
                      >
                        {t("sidebar.profile")}
                      </Box>
                    </Box>
                  </>
                ) : (
                  <>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        position: "relative",
                        cursor: "pointer",
                      }}
                      onClick={redirecrLoginPage}
                    >
                      <IconButton sx={{ padding: "3px", paddingBottom: "0px" }}>
                        <PersonOutlineIcon
                          sx={{
                            fontSize: { xs: 28, md: 28 },
                          }}
                        />
                      </IconButton>
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: "10px", sm: "11px", md: "12px" },
                          lineHeight: "16px",
                        }}
                      >
                        {t("sidebar.Login")}
                      </Box>
                    </Box>
                  </>
                )
              ) : userLogin ? (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      gap: { xs: "15px", sm: "20px", md: "25px" },
                      alignItems: "center",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <IconButton
                        onClick={handleOpenLanguages}
                        sx={{ padding: "3px" }}
                      >
                        <Globe width={25} height={25} />
                      </IconButton>
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: "10px", sm: "11px", md: "12px" },
                          lineHeight: "16px",
                        }}
                      >
                        {languagesSelected}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={handleFavoriteClick}
                    >
                      <IconButton sx={{ padding: "3px" }}>
                        <Heart width={25} height={25} />
                      </IconButton>
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: "10px", sm: "11px", md: "12px" },
                          lineHeight: "16px",
                        }}
                      >
                        {t("favorites.title")}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      onClick={handleCartClick}
                    >
                      <IconButton sx={{ padding: "3px" }}>
                        <Badge
                          badgeContent={shopingCartCount}
                          color="error"
                          overlap="circular"
                          anchorOrigin={{
                            vertical: "top",
                            horizontal: "right",
                          }}
                          sx={{
                            "& .MuiBadge-badge": {
                              fontSize: "10px",
                              borderRadius: "50%",
                              width: 20,
                              height: 20,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backgroundColor: "#00C29B",
                              color: "#fff",
                              marginTop: "1px",
                              marginRight: "-3px",
                              fontWeight: "bold",
                            },
                          }}
                        >
                          <ShoppingCart width={25} height={25} />
                        </Badge>
                      </IconButton>
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: "10px", sm: "11px", md: "12px" },
                          lineHeight: "16px",
                        }}
                      >
                        {t("orderAndShopping.cart")}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        position: "relative",
                        cursor: "pointer",
                      }}
                      onClick={toggleLanguageTrueFalse4}
                    >
                      <IconButton sx={{ padding: "0px" }}>
                        <Badge
                          badgeContent={notificationtCount}
                          color="error"
                          overlap="circular"
                          anchorOrigin={{
                            vertical: "top",
                            horizontal: "right",
                          }}
                          sx={{
                            "& .MuiBadge-badge": {
                              fontSize: "10px",
                              borderRadius: "50%",
                              width: 20,
                              height: 20,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backgroundColor: "#00C29B",
                              color: "#fff",
                              marginTop: "1px",
                              marginRight: "-3px",
                              fontWeight: "bold",
                            },
                          }}
                        >
                          <PersonOutlineIcon
                            sx={{
                              fontSize: { xs: 28, md: 28 },
                            }}
                          />
                        </Badge>
                      </IconButton>
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: "10px", sm: "11px", md: "12px" },
                          lineHeight: "16px",
                        }}
                      >
                        {t("sidebar.profile")}
                      </Box>
                    </Box>
                  </Box>
                </>
              ) : (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      position: "relative",
                      cursor: "pointer",
                    }}
                    onClick={redirecrLoginPage}
                  >
                    <IconButton sx={{ padding: "3px", paddingBottom: "0px" }}>
                      <PersonOutlineIcon
                        sx={{
                          fontSize: { xs: 28, md: 28 },
                        }}
                      />
                    </IconButton>
                    <Box
                      component="span"
                      sx={{
                        fontSize: { xs: "10px", sm: "11px", md: "12px" },
                        lineHeight: "16px",
                      }}
                    >
                      {t("sidebar.Login")}
                    </Box>
                  </Box>
                </>
              )}
              {isLanguageToggled4 && (
                <div
                  className={`dropdown-account ${
                    isLanguageToggled4 ? "dropdown-open" : ""
                  }`}
                  ref={dropdownRef}
                >
                  <ul
                    className="heaser-dropdown"
                    style={{ paddingLeft: "0rem", marginBottom: "0rem" }}
                  >
                    <li
                      className="sideli-dropdown"
                      onClick={handleProfileClick}
                    >
                      <PersonOutlineIcon
                        sx={{
                          fontSize: { xs: 28, md: 28 },
                        }}
                      />
                      <span>{t("sidebar.profile")}</span>
                    </li>
                    <li
                      className="sideli-dropdown"
                      onClick={handleMessageClick}
                    >
                      <MessageSquareMore />
                      <span>{t("sidebar.Message")}</span>
                    </li>
                    <li
                      className="sideli-dropdown"
                      onClick={handleNotificationClick}
                    >
                      <Bell />
                      <span>{t("sidebar.notifications")}</span>
                    </li>
                    <li
                      className="sideli-dropdown"
                      onClick={handleSettingClick}
                    >
                      <Settings />
                      <span>{t("sidebar.settings")}</span>
                    </li>
                    <li
                      className="sideli-dropdown"
                      onClick={handleLogout}
                      style={{}}
                    >
                      <LogOut />
                      <span className="color-red" style={{}}>
                        {/* Logout */}
                        {t("sidebar.logout")}
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </Box>
          </Box>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            PaperProps={{
              sx: {
                maxHeight: "400px",
                width: "220px",
                mt: 1,
                borderRadius: "8px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              },
            }}
          >
            {languagesListData?.length > 0 ? (
              languagesListData.map((lang) => (
                <MenuItem
                  key={lang?.code}
                  onClick={() => handleChangeLanguagesClick(lang)}
                  languageSelected={i18n?.language === lang?.code}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    padding: "10px 16px",
                    "&:hover": {
                      backgroundColor: "rgba(63, 81, 181, 0.08)",
                    },
                    "&.Mui-selected": {
                      backgroundColor: "rgba(63, 81, 181, 0.12)",
                      "&:hover": {
                        backgroundColor: "rgba(63, 81, 181, 0.16)",
                      },
                    },
                  }}
                >
                  <img
                    src={lang?.image}
                    alt={lang?.name}
                    style={{
                      width: "24px",
                      height: "18px",
                      objectFit: "cover",
                      borderRadius: "2px",
                    }}
                  />
                  <span style={{ flexGrow: 1 }}>{lang?.name}</span>
                  {i18n?.language === lang?.code && (
                    <span style={{ color: "#3f51b5", fontSize: "14px" }}>
                      ✓
                    </span>
                  )}
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>No languages available</MenuItem>
            )}
          </Menu>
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
        className="comman-css-popoup"
      >
        <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="h6" fontWeight="bold">
              {t("filter.Filter")}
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
            <div className="manage-container">
              <div className="filter-section">
                <h5>{t("filter.distance")}</h5>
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
                    <span className="range-label">0 km</span>
                    <span className="range-label">{distance} km</span>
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

            <div className="homeDelivery-container">
              <h5 className="homeDelivery-text">Features</h5>
              <div className="filter-btns">
                {features?.data?.map((feature, id) => (
                  <button
                    key={feature.id}
                    className={`custom-button ${
                      selectedFeatures.includes(feature.id) ? "active" : ""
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

            <div className="checkbox-container">
              <div className="checkbox-flex">
                <label className="checkbox-flex-label">
                  <input
                    className="checkbox"
                    type="checkbox"
                    checked={freeCancellation}
                    onChange={(e) => setFreeCancellation(e.target.checked)}
                    style={{ color: "green" }}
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
                sx={{
                  backgroundColor: loading
                    ? "#00C29B !important"
                    : "#00C29B !important",
                  textTransform: "none",
                  maxWidth: "100px",
                }}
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
        className="comman-css-popoup"
        PaperProps={{
          sx: {
            width: "100%",
            maxWidth: { xs: "90%", sm: "600px" },
            margin: { xs: "10px" },
          },
        }}
      >
        <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="h6" fontWeight="bold">
              {t("favorites.title")}
            </Typography>
            <IconButton onClick={handleCloseFavorite}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent className="favorite-header-popoup">
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {favoritesList && favoritesList?.length > 0 ? (
              favoritesList.map((item) => (
                <Grid
                  item
                  xs={6}
                  sm={6}
                  key={item.folder_id}
                  sx={{ display: "flex", justifyContent: "center" }}
                >
                  <Box width="100%" maxWidth="300px">
                    <Box
                      sx={{
                        position: "relative",
                        borderRadius: "10px",
                        overflow: "hidden",
                        cursor: "pointer",
                      }}
                    >
                      {item.folder_image !==
                      "https://markerplacemobileapp.s3.us-east-1.amazonaws.com/identity_cards/5994710.png" ? (
                        <img
                          src={item.folder_image}
                          alt={item.folder_name}
                          style={{
                            width: "100%",
                            height: "auto",
                            aspectRatio: "4/3",
                            objectFit: "cover",
                            borderRadius: "10px",
                          }}
                        />
                      ) : (
                        <Box
                          sx={{
                            width: "100%",
                            aspectRatio: "4/3",
                            background: "#b0b0b0",
                            borderRadius: "15px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <Heart className="heart-images-header-popoup" />
                        </Box>
                      )}
                    </Box>
                    <Box
                      className="gap-1 justify-content-center mt-2 show-name-and-count"
                      textAlign="center"
                    >
                      <Typography
                        className="show-name-folder"
                        variant="h6"
                        fontWeight="bold"
                      >
                        {item.folder_name}
                      </Typography>
                      <Typography className="show-count-folder" variant="body2">
                        {item.reels && item.reels.length > 0
                          ? item.reels[0].likes_count
                          : 0}{" "}
                        {t("favorites.favoriteButton")}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))
            ) : (
              <Grid item xs={12} textAlign="center">
                <Box sx={{ width: "450px", height: "450px", mx: "auto" }}>
                  <img
                    src="/Favorites.png"
                    alt="No Favorites folder available"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>
              </Grid>
            )}
          </Grid>
        </DialogContent>
      </Dialog>
      <Dialog
        open={openDialogBox}
        onClose={handleCloseDialogBox}
        fullWidth
        maxWidth="md"
        aria-labelledby="search-dialog-title"
      >
        <>
          {/* <Formik> */}
          <DialogTitle
            sx={{
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 24px",
            }}
            id="search-dialog-title"
          >
            {t("share.search")}
            <IconButton
              onClick={handleCloseDialogBox}
              aria-label="close search dialog"
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers sx={{ padding: 3 }}>
            <Box sx={{ marginBottom: 3 }}>
              <Typography
                component="label"
                htmlFor="search-input"
                sx={{
                  display: "block",
                  marginBottom: 1,
                  color: "text.secondary",
                  fontWeight: "medium",
                }}
              >
                {t("search.what")}
              </Typography>
              <TextField
                fullWidth
                id="search-input"
                placeholder="MilkShake, Kebab, hairdresser, Spa..."
                size="small"
                value={inputsearch}
                onChange={handleInputSearch}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    "& fieldset": {
                      border: "1px solid #00C29B",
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
            </Box>
            <Box sx={{ marginBottom: 3 }}>
              <Typography
                component="label"
                sx={{
                  display: "block",
                  marginBottom: 1,
                  color: "text.secondary",
                  fontWeight: "medium",
                }}
              >
                {t("search.where")}
              </Typography>

              <PlacesAutocomplete
                value={addressInput}
                onChange={(value) => {
                  setAddressInput(value);
                  setIsManualAddress(true);
                }}
                onSelect={handleSelect}
              >
                {({
                  getInputProps,
                  suggestions,
                  getSuggestionItemProps,
                  loading: placesLoading,
                }) => (
                  <Box position="relative">
                    <TextField
                      fullWidth
                      id="address"
                      name="address"
                      placeholder="Enter Address..."
                      variant="outlined"
                      {...getInputProps()}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "10px",
                          height: "50px",
                          "& fieldset": {
                            border: "1px solid #00C29B",
                          },
                          "&:hover fieldset": {
                            borderColor: "#00C29B",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#00C29B",
                          },
                        },
                      }}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              disabled={loading || placesLoading}
                              aria-label="location"
                            >
                              {loading || placesLoading ? (
                                <CircularProgress size={24} color="inherit" />
                              ) : (
                                <FaMapMarkerAlt color="#06D6A0" />
                              )}
                            </IconButton>
                            <IconButton onClick={clearAddress} size="small">
                              <RxCross2 />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                    {suggestions.length > 0 && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          right: 0,
                          zIndex: 1,
                          mt: 0.5,
                          boxShadow: 3,
                          borderRadius: "10px",
                          bgcolor: "background.paper",
                          overflow: "hidden",
                        }}
                      >
                        {suggestions.map((suggestion) => (
                          <Box
                            {...getSuggestionItemProps(suggestion)}
                            key={suggestion.placeId}
                            sx={{
                              px: 2,
                              py: 1.5,
                              cursor: "pointer",
                              bgcolor: suggestion.active
                                ? "action.hover"
                                : "background.paper",
                              borderBottom: "1px solid",
                              borderColor: "divider",
                              "&:last-child": {
                                borderBottom: "none",
                              },
                            }}
                          >
                            <Typography>{suggestion.description}</Typography>
                          </Box>
                        ))}
                      </Box>
                    )}
                  </Box>
                )}
              </PlacesAutocomplete>
              <Box sx={{ textAlign: "left", mt: 0 }}>
                <Button
                  onClick={handleAroundMeClick}
                  startIcon={<FaMapMarkerAlt />}
                  sx={{
                    color: "#00C29B",
                    borderColor: "#00C29B",
                    "&:hover": {
                      borderColor: "#00C29B",
                      bgcolor: "rgba(72, 178, 129, 0.04)",
                    },
                  }}
                >
                  {t("search.Around")}
                </Button>
              </Box>
            </Box>
            <Box sx={{ marginBottom: 3 }}>
              <Typography
                component="label"
                htmlFor="date-input"
                sx={{
                  display: "block",
                  marginBottom: 1,
                  color: "text.secondary",
                  fontWeight: "medium",
                }}
              >
                {t("search.when")}
              </Typography>
              <TextField
                fullWidth
                id="date-input"
                type="date"
                variant="outlined"
                size="small"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FaCalendarAlt style={{ color: "text.disabled" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    "& fieldset": {
                      border: "1px solid #00C29B",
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
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 3,
              }}
            >
              <Button
                variant="contained"
                onClick={handleClick}
                sx={{
                  minWidth: 150,
                  height: 45,
                  borderRadius: "10px",
                  bgcolor: "#00C29B",
                  "&:hover": {
                    bgcolor: "#3a9a6d",
                  },
                  fontSize: "1rem",
                  fontWeight: 600,
                  textTransform: "none",
                }}
              >
                {t("filter.apply")}
              </Button>
            </Box>
          </DialogContent>
        </>
      </Dialog>
    </>
  );
};
export default HeaderUser;
