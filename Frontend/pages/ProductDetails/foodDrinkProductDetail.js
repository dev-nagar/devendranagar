import React, { useRef, useState, useEffect } from "react";
import { GoDotFill } from "react-icons/go";
import ProductService from "./ProductServices/Product_Services";
import Media from "./Media/media";
import Event from "./Event/Event";
import { FaPhone, FaRegEnvelope } from "react-icons/fa";
import Avis from "./Avis/Avis";
import AboutPage from "./APropos/AboutPage";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductMedia } from "@/store/productMedia/action";
import {
  CircularProgress,
  Alert,
  IconButton,
  Card,
  CardHeader,
  Container,
} from "@mui/material";
import { fetcheEvent } from "@/store/event/action";
import { fetchFeedback } from "@/store/feedback/action";
import { fetchAbout } from "@/store/about/action";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Button,
  Modal,
  Box,
  style,
  Typography,
  Tabs,
  Tab,
} from "@mui/material";
import { fetchProductService } from "@/store/productServices/action";
import { fetchCompanyDetail } from "@/store/companyDetails/action";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import { companyFollow } from "@/store/companyFollow/action";
import { toast } from "react-toastify";
// import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import PageHead from "@/components/layout/PageHead";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import { Phone, Share } from "lucide-react";
import Skeleton from "@mui/material/Skeleton";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HomeIcon from "@mui/icons-material/Home";
import FavoriteDialog from "../commanView/favourite";
import ReelShareDialog from "../Tabbing/Videos/reelShareDialog";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Component Error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          {i18next.t("categoryVideo.failedToLoad")}
        </div>
      );
    }
    return this.props.children;
  }
}
const FoodDrinkProductDetail = () => {
  const userdetails = JSON.parse(localStorage.getItem("Authuserdetails"));
  const { t } = useTranslation();
  const [selectedTab, setSelectedTab] = useState("Products");
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const companyId = searchParams.get("companyId");
  const categorySlugs = searchParams.get("categorySlugs");
  const subCategoryslugs = searchParams.get("subCategoryslugs");
  // const [selectedCategory, setSelectedCategory] = useState(categorySlugs || "");
  const [selectedCategory, setSelectedCategory] = useState(
    categorySlugs === "travel" ? subCategoryslugs : categorySlugs || ""
  );
  const [openShare, setOpenShare] = useState(false);
  const [selectedReels, setSelectedReels] = useState([]);
  const [selectedData, setSelectedData] = useState();
  const storeID = searchParams.get("storeID");
  const [follow, setFollow] = useState();
  const [openFavorite, setOpenFavorite] = useState(false);
  const [selectedReel, setSelectedReel] = useState();
  const [folderResponse, setFolderResponse] = useState();
  const [cruiseProductServiceFilter, setCruiseProductServiceFilter] = useState({
    destination: "",
    port: "",
    checkin_date: null,
  });
  const router = useRouter();
 
  const [comanyDetail, setComanyDetail] = useState({});
  const [productService, setProductService] = useState({});
  const [about, setAbout] = useState({});
  const [feedback, setFeedback] = useState({});
  const [event, setEvent] = useState({});
  const [productMedia, setProductMedia] = useState({});
  const [loadingSkeleton, serLoadingSkeleton] = useState(true);
  const [productServiceloading, serProductServiceloading] =
    useState(true);
  const [aboutLoading, setAboutLoading] = useState(true);
  const [feedbackLoading, setFeedbackLoading] = useState(true);
  const [eventLoading, setEventLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(true);
  const [openPhone, setOpenPhone] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleClickOpenPhone = () => {
    setOpenPhone(true);
  };
  const handleClosePhone = () => {
    setOpenPhone(false);
  };

  useEffect(() => {
    if (companyId || cruiseProductServiceFilter) {
      getCompanyDetail();
      getProductServiceDetail();
      setCruiseProductServiceFilter("");
      getProductMediaDetail();
      getEventDetail();
      getFeedbackDetail();
      getAboutDetail();
    
    } else {
      ("companyId not found");
    }
  }, [
    companyId,
    categorySlugs,
    subCategoryslugs,
    cruiseProductServiceFilter,
  ]);
  const getCompanyDetail = () => {
    dispatch(
      fetchCompanyDetail({ companyId }, (response, error) => {
        if (response?.status === true) {
          setComanyDetail(response?.data);
          serLoadingSkeleton(false);
        } else {
          serLoadingSkeleton(false);
          setComanyDetail({});
        }
      })
    );
  };
  const getProductServiceDetail = () => {
    const servicePayload = {
      categorySlug: categorySlugs,
      subcategorySlug: subCategoryslugs || "",
    };
    dispatch(
      fetchProductService({ companyId, servicePayload }, (response, error) => {
        if (response?.status === true) {
          setProductService(response?.data);
          serProductServiceloading(false);
        } else {
          serProductServiceloading(false);
          setProductService({});
        }
      })
    );
  };
  const getAboutDetail = () => {
    dispatch(
      fetchAbout({ companyId }, (response, error) => {
        if (response?.status === true) {
          setAbout(response?.data);
          setAboutLoading(false);
        } else {
          setAbout({});
          setAboutLoading(false);
        }
      })
    );
  };
  const getFeedbackDetail = () => {
    dispatch(
      fetchFeedback({ companyId }, (response, error) => {
        if (response?.status === true) {
          setFeedback(response?.data);
          setFeedbackLoading(false);
        } else {
          setFeedback({});
          setFeedbackLoading(false);
        }
      })
    );
  };
  const getEventDetail = () => {
    dispatch(
      fetcheEvent({ companyId }, (response, error) => {
        if (response?.status === true) {
          setEvent(response);
          setEventLoading(false);
        } else {
          setEvent({});
          setEventLoading(false);
        }
      })
    );
  };
  const getProductMediaDetail = () => {
    dispatch(
      fetchProductMedia({ companyId }, (response, error) => {
        if (response?.status === true) {
          setProductMedia(response);
          setProductLoading(false);
        } else {
          setProductMedia({});
          setProductLoading(false);
        }
      })
    );
  };
  
  useEffect(() => {
    if (companyId && follow !== undefined) {
      dispatch(fetchCompanyDetail(companyId));
    }
    if (folderResponse?.status) {
      setComanyDetail((prev) => ({
        ...prev,
        is_saved: folderResponse?.is_saved,
        folder_id:
          folderResponse?.data?.saved_product?.folder || prev.folder_id,
      }));
    }
  }, [follow, folderResponse]);

  const handleReelsNavigation = () => {
    router.push("/reels");
  };
  const tabsConfig = {
    [t("categoryVideo.products")]: {
      component: () => {
        if (productServiceloading) {
          return (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: { xs: 200, sm: 250, md: 300 },
              }}
            >
              <CircularProgress size={40} sx={{ color: "#00C29B" }} />
            </Box>
          );
        }
        return productService?.items?.length > 0 ? (
          <ProductService
            productData={productService?.items}
            loading={productServiceloading}
            setCruiseProductServiceFilter={setCruiseProductServiceFilter}
          />
        ) : (
          <Box sx={{ pb: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: { xs: 200, sm: 250 },
              }}
            >
              <Box
                component="img"
                src="/product&service1.jpeg"
                alt="Product and Service"
                sx={{
                  height: "100%",
                  width: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <Button
                onClick={handleReelsNavigation}
                sx={{
                  px: 6,
                  py: 1,
                  bgcolor: "#00C29B",
                  color: "white",
                  borderRadius: "10px",
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "#009a7e",
                  },
                }}
              >
                {t("buttons.back")}
              </Button>
            </Box>
          </Box>
        );
      },
      loading: productServiceloading,
    },

    [t("categoryVideo.media")]: {
      component: () =>
        productMedia?.media?.length > 0 ? (
          <Media
            reelsData={productMedia?.media}
            loading={productLoading}
            style
          />
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: { xs: 250, sm: 300, md: 400 },
            }}
          >
            <Box
              component="img"
              src="/media.jpeg"
              alt="Media"
              sx={{
                height: "100%",
                width: "100%",
                objectFit: "contain",
              }}
            />
          </Box>
        ),
      loading: productLoading,
    },

    [t("categoryVideo.events")]: {
      component: () =>
        event?.store_events?.length > 0 ? (
          <Event eventData={event} loading={eventLoading} />
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: { xs: 250, sm: 300, md: 400 },
            }}
          >
            <Box
              component="img"
              src="/event.jpeg"
              alt="Events"
              sx={{
                height: "100%",
                width: "100%",
                objectFit: "contain",
              }}
            />
          </Box>
        ),
      loading: eventLoading,
    },

    [t("categoryVideo.reviews")]: {
      component: () =>
        feedback?.reviews?.length > 0 ? (
          <Avis
            feedbackData={feedback}
            loading={feedbackLoading}
            companyId={companyId}
          />
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              height: { xs: 100, sm: 150, md: 200 },
            }}
          >
            {t("categoryVideo.noData")}
          </Box>
        ),
      loading: feedbackLoading,
    },

    [t("categoryVideo.about")]: {
      component: () =>
        about && about ? (
          <AboutPage aboutData={about} loading={aboutLoading} />
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              height: { xs: 100, sm: 150, md: 200 },
            }}
          >
            {t("categoryVideo.noData")}
          </Box>
        ),
      loading: aboutLoading,
    },
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => {
      if (i < rating) {
        return <BsStarFill className="text-warning" key={i} />;
      }
      return (
        <span key={i} style={{ display: "none" }}>
          ★
        </span>
      );
    });
  };

  const handleFollow = () => {
    if (!userdetails?.user) {
      toast.error("Please login first to follow users!");
      return;
    }
    const payload = {
      companyId: comanyDetail?.companyID,
    };
    dispatch(
      companyFollow(payload, (response, error) => {
        if (response?.status === true) {
          toast.success(response.message);
          setFollow(response);
        } else {
          toast.error(response?.message);
        }
      })
    );
  };

  const formatTo12Hour = (time) => {
    if (!time) return "";

    // If API already gives "01:00 PM", just return
    if (
      time.toLowerCase().includes("am") ||
      time.toLowerCase().includes("pm")
    ) {
      return time;
    }

    // Otherwise, convert "HH:mm:ss" -> "hh:mm AM/PM"
    const [hours, minutes] = time.split(":");
    let h = parseInt(hours, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minutes} ${ampm}`;
  };

  const handleHome = () => {
    router.push("/reels");
  };
  const handleCopy = () => {
    if (!userdetails?.user) {
      toast.error("Please login first to share content!");
      return;
    }
    setSelectedData(comanyDetailStore);
    setSelectedReels(comanyDetailStore?.comanyDetail?.data?.storeID);
    setOpenShare(true);
  };

  const handleCategoryClick = (category) => {
    if (category?.slug === "travel") {
      router.push(
        `/ProductDetails?companyId=${encodeURIComponent(
          category?.store_id
        )}&categorySlugs=${encodeURIComponent(
          category?.slug
        )}&subCategoryslugs=${encodeURIComponent(category?.subcategory_slug)}`
      );
    } else {
      router.push(
        `/ProductDetails?companyId=${encodeURIComponent(
          category?.store_id
        )}&categorySlugs=${encodeURIComponent(category?.slug)}`,
        undefined,
        { shallow: false }
      );
    }
  };

  const handleSelectHeart = async (storeID) => {
    if (!userdetails?.user) {
      toast.error("Please login first to add favorites!");
      return;
    }
    setSelectedReel(storeID);
    setOpenFavorite(true);
  };

  const handleMessageClick = () => {
    if (!userdetails?.user) {
      toast.error("Please login first to access your messages!");
      return;
    }
    router.push("/UserProfile/MessageBox");
  };
  const handleRedirectMap = () => {
    const lat = comanyDetail?.manual_address?.lat;
    const lng = comanyDetail?.manual_address?.lang;

    if (lat && lng) {
      window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
    } else {
      console.warn("Latitude or Longitude not available");
    }
  };
  return (
    <>
      <PageHead headTitle={"Product Details"} />
      <Container
        fluid
        sx={{
          p: { xs: "0.8rem", sm: "1rem", md: "1rem", lg: "1rem" },
        }}
      >
        {/* Breadcrumb Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: { xs: 1, sm: 1.5, md: 2 },
            mb: { xs: 1, sm: 1.5, md: 2 },
          }}
        >
          <Breadcrumbs
            separator={
              <ChevronRightIcon fontSize="small" sx={{ color: "#00C29B" }} />
            }
            aria-label="breadcrumb"
          >
            <Typography
              onClick={handleHome}
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: 600,
                color: "#00C29B",
                cursor: "pointer",
              }}
            >
              <HomeIcon
                sx={{
                  mr: { xs: 0.2, sm: 0.4, md: 0.4 },
                  fontSize: { xs: "16px", sm: "18px", md: "20px" },
                  color: "#00C29B",
                }}
              />
              {t("singleCategory.home")}
            </Typography>
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: 600,
                color: "#00C29B",
                cursor: "pointer",
              }}
            >
              {comanyDetail?.categories?.find(
                (cat) => cat.slug === categorySlugs
              )?.name || " "}
            </Typography>
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: 600,
                color: "#00C29B",
                cursor: "pointer",
              }}
            >
              {comanyDetail?.manual_address?.country
                ? comanyDetail?.manual_address.country
                : " "}
            </Typography>
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: 600,
                color: "#00C29B",
                cursor: "pointer",
              }}
            >
              {comanyDetail?.manual_address?.city
                ? comanyDetail?.manual_address.city
                : " "}
            </Typography>
          </Breadcrumbs>
        </Box>
        {/* Image + Icons Section */}
        <Box className="food-drink-reel-detail">
          <Box
            sx={{
              width: "100%",
              height: "300px", // fixed height for container
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
              // Responsive breakpoints
              "@media (max-width: 992px)": {
                height: "300px",
              },
              "@media (max-width: 768px)": {
                height: "250px",
              },
              "@media (max-width: 576px)": {
                height: "200px",
              },
            }}
          >
            {comanyDetail?.coverPhotos?.length > 0 && !imgError ? (
              <Box
                component="img"
                src={comanyDetail?.coverPhotos[0]}
                alt={comanyDetail?.companyName || "Company Cover"}
                onError={() => setImgError(true)}
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            ) : (
              <Card
                sx={{
                  width: "100%",
                  height: "100%",
                  bgcolor: "background.default",
                  boxShadow: "none",
                }}
              >
                <Skeleton
                  variant="rectangular"
                  height="100%"
                  sx={{ borderRadius: "12px" }}
                />
              </Card>
            )}
            {/* Favorite Button */}
            <IconButton
              sx={{
                position: "absolute",
                top: "12px",
                right: "60px",
                backgroundColor: "#ffffff",
                "&:hover": { backgroundColor: "#ffffff" },
                height: { xs: "36px", md: "40px" },
                width: { xs: "36px", md: "40px" },
                boxShadow: 2,
              }}
              onClick={() => handleSelectHeart(comanyDetail?.storeID)}
            >
              {comanyDetail?.is_saved == true ? (
                <FavoriteIcon sx={{ fill: "#d4111e" }} />
              ) : (
                <FavoriteBorderIcon sx={{ color: "#000000" }} />
              )}
            </IconButton>
            {/* More Button */}
            <IconButton
              sx={{
                position: "absolute",
                top: "12px",
                right: "12px",
                backgroundColor: "#ffffff",
                "&:hover": { backgroundColor: "#ffffff" },
                height: { xs: "36px", md: "40px" },
                width: { xs: "36px", md: "40px" },
                boxShadow: 2,
              }}
              onClick={handleCopy}
            >
              <Share />
            </IconButton>
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "10px",
                right: "10px",
                zIndex: 1,
                textAlign: "center",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1,

                overflowX: "auto",
                whiteSpace: "nowrap",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              {Array.isArray(comanyDetail?.categories) &&
                comanyDetail.categories.map((category, index) => {
                  const isTravel = category.slug === "travel";
                  const isSelected =
                    selectedCategory ===
                    (isTravel ? category?.subcategory_slug : category?.slug);

                  return (
                    <Button
                      key={index}
                      onClick={() => handleCategoryClick(category)}
                      sx={{
                        textTransform: "none",
                        borderRadius: "10px",
                        fontSize: { xs: "13px", md: "14px" },
                        minWidth: "auto",
                        px: { xs: 1, md: 2 },
                        boxShadow: "none",
                        backgroundColor: isSelected ? "#00C29B" : "white",
                        color: isSelected ? "white" : "black",
                        border: isSelected
                          ? "1px solid #00C29B"
                          : "1px solid #ddd",
                      }}
                    >
                      {category?.name}
                    </Button>
                  );
                })}
            </Box>
          </Box>
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: { xs: 1.5, sm: 2 },
                mt: { xs: 1.5, sm: 2 },
              }}
            >
              {/* Left Section: Logo + Name + Rating */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: 1, sm: 1.5 },
                }}
              >
                {/* Profile Logo */}
                {loadingSkeleton ? (
                  <Skeleton variant="circular" width={56} height={56} />
                ) : (
                  <Box
                    component="img"
                    src={comanyDetail?.profilePhoto || "/dummyImage.png"}
                    alt={comanyDetail?.companyName}
                    sx={{
                      width: { xs: 45, sm: 45, md: 48, lg: 56 },
                      height: { xs: 45, sm: 45, md: 48, lg: 56 },
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                )}

                {/* Company Info */}
                <Box>
                  {loadingSkeleton ? (
                    <>
                      <Skeleton width={140} height={22} />
                      <Skeleton width={100} height={18} />
                    </>
                  ) : (
                    <>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: "16px",
                          lineHeight: 1.2,
                        }}
                      >
                        {comanyDetail?.companyName}
                      </Typography>

                      {/* Rating */}
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <Typography
                          sx={{ fontSize: "13px", color: "text.secondary" }}
                        >
                          {comanyDetail?.average_rating}
                        </Typography>
                        {renderStars(comanyDetail?.average_rating)}
                        <Typography
                          sx={{ fontSize: "13px", color: "text.secondary" }}
                        >
                          ({comanyDetail?.total_ratings})
                        </Typography>
                      </Box>
                    </>
                  )}
                </Box>
              </Box>

              {/* Right Section: Buttons & Status */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: 1, sm: 1.5, md: 1.5, lg: 2 },
                  flexWrap: "wrap",
                }}
              >
                {loadingSkeleton ? (
                  <>
                    <Skeleton variant="rounded" width={80} height={30} />
                    <Skeleton variant="rounded" width={140} height={30} />
                    <Skeleton variant="rounded" width={100} height={30} />
                    {/* <Skeleton variant="circular" width={35} height={35} />
                    <Skeleton variant="circular" width={35} height={35} /> */}
                    <Skeleton variant="rounded" width={70} height={30} />
                    <Skeleton variant="rounded" width={70} height={30} />
                  </>
                ) : (
                  <>
                    {/* Distance */}
                    <Button
                      variant="outlined"
                      sx={{
                        textTransform: "none",
                        borderRadius: "10px",
                        fontSize: "13px",
                        minWidth: "100px",
                        height: "30px",
                        px: 1.5,
                        color: "#333",
                        border: "1px solid #00C29B",
                      }}
                      onClick={handleRedirectMap}
                    >
                      {Math.round(comanyDetail?.distance_km * 10) / 10} km
                    </Button>

                    {/* Status */}
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                    >
                      <Box
                        component={GoDotFill}
                        sx={{
                          fontSize: { xs: 18, md: 20 },
                          color: (() => {
                            const status =
                              comanyDetail?.companystatus?.toLowerCase();
                            if (
                              status === "closed" ||
                              status === "opening soon"
                            )
                              return "#FF0004";
                            if (status === "closing soon" || status === "open")
                              return "#3CB14F";
                            return "#FF0004";
                          })(),
                        }}
                      />

                      {/* <Typography sx={{ fontSize: "13px", color: "text.secondary" }}>

                      <Typography
                        sx={{ fontSize: "13px", color: "text.secondary" }}
                      >

                        {(() => {
                          const status =
                            comanyDetail?.companystatus?.toLowerCase();
                          const time =
                            comanyDetail?.time ||
                            "00:00:00";
                          if (status === "closed")
                            return `Closed ${formatTo12Hour(time)}`;
                          if (status === "opening soon")
                            return `Opening soon at ${formatTo12Hour(time)}`;
                          if (status === "closing soon")
                            return `Closing soon at ${formatTo12Hour(time)}`;
                          if (status === "open")
                            return `Open at ${formatTo12Hour(time)}`;
                          return `Closed ${formatTo12Hour(time)}`;
                        })()}
                      </Typography> */}
                      <Typography
                        sx={{ fontSize: "13px", color: "text.secondary" }}
                      >
                        {(() => {
                          const status =
                            comanyDetail?.companystatus?.toLowerCase();
                          const time = comanyDetail?.time;

                          if (status === "closed")
                            return `${t(
                              "categoryVideo.closed"
                            )} ${formatTo12Hour(time)}`;
                          if (status === "opening soon")
                            return `${t(
                              "categoryVideo.openingSoon"
                            )} ${formatTo12Hour(time)}`;
                          if (status === "closing soon")
                            return `${t(
                              "categoryVideo.closingSoon"
                            )} ${formatTo12Hour(time)}`;
                          if (status === "open")
                            return `${t(
                              "categoryVideo.openAt"
                            )} ${formatTo12Hour(time)}`;
                          return `${t("categoryVideo.closed")} ${formatTo12Hour(
                            time
                          )}`;
                        })()}
                      </Typography>
                    </Box>

                    {/* Follow */}
                    <Button
                      onClick={handleFollow}
                      variant="outlined"
                      sx={{
                        textTransform: "none",
                        borderRadius: "10px",
                        fontSize: "13px",
                        minWidth: "100px",
                        height: "30px",
                        px: 2,
                        color: "#333",
                        border: "1px solid #00C29B",
                      }}
                    >
                      {comanyDetail?.is_follow
                        ? t("categoryVideo.followed")
                        : t("reservar.follow")}
                    </Button>

                    {/* Phone */}
                    <Button
                      variant="outlined"
                      onClick={handleClickOpenPhone}
                      sx={{
                        borderRadius: "10px",
                        minWidth: "80px",
                        height: "30px",
                        px: 0,
                        color: "#333",
                        border: "1px solid #00C29B",
                      }}
                    >
                      <FaPhone />
                    </Button>

                    {/* Chat */}
                    <Button
                      variant="outlined"
                      sx={{
                        borderRadius: "10px",
                        minWidth: "80px",
                        height: "30px",
                        px: 0,
                        color: "#333",
                        border: "1px solid #00C29B",
                      }}
                      onClick={handleMessageClick}
                    >
                      <FaRegEnvelope />
                    </Button>
                  </>
                )}
              </Box>
            </Box>
          </Box>

          <Box sx={{ pt: 1.5 }}>
            <Tabs
              value={selectedTab}
              onChange={(e, newValue) => setSelectedTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              aria-label=" tabs"
              sx={{
                "& .MuiTab-root": {
                  fontSize: {
                    xs: "14px",
                    sm: "15px",
                    md: "16px",
                  },
                  textTransform: "none",
                  padding: "0px 2px",
                  marginRight: {
                    xs: "15px",
                    sm: "30px",
                    md: "30px",
                    xl: "30px",
                  },
                  color: "black",
                  minWidth: "auto",
                },
                "& .Mui-selected": {
                  color: "#00C29B !important",
                  fontWeight: "bold",
                  borderBottom: "3px solid #00C29B",
                },
                "& .MuiTabs-indicator": {
                  display: "none",
                },
              }}
            >
              {Object.keys(tabsConfig).map((tab) => (
                <Tab key={tab} value={tab} label={tab} />
              ))}
            </Tabs>
          </Box>
          <Box sx={{ marginTop: "10px" }}>
            <ErrorBoundary>
              {tabsConfig[selectedTab]?.loading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "300px",
                  }}
                >
                  <CircularProgress size={40} sx={{ color: "#00C29B" }} />
                </Box>
              ) : (
                tabsConfig[selectedTab]?.component()
              )}
            </ErrorBoundary>
          </Box>
        </Box>
      </Container>

      <Dialog
        open={openPhone}
        onClose={handleClosePhone}
        className="comman-css-popoup"
      >
        <DialogTitle id="alert-dialog-title">
          <Typography variant="h6">{t("categoryVideo.contactInfo")}</Typography>
          <IconButton
            aria-label="close"
            onClick={handleClosePhone}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            <Phone style={{ marginRight: "10px" }} />
            <span>{comanyDetail?.phoneNumber} </span>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClosePhone}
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
              mb: 1,
            }}
          >
            {t("buttons.cancel")}
          </Button>
        </DialogActions>
      </Dialog>
      <FavoriteDialog
        openFavorite={openFavorite}
        handleCloseFavorite={() => setOpenFavorite(false)}
        type="establishment"
        selectedReel={selectedReel}
        setFolderResponse={setFolderResponse}
      />
      <ReelShareDialog
        open={openShare}
        onClose={() => setOpenShare(false)}
        selectedReels={selectedReels}
        reelData={selectedData}
        setSelectedReels={setSelectedReels}
        type="establishment"
      />
    </>
  );
};

export default FoodDrinkProductDetail;
