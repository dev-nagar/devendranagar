import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  useMediaQuery,
  Box,
  Typography,
  Card,
  CardMedia,
  Badge,
} from "@mui/material";
import {
  Menu as MenuIcon,
  ChevronLeft as ChevronLeftIcon,
  CardGiftcard,
  Policy,
} from "@mui/icons-material";
import {
  TvMinimalPlay,
  Images,
  Store,
  SquarePlay,
  Archive,
  Settings,
  MapPinned,
  AlignJustifyIcon,
  UserRound,
  Bell,
  MessageSquareMore,
  MessageSquareHeart,
  LifeBuoy,
  BadgeCheck,
  LogOut,
  Megaphone,
  LayoutGrid,
  BookText,
  Languages,
  Flag,
  Trash2,
} from "lucide-react";

import logoMarketPlace from "../../public/assets/Images/market-place-logo-new.png";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { deleteUser, logoutUser } from "@/store/auth/logoutUser/action";
import AdvertisementDetail from "../advertisement";
import { getAdvertismentRequest } from "@/store/advertisment/action";
import { GiDeliveryDrone } from "react-icons/gi";
import { BiCategory } from "react-icons/bi";
import { useTranslation } from "react-i18next";
import { t } from "i18next";
import { getNotificationCount } from "@/store/master/action";

