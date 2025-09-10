import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Button,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Grid,
} from "@mui/material";
import { Badge } from "react-bootstrap";
import CloseIcon from "@mui/icons-material/Close";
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
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import Image from "next/image";
import { useState, useEffect } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"; // Import the down arrow icon
import "@fontsource/montserrat"; // Defaults to weight 400
import { MenuIcon, Pointer } from "lucide-react";
import { useRouter } from "next/router";
import { logoutUser } from "@/store/auth/logoutUser/action";
import { useDispatch } from "react-redux";
import { getSubCategoryListByCategory } from "@/store/master/action";
import Link from "next/link";

const Sidebar = ({
  isMobileView,
  isSidebarOpen,
  toggleSidebar,
  activeTab,
  activeCategory,
  selectedSubCategories,
  onSubCategoryChange = () => { },
  onCategoryChange = () => { },
  onTabChange = () => { },
}) => {
  const [subcategories, setSubcategories] = useState([0]);
  const router = useRouter();
  const dispatch = useDispatch();
  const [isLanguageToggled, setIsLanguageToggled] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const isDropdownOpen = Boolean(anchorEl);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false); // State for mobile drawer

  const [selectedTabNewSidebar, setSelectedTabNewSidebar] = useState("Profile"); // State for mobile drawer

  const settingsRoutes = [
    "/UserProfile",
    "/notifications",
    "/editProfile",
    "/UserProfile/MessageBox",
    "/UserProfile/LoyaltyCard",
    "/sponsorship",
    "/ratingsReviews",
    "/profileVerification",
    "/privacy",
    "/updatePassword",
    "/paymentSuccess",
    "/helpCenter",
    "/report",
    "/liveChat",
    "/profileOtp",
    "/deliveryAddress",
    "/contactSupport",
    "/ticketManagement",
    "/myOrders",
    "/feedbackForm",
    "/orderShoppingCart",
    "/orderYourWay/orderDetail",
    "/paymentMethod",
    "/orderYourWay/customerDetail",
    "/bookAppointment",
  ];

  const shouldShowSettingsSidebar = settingsRoutes.includes(router.pathname);

  const listItems = [
    {
      src: "/assets/icons/image_video.png",
      alt: "Video",
      tabName: "reel",
      name: "Videos",
    },
    {
      src: "/assets/icons/image_photo1.png",
      alt: "Images",
      tabName: "image",
      name: "Images",
    },
    {
      src: "/assets/icons/image_product3.png",
      alt: "Product",
      tabName: "products",
      name: "Products",
    },
    {
      src: "/assets/icons/image_services1.png",
      alt: "Service",
      tabName: "service",
      name: "Services",
    },
    {
      src: "/assets/icons/carte1.png",
      alt: "Map",
      tabName: "maps",
      name: "Maps",
    },
  ];

  const handleTabChange = (tabName) => {
    onTabChange(tabName);
  };
  const handleTabChangeNew = (tabName, tabUrl) => {
    setSelectedTabNewSidebar(tabName);
    router.push("/" + tabUrl);

  };
  const toggleCategory = () => {
    setIsLanguageToggled((prev) => !prev);
  };
  const handleCategorySelect = (categoryId) => {
    // onSubCategoryChange=null;

    onSubCategoryChange((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSelectAll = () => {
    if (
      selectedSubCategories?.length === subcategories[0]?.subcategories?.length
    ) {
      onSubCategoryChange([]);
    } else {
      const allIds =
        subcategories[0]?.subcategories?.map((item) => item.id) || [];
      onSubCategoryChange(allIds);
    }
  };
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
      toast.error("An unexpected error occurred while fetching subcategories.");
    }
  }, [activeCategory?.id, dispatch]);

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
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Close mobile drawer when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      if (mobileOpen) {
        setMobileOpen(false);
      }
    };

    router.events.on("routeChangeStart", handleRouteChange);
    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
    };
  }, [mobileOpen, router.events]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMobileOpen(false); // Close drawer when resizing to desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSupport = () => {
    router.push("/contactSupport");
  };

  const renderMainSidebar = () => (
    <div className="perfect-scroll">
      <div className="mobile-menu-wrap mobile-header-border">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            color: "#fff",
            position: "relative",
          }}
        >
          <Image
            src="/assets/Images/category.png"
            alt="Map"
            width={300}
            height={145}
            style={{
              borderRadius: "50px 0 50px 0",
              objectFit: "cover",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
            onClick={toggleCategory}
          >
            <Button
              variant="contained"
              sx={{
                backgroundColor: "white",
                color: "black",
                padding: "10px 20px",
                borderRadius: "20px",
                width: "200px",
                height: "50px",
                fontSize: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                "&:hover": {
                  backgroundColor: "#e0e0e0",
                },
              }}
            >
              <span
                style={{
                  flex: 1,
                  textAlign: "center",
                  fontWeight: 700,
                }}
              >
                All
              </span>{" "}
              <KeyboardArrowDownIcon sx={{ fontSize: "20px" }} />{" "}
            </Button>
          </Box>
        </Box>
        <List>
          {listItems.map((item, index) => (
            <ListItem
              button
              key={index}
              onClick={() => handleTabChange(item.tabName)}
              sx={{
                mb: 2,
                borderLeft:
                  activeTab === item.tabName
                    ? "5px solid #00C29B"
                    : "4px solid transparent",
                cursor: "pointer",
              }}
            >
              <ListItemIcon>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={30}
                  height={30}
                  style={{
                    objectFit: "cover",
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{
                  sx: {
                    fontSize: "18px",
                    color: activeTab === item.tabName ? "#00C29B" : "black",
                    fontWeight: activeTab === item.tabName ? "bold" : "",
                  },
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              />{" "}
              {/* {activeTab} */}
            </ListItem>
          ))}
        </List>
      </div>
      <div className="site-copyright color-grey-400 mt-0"></div>
    </div>
  );

  const renderSettingsSidebar = () => (
    // <div className="sidebarContainer">
    <div className="perfect-scroll new-css-sidebar">
      <div className="mobile-menu-wrap mobile-header-border">
        <h2 className="sidebarTitle">Settings</h2>
        <h4 className="sidebarHeading">Manage Account</h4>
        <List className="sidebarList">
          <ListItem
            button
            onClick={() => handleTabChangeNew("Profile", "/UserProfile")}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Profile"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <PersonOutline className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Profile" />
          </ListItem>
          <ListItem
            button
            onClick={() =>
              handleTabChangeNew("Message box", "/UserProfile/MessageBox")
            }
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Message box"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <ChatBubbleOutline className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Message box" />
          </ListItem>
          <ListItem
            button
            onClick={() =>
              handleTabChangeNew("Notifications", "/notifications")
            }
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Notifications"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <NotificationsNone className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Notifications" />
          </ListItem>
          <ListItem
            button
            onClick={() =>
              handleTabChangeNew("Loyalty card", "/UserProfile/LoyaltyCard")
            }
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Loyalty card"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <CardGiftcard className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Loyalty card" />
          </ListItem>
          {/* <ListItem
            button
            onClick={() => handleTabChangeNew("Sponsorship", "/sponsorship")}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Sponsorship"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser list-item-icon">
              <GroupAdd className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Sponsorship" />
          </ListItem> */}
        </List>
        <h4 className="sidebarHeading">Manage Orders</h4>
        <List className="sidebarList">
          <ListItem
            button
            onClick={() => handleTabChangeNew("My Orders", "/myOrders")}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "My Orders"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <PersonOutline className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="My Orders" />
          </ListItem>
          {/* <ListItem
            button
            onClick={() =>
              handleTabChangeNew("Delivery Address", "/deliveryAddress")
            }
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Delivery Address"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <ChatBubbleOutline className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText
              className="list-item-text"
              primary="Delivery Address"
            />
          </ListItem> */}
        </List>
        <h4 className="sidebarHeading">Account Settings</h4>
        <List className="sidebarList">
          <ListItem
            button
            onClick={() => handleTabChangeNew("Help center", "/helpCenter")}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Help center"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <HelpOutline className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Help center" />
          </ListItem>
          <ListItem
            button
            // onClick={handleSupport}
            onClick={() => handleTabChangeNew("Contact Support", "/contactSupport")}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Contact Support"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <ContactMailIcon className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText
              className="list-item-text"
              primary="Contact Support"
            />
          </ListItem>
          <ListItem
            button
            onClick={() => handleTabChangeNew("Feedback", "/feedbackForm")}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Feedback"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <Feedback className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Feedback" />
          </ListItem>
          <ListItem
            button
            onClick={() =>
              handleTabChangeNew("Ticket Management", "/ticketManagement")
            }
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Ticket Management"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <ConfirmationNumber className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText
              className="list-item-text"
              primary="Ticket Management"
            />
          </ListItem>
          <ListItem
            button
            onClick={() =>
              handleTabChangeNew("Verify Profile", "/profileVerification")
            }
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Verify Profile"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <VerifiedUser className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Verify Profile" />
          </ListItem>
          <ListItem
            button
            onClick={() => handleTabChangeNew("Privacy Policy", "/privacy")}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Privacy Policy"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <Policy className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Privacy Policy" />
          </ListItem>
          <ListItem
            button
            onClick={handleLogout}
            sx={{
              mb: 2,
              borderLeft:
                selectedTabNewSidebar === "Log out"
                  ? "5px solid #00C29B"
                  : "4px solid transparent",
              cursor: "pointer",
            }}
          >
            <ListItemIcon className="ListItemIconUser">
              <ExitToApp className="sidebarIcon" />
            </ListItemIcon>
            <ListItemText className="list-item-text" primary="Log out" />
          </ListItem>
        </List>
      </div>
    </div>

    // </div>
  );
  const drawerContent = shouldShowSettingsSidebar
    ? renderSettingsSidebar()
    : renderMainSidebar();
  return (
    <>
      {isMobileView && (
        <Drawer
          variant="temporary"
          open={isSidebarOpen}
          onClose={toggleSidebar}
          ModalProps={{
            keepMounted: true,
            BackdropProps: {
              invisible: true,
              style: { pointerEvents: "none" },
            },
            disableEnforceFocus: true,
            disableAutoFocus: true,
            disableScrollLock: true,
            container: document.body,
            style: { pointerEvents: "none" },
          }}
          PaperProps={{
            style: {
              pointerEvents: "auto", // Allow clicks within the drawer
            },
          }}
          sx={{
            // display: { xs: 'block', lg: 'none' },
            // '& .MuiDrawer-paper': {
            //   width: '80%',
            //   maxWidth: '300px',
            //   boxSizing: 'border-box',
            //   marginTop: '70px',
            // },
            border: "1px solid #00000038",
            pointerEvents: "none",
            display: { xs: "block", lg: "none" },
            position: "fixed",
            zIndex: 1200,
            "& .MuiDrawer-paper": {
              width: "80%",
              maxWidth: "300px",
              boxSizing: "border-box",
              // marginTop: '85px', // Adjust based on your header height
              marginTop: {
                xs: "78px", // Extra small devices (phones, 0-599px) - 2 columns
                sm: "85px", // Small devices (600-899px) - 2 columns
                md: "85px", // Medium devices (900-1199px) - 3 columns
              },
              height: "100vh", // Full height minus header
              boxShadow: "2px 0 10px rgba(0,0,0,0.1)", // Optional shadow
              borderRight: "none", // Remove default border
              backgroundColor: "#ffffff", // Ensure white background
              pointerEvents: "auto",
            },
            "& .MuiBackdrop-root": {
              display: "none",
            },
          }}
          hideBackdrop={true}
        >
          {/* <Box sx={{ p: 1, textAlign: 'right' }}>
            <IconButton onClick={toggleSidebar}>
              <CloseIcon />
            </IconButton>
          </Box> */}
          {drawerContent}
        </Drawer>
      )}

      {/* Desktop sidebar */}
      {!isMobileView && (
        <div
          className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar ${isSidebarOpen ? "sidebar-visible" : ""
            }`}
        >
          {drawerContent}
        </div>
      )}

      <div
        className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar ${isSidebarOpen} ${isMobile ? "mobile" : "desktop"
          }`}
      >
        <div className="mobile-header-wrapper-inner">
          <div className="mobile-header-content-area">
            <div className="perfect-scroll">
              <div className="mobile-menu-wrap mobile-header-border">
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    color: "#fff",
                    position: "relative",
                  }}
                >
                  <Image
                    src="/assets/Images/category.png"
                    alt="Map"
                    width={300}
                    height={145}
                    style={{
                      borderRadius: "50px 0 50px 0",
                      objectFit: "cover",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                    onClick={toggleCategory}
                  >
                    <Button
                      variant="contained"
                      sx={{
                        backgroundColor: "white",
                        color: "black",
                        padding: "10px 20px",
                        borderRadius: "20px",
                        width: "200px",
                        height: "50px",
                        fontSize: "16px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        "&:hover": {
                          backgroundColor: "#e0e0e0",
                        },
                      }}
                    >
                      <span
                        style={{
                          flex: 1,
                          textAlign: "center",
                          fontWeight: 700,
                        }}
                      >
                        All
                      </span>{" "}
                      <KeyboardArrowDownIcon sx={{ fontSize: "20px" }} />{" "}
                    </Button>
                  </Box>
                </Box>
                <List>
                  {listItems.map((item, index) => (
                    <ListItem
                      button
                      key={index}
                      onClick={() => handleTabChange(item.tabName)}
                      sx={{
                        mb: 2,
                        borderLeft:
                          activeTab === item.tabName
                            ? "5px solid #00C29B"
                            : "4px solid transparent",
                        cursor: "pointer",
                      }}
                    >
                      <ListItemIcon>
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={30}
                          height={30}
                          style={{
                            objectFit: "cover",
                          }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        primary={item.name}
                        primaryTypographyProps={{
                          sx: {
                            fontSize: "18px",

                            color:
                              activeTab === item.tabName ? "#00C29B" : "black",
                            fontWeight:
                              activeTab === item.tabName ? "bold" : "",
                          },
                        }}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </div>
              <div className="site-copyright color-grey-400 mt-0"></div>
            </div>
          </div>
        </div>
      </div>
      <Dialog
        open={isLanguageToggled}
        onClose={() => setIsLanguageToggled(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            maxWidth: 1042,
            width: "90%",
            maxHeight: "90vh",
            overflow: "hidden",
            position: "relative",
            p: 3,
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 1,
            position: "relative",
            backgroundColor: theme.palette.background.paper,
          }}
        >
          <Typography
            variant="h4"
            component="h2"
            fontWeight="bold"
            sx={{
              fontSize: "20px",
              lineHeight: "100%",
            }}
          >
            {subcategories[0]?.parentCategoryName || "Sub Categories"}
          </Typography>
          <Box sx={{ alignItems: "center" }}>
            <Button
              onClick={handleSelectAll}
              sx={{
                textDecoration: "underline",
                color: "black",
                fontWeight: 600,
                fontSize: "1rem",
                textTransform: "none",
                mr: 5,
              }}
            >
              {selectedSubCategories?.length ===
                subcategories[0]?.subcategories?.length
                ? "All Selected"
                : "All Select"}
            </Button>
            <IconButton
              onClick={() => setIsLanguageToggled(false)}
              sx={{ position: "absolute", right: 16, top: 16 }}
              aria-label="close"
            >
              <CloseIcon fontSize="large" />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers sx={{ borderTop: "none" }}>
          {/* <Box display="flex" alignItems="center" mb={3}>
            <LocationOnIcon color="black" sx={{ mr: 1 }} />
            <Typography variant="body1">Around me</Typography>
          </Box> */}

          <Grid container spacing={3} mb={4}>
            {subcategories[0]?.subcategories?.map((subcategory) => (
              <Grid
                item
                xs={6}
                sm={4}
                md={3}
                key={subcategory.id}
                sx={{ paddingLeft: "0px", alignItems: "center" }}
              >
                <Box
                  onClick={() => handleCategorySelect(subcategory.id)}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    p: 2,
                    borderRadius: 2,
                    transition: "all 0.3s ease",
                    padding: 1,

                    cursor: "pointer",
                    height: "100%",
                  }}
                >
                  <Box
                    component="img"
                    src={subcategory.image || "/placeholder-image.jpg"}
                    alt={subcategory.name}
                    sx={{
                      width: "100%",
                      height: 140,
                      objectFit: "cover",
                      borderRadius: 5,
                      mb: 1,
                      backgroundColor: theme.palette.grey[200],
                      border: selectedSubCategories.includes(subcategory.id)
                        ? "7px solid #00C29B"
                        : "6px solid transparent",
                      boxSizing: "border-box",
                    }}
                  />
                  <Typography
                    variant="subtitle1"
                    textAlign="center"
                    sx={{
                      fontWeight: 500,
                      wordBreak: "break-word",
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
            flexDirection={isSmallScreen ? "column" : "row"}
            gap={2}
            position="relative" // Added for absolute positioning of See All button
            width="100%"
          >
            <Button
              variant="contained"
              onClick={() => {
                setIsLanguageToggled(false);
              }}
              sx={{
                bgcolor: "#00C29B",
                color: "white",
                px: 4,
                py: 1.5,
                minWidth: 300,
                fontWeight: 600,
                fontSize: "20px",
                lineHeight: "100%",
                "&:hover": {
                  bgcolor: "#3a9e6d",
                },
              }}
            >
              Submit
            </Button>

            {/* <Button
              onClick={() => setShowAll(!showAll)}
              sx={{
                textDecoration: 'underline',
                color: 'black',
                fontWeight: 600,
                fontSize: '1rem',
                textTransform: 'none',
                position: isSmallScreen ? 'static' : 'absolute',  // Absolute on desktop, normal on mobile
                right: isSmallScreen ? 0 : 20,  // Position from right on desktop
                marginTop: isSmallScreen ? 2 : 0,
              }}
            >
              {showAll ? 'Show Less' : 'See All'}
            </Button> */}
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Sidebar;
