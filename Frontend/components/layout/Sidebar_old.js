import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { IoMdClose } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import axios from "axios";
import { Badge } from "react-bootstrap";
import CloseIcon from '@mui/icons-material/Close';
import {
  PersonOutline,
  ChatBubbleOutline,
  NotificationsNone,
  CardGiftcard,
  GroupAdd,
  HelpOutline,
  AccessibilityNew,
  Settings,
  Feedback,
  CreditCard,
  Chat,
  ConfirmationNumber,
  Report,
  VerifiedUser,
  Policy,
  Security,
  ExitToApp,

} from "@mui/icons-material";

import Link from "next/link";
import { useState, useEffect } from "react";
import PropTypes from 'prop-types';
import { useRouter } from "next/router";
import { logoutUser } from "@/store/auth/logoutUser/action";
import { useDispatch } from "react-redux";
import Popup from "reactjs-popup";
import Head from "next/head";
import TabbingButtons from "@/pages/Tabbing";
import {
  Button, Menu,
  MenuItem,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Grid,
  Box,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { getSubCategoryListByCategory } from "@/store/master/action";
import LocationOnIcon from '@mui/icons-material/LocationOn';
const Sidebar = ({
  openClass = "",
  handleRemove = () => { },
  activeTab,
  activeCategory,
  selectedSubCategories,
  onSubCategoryChange = () => { },
  onCategoryChange = () => { },
  onTabChange = () => { } }) => {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([0]);
  const router = useRouter();
  const isUserProfile = router.pathname === "/UserProfile";
  const isNotification = router.pathname === "/notifications";
  const iseditProfile = router.pathname === "/editProfile";
  const isMessageBox = router.pathname === "/UserProfile/MessageBox";
  const isLoyaltycard = router.pathname === "/UserProfile/LoyaltyCard";
  const isSponsorship = router.pathname === "/sponsorship";
  const isratingsReviews = router.pathname === "/ratingsReviews";
  const isProfileVerification = router.pathname === "/profileVerification";
  const isprivacy = router.pathname === "/privacy";
  const isupdatePassword = router.pathname === "/updatePassword";
  const ispaymentSuccess = router.pathname === "/paymentSuccess";
  const ishelpCenter = router.pathname === "/helpCenter";
  const isReport = router.pathname === "/report";
  const isliveChat = router.pathname === "/liveChat";
  const isprofileVerification = router.pathname === "/profileVerification";
  const isprofileOtp = router.pathname === "/profileOtp";
  const dispatch = useDispatch();
  const [isLanguageToggled, setIsLanguageToggled] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const isDropdownOpen = Boolean(anchorEl);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  // const [selectedSubCategories, setSelectedSubCategories] = useState([]);

  const handleOpenDropdown = (event) => {
    setAnchorEl(event.currentTarget); // Set the anchor element to the clicked element
  };

  const handleCloseDropdown = () => {
    setAnchorEl(null); // Close the dropdown
  };

  const visibleCategories = showAll ? categories : categories.slice(0, 8);

  const excludedRoutes = [
    "/",
    "/login",
    "/register",
    "/language",
    "/Country",
    "/category",
    "/ProductDetails",
    "/orderShoppingCart",
  ];
  const [isActive, setIsActive] = useState({
    status: false,
    key: "",
  });

  const [isMobile, setIsMobile] = useState(false);

  const toggleCategory = () => {
    setIsLanguageToggled((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768); // Adjust the value for your breakpoint
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    try {
      if (activeCategory?.id) {
        dispatch(
          getSubCategoryListByCategory(
            { parentCategoryIds: [activeCategory?.id] },
            (response, error) => {
              if (response?.statusCode === 200) {
                setSubcategories(response?.data);
              } else {
                console.error("Failed to fetch subcategories:", error);
              }
            }
          )
        );
      }
    } catch (err) {
      console.error("An unexpected error occurred:", err);
      toast.error(
        "An unexpected error occurred while fetching subcategories."
      );
    }
  }, [activeCategory?.id, dispatch]);

  const handleToggle = (key) => {
    if (isActive.key === key) {
      setIsActive({
        status: false,
      });
    } else {
      setIsActive({
        status: true,
        key,
      });
    }
  };

  const fetchSettings = async () => {
    const response = await fetch("/settings.json");
    const data = await response.json();
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleLogout = () => {
    dispatch(
      logoutUser((response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          router.push("/login");
        } else {
        }
      })
    );
  };

  const handleTabChange = (tabName) => {
    onTabChange(tabName);
  };
  const handleCategorySelect = (categoryId) => {
    
    onSubCategoryChange(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSelectAll = () => {
    if (selectedSubCategories?.length === subcategories[0]?.subcategories?.length) {
      onSubCategoryChange([]);
    } else {
      const allIds = subcategories[0]?.subcategories?.map(item => item.id) || [];
      onSubCategoryChange(allIds);
    }
  };

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/modalcategory.css" />
        <link rel="stylesheet" href="/assets/css/sideButton.css" />
      </Head>
      <Dialog
        open={isLanguageToggled}
        onClose={() => setIsLanguageToggled(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            maxWidth: 1042,
            width: '90%',
            maxHeight: '90vh',
            overflow: 'hidden',
            position: 'relative',
            p: 3,
          }
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 1,
            position: 'relative',
            backgroundColor: theme.palette.background.paper
          }}
        >
          <Typography variant="h4" component="h2" fontWeight="bold"
            sx={{
              fontSize: "25px",
              lineHeight: "100%",
            }}
          >
            {subcategories[0]?.parentCategoryName || 'Sub Categories'}
          </Typography>
          <Box sx={{ alignItems: 'center' }}>
            <Button
              onClick={handleSelectAll}
              sx={{
                textDecoration: 'underline',
                color: 'black',
                fontWeight: 600,
                fontSize: '1rem',
                textTransform: 'none',
                mr: 5,

              }}
            >
              {selectedSubCategories?.length === subcategories[0]?.subcategories?.length
                ? 'All Selected'
                : 'All Select'}
            </Button>
            <IconButton
              onClick={() => setIsLanguageToggled(false)}
              sx={{ position: 'absolute', right: 16, top: 16 }}
              aria-label="close"
            >
              <CloseIcon fontSize="large" />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers sx={{ borderTop: "none" }}>
          <Grid container spacing={3} mb={4}>
            {subcategories[0]?.subcategories?.map((subcategory) => (
              <Grid item xs={6} sm={4} md={3} key={subcategory.id}
                sx={{ paddingLeft: "0px", alignItems: "center" }}
              >
                <Box
                  onClick={() => handleCategorySelect(subcategory.id)}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    p: 2,
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    padding: 1,
                    cursor: 'pointer',
                    height: '100%',
                  }}
                >
                  <Box
                    component="img"
                    src={subcategory.image || '/placeholder-image.jpg'}
                    alt={subcategory.name}
                    sx={{
                      width: '100%',
                      height: 140,
                      objectFit: 'cover',
                      borderRadius: 5,
                      mb: 1,
                      backgroundColor: theme.palette.grey[200],
                      border: selectedSubCategories.includes(subcategory.id)
                        ? '7px solid #00C29B'
                        : '6px solid transparent',
                      boxSizing: 'border-box'
                    }}
                  />
                  <Typography
                    variant="subtitle1"
                    textAlign="center"
                    sx={{
                      fontWeight: 500,
                      wordBreak: 'break-word',
                      fontWeight: 500,
                      fontSize: "18px",
                      lineHeight: "100%",
                    }}
                  >
                    {subcategory.name}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            flexDirection={isSmallScreen ? 'column' : 'row'}
            gap={2}
            position="relative"  // Added for absolute positioning of See All button
            width="100%"
          >
            <Button
              variant="contained"
              onClick={() => {
               
                setIsLanguageToggled(false);
              }}
              sx={{
                bgcolor: '#00C29B',
                color: 'white',
                px: 4,
                py: 1.5,
                minWidth: 300,
                fontWeight: 600,
                fontSize: "20px",
                lineHeight: "100%",
                '&:hover': {
                  bgcolor: '#3a9e6d'
                }
              }}
            >
              Submit
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
      <div
        className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar ${openClass} ${isMobile ? "mobile" : "desktop"
          }`}
      >
        <div className="mobile-header-wrapper-inner">
          <div className="mobile-header-content-area">
            {isUserProfile ||
              isNotification ||
              iseditProfile ||
              isMessageBox ||
              isLoyaltycard ||
              isSponsorship ||
              isratingsReviews ||
              isProfileVerification ||
              isupdatePassword ||
              ishelpCenter ||
              isReport ||
              isliveChat ||
              isprofileVerification ||
              isprofileOtp ||
              isprivacy ? (
              <div className="sidebarContainer">
                <h2 className="sidebarTitle">Settings</h2>

                {/* Manage Account Section */}
                <div className="sidebarSection">
                  <h4 className="sidebarHeading">Manage Account</h4>
                  <ul className="sidebarList">
                    <li>
                      <PersonOutline className="sidebarIcon" />
                      <Link href="/UserProfile">Profile</Link>
                    </li>
                    <li>
                      <ChatBubbleOutline className="sidebarIcon" />
                      <Link href="/UserProfile/MessageBox">
                        Message box <Badge bg="danger">2</Badge>
                      </Link>
                    </li>
                    <li>
                      <NotificationsNone className="sidebarIcon" />
                      {/* <Badge bg="danger">3</Badge> */}
                      <Link href="/notifications">
                        Notifications <Badge bg="danger">3</Badge>
                      </Link>
                    </li>
                    <li>
                      <CardGiftcard className="sidebarIcon" />
                      <Link href="/UserProfile/LoyaltyCard">Loyalty card</Link>
                    </li>
                    <li>
                      <GroupAdd className="sidebarIcon" />
                      <Link href="/sponsorship">Sponsorship</Link>
                    </li>
                  </ul>
                </div>

                {/* Account Settings Section */}
                <div className="sidebarSection">
                  <h4 className="sidebarHeading">Account Settings</h4>
                  <ul className="sidebarList">
                    <li>
                      <HelpOutline className="sidebarIcon" />
                      <Link href="#">Help and Support</Link>
                    </li>
                    <li>
                      <AccessibilityNew className="sidebarIcon" />
                      <Link href="#">Accessibility</Link>
                    </li>
                    <li>
                      <Settings className="sidebarIcon" />
                      <Link href="#">Account settings</Link>
                    </li>
                    <li>
                      <Feedback className="sidebarIcon" />
                      <Link href="/ratingsReviews">Feedback</Link>
                    </li>
                    <li>
                      <CreditCard className="sidebarIcon" />
                      <Link href="#">Payment method</Link>
                    </li>
                    <li>
                      <Chat className="sidebarIcon" />
                      <Link href="/liveChat">Live Chat</Link>
                    </li>
                    <li>
                      <ConfirmationNumber className="sidebarIcon" />
                      <Link href="#">Ticket Management</Link>
                    </li>
                  </ul>
                </div>

                {/* Other Options Section */}
                <div className="sidebarSection">
                  <ul className="sidebarList">
                    <li>
                      <Report className="sidebarIcon" />
                      <Link href="#">Report a profile</Link>
                    </li>
                    <li>
                      <VerifiedUser className="sidebarIcon" />
                      <Link href="/profileVerification">Verify Profile</Link>
                    </li>
                    <li>
                      <Policy className="sidebarIcon" />
                      <Link href="/privacy">Privacy Policy</Link>
                    </li>
                    <li>
                      <Security className="sidebarIcon" />
                      <Link href="#">Security</Link>
                    </li>
                    <li className="logoutItem">
                      <ExitToApp className="sidebarIcon" />
                      <p onClick={handleLogout}>Log out</p>
                      {/* <Link href="#">Log out</Link> */}
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="perfect-scroll">
                <div className="mobile-menu-wrap mobile-header-border">
                  <div className="sidebarimgwd">
                    <img
                      src="/assets/Images/category.png"
                      className="categorysideimg"
                      alt="Category"
                    />


                    <div className="sidebarbtn" onClick={toggleCategory} >
                      <h4
                        className="contentsidebar"

                      >
                        {activeCategory?.name || 'All'}

                      </h4>
                      <span className="menu-expand sidebtnarrow">
                        <svg
                          className="w-6 h-6 icon-16"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="4"
                            d="M19 9l-7 7-7-7"
                          ></path>
                        </svg>
                      </span>
                    </div>

                    {/* MUI Dropdown Menu */}
                    <Menu
                      anchorEl={anchorEl}
                      open={isDropdownOpen}
                      onClose={handleCloseDropdown}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "left",
                      }}
                      sx={{
                        "& .MuiPaper-root": {
                          marginLeft: '5px',
                          width: "200px", // Set the desired width
                          borderRadius: "10px",
                        },
                      }}
                    >
                      <MenuItem onClick={handleCloseDropdown}>Option 1</MenuItem>
                      <MenuItem onClick={handleCloseDropdown}>Option 2</MenuItem>
                      <MenuItem onClick={handleCloseDropdown}>Option 3</MenuItem>
                    </Menu>
                  </div>
                  <div className="tab-pane">
                    <nav className="mt-15">
                      <div className="tabs-box">
                        <button
                          className={`sidetab-button ${activeTab === "reel" ? "active" : ""}`}
                          onClick={() => handleTabChange("reel")}
                        >
                          <img src="/assets/icons/image_video.png" alt="image_video" className="slideicons" /> Videos
                        </button><br />
                        <button
                          className={`sidetab-button ${activeTab === "image" ? "active" : ""}`}
                          onClick={() => handleTabChange("image")}
                        >
                          <img src="/assets/icons/image_photo1.png" alt="image_photo1" className="slideicons" /> Images
                        </button><br />
                        <button
                          className={`sidetab-button ${activeTab === "products" ? "active" : ""}`}
                          onClick={() => handleTabChange("products")}
                        >
                          <img src="/assets/icons/image_product3.png" alt="image_product3" className="slideicons" /> Products
                        </button><br />
                        <button
                          className={`sidetab-button ${activeTab === "service" ? "active" : ""}`}
                          onClick={() => handleTabChange("service")}
                        >
                          <img src="/assets/icons/image_services1.png" alt="image_services1" className="slideicons" /> Services
                        </button><br />
                        <button
                          className={`sidetab-button ${activeTab === "maps" ? "active" : ""}`}
                          onClick={() => handleTabChange("maps")}
                        >
                          <img src="/assets/icons/carte1.png" alt="carte1" className="slideicons" /> Maps
                        </button>
                      </div>
                    </nav>
                  </div>
                </div>
                <div className="site-copyright color-grey-400 mt-0"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