const SidebarUser = ({ activeTab, onTabChange = () => {}, activeCategory }) => {
  const [activeItem, setActiveItem] = useState(null);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const isSmallScreen = useMediaQuery("(max-width: 1024px)");
  const [advertisementTab, setAdvertisementTab] = useState(false);
  const [ads, setAds] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [notificationtCount, setNotificationtCount] = useState(0);
  const [massageCount, setMassagetCount] = useState(0);
  const settingsRoutes = [
    "/UserProfile/User",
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
    "/helpSupport",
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
    "/orderYourWay/singleOrderDetail",
    "/cruiseBooking/cruiseView",
    "/advertisement",
    "/updateCountry",
    "/updateCategory",
    "/UserProfile/User/ShareProfileLink"
  ];
  const shouldShowSettingsSidebar = settingsRoutes.includes(router.pathname);
  const sidebarData =
    useSelector((state) => state.sidebarDataReducer?.data) || "";

  useEffect(() => {
    if (ads.length === 0) {
      dispatch(
        getAdvertismentRequest((response) => {
          if (response?.statusCode === 200 && Array.isArray(response?.data)) {
            setAds(response.data);
          }
        })
      );
      dispatch(
        getNotificationCount({}, (response, error) => {
          if (response?.statusCode === 200) {
            setNotificationtCount(response?.data?.notification_count);
            setMassagetCount(response?.data?.message_count);
          } else {
            setNotificationtCount(0);
            setMassagetCount(0);
          }
        })
      );
    }
  }, [dispatch]);

  const handleAdClick = (ad) => {
    localStorage.setItem("currentAd", JSON.stringify(ad));
    router.push(`/advertisement?id=${encodeURIComponent(ad.id)}`);
  };
  const handleTabChange = (tabName) => {
    onTabChange(tabName);
    if (isSmallScreen) {
      setOpen(false);
    }
    if (router.pathname !== "/reels") {
      router.push("/reels");
    }
  };
  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };

  const isActiveRoute = (path) => {
    return router.pathname.startsWith(path);
  };

  const handleDelete = () => {
    return;
    dispatch(
      deleteUser(null, (response, error) => {
        console.log("vvvvvvvvvvvvffffffffff", response);
        if (response?.status === true && response?.statusCode === 200) {
          router.push("/login");
        } else {
          router.push("/login");
        }
      })
    );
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
  const handleHomePage = () => {
    router.push("/reels");
  };

  return (
    <>
      <div
        style={{
          width: "max-content",
          display: sidebarData === true ? "none" : "block",
        }}
      >
        <Drawer
          variant={isSmallScreen ? "temporary" : "permanent"}
          open={open}
          onClose={() => toggleDrawer()}
          sx={{
            width: 250,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: 250,
              boxSizing: "border-box",
              backgroundColor: "#FFFFFF",
              borderRight: "0px solid #eeeeee",
              zIndex: "999",
              top: isSmallScreen ? 0 : 90,
              "&::-webkit-scrollbar": {
                width: "3px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "darkgray",
                borderRadius: "10px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#555",
              },
            },
          }}
        >
          {isSmallScreen && (
            <div className="sidebar-data-logo">
              <div
                onClick={handleHomePage}
                style={{
                  cursor: "pointer",
                }}
              >
                <Image
                  className="sidebar-logo"
                  width="110"
                  height="55"
                  src={logoMarketPlace}
                  alt="Logo"
                />
              </div>
            </div>
          )}
          <span className="sidebar-user-web">
            {shouldShowSettingsSidebar ? (
              <>
                <List className="ul-content">
                  <div className="manage-account-sidebar">
                    {t("sidebar.manageAccount")}
                  </div>
                  <ListItem
                    button
                    onClick={() => router.push("/UserProfile/User")}
                    selected={activeItem === "Profile"}
                    className={`${
                      isActiveRoute("/UserProfile/User")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/UserProfile/User"
                  >
                    <ListItemIcon className="list-item-icone">
                      <UserRound />
                    </ListItemIcon>
                    <ListItemText
                      className="list-item-text"
                      primary={t("sidebar.profile")}
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/UserProfile/MessageBox")}
                    selected={activeItem === "Message Box"}
                    className={`${
                      isActiveRoute("/UserProfile/MessageBox")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/UserProfile/MessageBox"
                  >
                    <ListItemIcon className="list-item-icone">
                      <Badge
                        badgeContent={massageCount}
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
                        <MessageSquareMore />
                      </Badge>
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.messageBox")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/notifications")}
                    selected={activeItem === "Notifications"}
                    className={`${
                      isActiveRoute("/notifications")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/notifications"
                  >
                    <ListItemIcon className="list-item-icone">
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
                        <Bell />
                      </Badge>
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.notifications")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/UserProfile/LoyaltyCard")}
                    selected={activeItem === "Loyalty card"}
                    className={`${
                      isActiveRoute("/UserProfile/LoyaltyCard")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/UserProfile/LoyaltyCard"
                  >
                    <ListItemIcon className="list-item-icone">
                      <CardGiftcard width={20} height={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.loyaltyCard")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <div className="manage-orders-sidebar">
                    {t("sidebar.manageOrders")}
                  </div>
                  <ListItem
                    button
                    onClick={() => router.push("/myOrders")}
                    selected={activeItem === "My Order"}
                    className={`${
                      isActiveRoute("/myOrders")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/myOrders"
                  >
                    <ListItemIcon className="list-item-icone">
                      <BookText />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("myOrders.title")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/deliveryAddress")}
                    selected={activeItem === "Delivery Address"}
                    className={`${
                      isActiveRoute("/deliveryAddress")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/deliveryAddress"
                  >
                    <ListItemIcon className="list-item-icone">
                      <GiDeliveryDrone
                        style={{ width: "20px", height: "20px" }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("addDeliveryAddress.deliveryAddress")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <div className="account-settings-sidebar">
                    {t("sidebar.accountSettings")}
                  </div>
                  <ListItem
                    button
                    onClick={() => router.push("/helpSupport")}
                    selected={activeItem === "Help and Support"}
                    className={`${
                      isActiveRoute("/helpSupport")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/helpSupport"
                  >
                    <ListItemIcon className="list-item-icone">
                      <LifeBuoy />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.helpSupport")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/feedbackForm")}
                    selected={activeItem === "Feedback"}
                    className={`${
                      isActiveRoute("/feedbackForm")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/feedbackForm"
                  >
                    <ListItemIcon className="list-item-icone">
                      <MessageSquareHeart />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.feedback")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/profileVerification")}
                    selected={activeItem === "Verify Profile"}
                    className={`${
                      isActiveRoute("/profileVerification")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/profileVerification"
                  >
                    <ListItemIcon className="list-item-icone">
                      <BadgeCheck />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.verifyProfile")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/privacy")}
                    selected={activeItem === "Privacy Policy"}
                    className={`${
                      isActiveRoute("/privacy")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/privacy"
                  >
                    <ListItemIcon className="list-item-icone">
                      <Policy width={20} height={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.privacyPolicy")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/updateCountry")}
                    selected={activeItem === "Country"}
                    className={`${
                      isActiveRoute("/updateCountry")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/updateCountry"
                  >
                    <ListItemIcon className="list-item-icone">
                      <Flag width={20} height={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.Country")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => router.push("/updateCategory")}
                    selected={activeItem === "Category"}
                    className={`${
                      isActiveRoute("/updateCategory")
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href="/updateCategory"
                  >
                    <ListItemIcon className="list-item-icone">
                      <BiCategory style={{ width: "20px", height: "20px" }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("addCategory.categoryLabel")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={handleDelete}
                    className="not-active-tab-selected"
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href=""
                  >
                    <ListItemIcon className="list-item-icone">
                      <Trash2 width={20} height={20} color="red" />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("parameter.deleteAccount")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={handleLogout}
                    className="not-active-tab-selected"
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                    component={Link}
                    href=""
                  >
                    <ListItemIcon className="list-item-icone">
                      <LogOut />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("sidebar.logout")}
                      className="list-item-text"
                    />
                  </ListItem>
                  <div className="account-settings-sidebar">
                    {" "}
                    {t("advertisement.advertise")}
                  </div>
                  <ListItem
                    button
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                  >
                    <ListItemIcon className="list-item-icone">
                      <Megaphone />
                    </ListItemIcon>
                    <ListItemText
                      primary={t("advertisement.label")}
                      className="list-item-text"
                    />
                  </ListItem>
                </List>
                <Box sx={{ pl: 2, pr: 2, boxShadow: "none" }}>
                  {ads.map((ad) => (
                    <Card
                      key={ad.id}
                      onClick={() => handleAdClick(ad)}
                      sx={{
                        mb: 2,
                        cursor: "pointer",
                        "&:hover": {
                          boxShadow: "none",
                        },
                        boxShadow: "none",
                        borderBottom: "1px solid #00000038",
                        borderRadius: "0px",
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="50px"
                        image={ad.image}
                        alt={ad.title}
                        sx={{
                          borderRadius: "8px",
                          border: "1px solid #00000038",
                        }}
                      />
                      <Box sx={{ p: 0.5, boxShadow: "none" }}>
                        <Typography
                          variant="subtitle2"
                          noWrap
                          sx={{ lineHeight: "15px" }}
                        >
                          {ad.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {ad.price}€ offered
                        </Typography>
                      </Box>
                    </Card>
                  ))}
                </Box>
              </>
            ) : (
              <>
                <List className="ul-content">
                  <ListItem
                    button
                    onClick={() => handleTabChange("reel")}
                    selected={activeItem === "Videos"}
                    className={`${
                      activeTab === "reel"
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                  >
                    <ListItemIcon className="list-item-icone">
                      <SquarePlay />
                    </ListItemIcon>
                    <ListItemText
                      className="list-item-text"
                      primary={t("sidebar.videos")}
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => handleTabChange("image")}
                    selected={activeItem === "Images"}
                    className={`${
                      activeTab === "image"
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                  >
                    <ListItemIcon className="list-item-icone">
                      <Store />
                    </ListItemIcon>
                    <ListItemText className="list-item-text" primary={t("sidebar.Shop")} />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => handleTabChange("products")}
                    selected={activeItem === "Products"}
                    className={`${
                      activeTab === "products"
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                  >
                    <ListItemIcon className="list-item-icone">
                      <Archive />
                    </ListItemIcon>
                    <ListItemText
                      className="list-item-text"
                      primary={t("sidebar.products")}
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => handleTabChange("service")}
                    selected={activeItem === "Services"}
                    className={`${
                      activeTab === "service"
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                  >
                    <ListItemIcon className="list-item-icone">
                      <Archive />
                    </ListItemIcon>
                    <ListItemText
                      className="list-item-text"
                      primary={t("sidebar.services")}
                    />
                  </ListItem>
                  <ListItem
                    button
                    onClick={() => handleTabChange("maps")}
                    selected={activeItem === "Map"}
                    className={`${
                      activeTab === "maps"
                        ? "active-tab-selected"
                        : "not-active-tab-selected"
                    }`}
                    sx={{
                      "&.Mui-selected": {
                        backgroundColor: "#e2e8f0",
                        color: "#090909",
                      },
                    }}
                  >
                    <ListItemIcon className="list-item-icone">
                      <MapPinned />
                    </ListItemIcon>
                    <ListItemText
                      className="list-item-text"
                      primary={t("sidebar.map")}
                    />
                  </ListItem>
                </List>
              </>
            )}
          </span>
        </Drawer>
        {isSmallScreen && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              position: "fixed",
              top: { xs: 12, md: 16 },
              left: 16,
              zIndex: 1300,
              minWidth: 50,
            }}
          >
            <IconButton
              // edge="start"
              // color="inherit"
              // aria-label="menu"
              onClick={() => toggleDrawer()}
              sx={{ paddingBottom: "1px" }}
              // sx={{ position: "fixed", top: 16, left: 16, zIndex: 1300 }}
            >
              <LayoutGrid width={25} height={25} />
            </IconButton>
            <Box
              component="span"
              sx={{
                fontSize: { xs: "8px", sm: "8px", md: "10px" },
                lineHeight: "16px",
              }}
            >
              {t("sidebar.AdType")}
            </Box>
          </Box>
        )}
      </div>
    </>
  );
};

export default SidebarUser;
