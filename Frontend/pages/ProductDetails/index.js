import React, { useRef, useState, useEffect } from "react";
import { GoDotFill } from "react-icons/go";
import { CiCircleChevUp } from "react-icons/ci";
import { CiCircleChevDown } from "react-icons/ci";
import { GoMute } from "react-icons/go";
import { GoUnmute } from "react-icons/go";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa";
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
  CardContent,
  Tabs,
  Tab,
  Container,
} from "@mui/material";
import { fetcheEvent } from "@/store/event/action";
import { fetchFeedback } from "@/store/feedback/action";
import { fetchAbout } from "@/store/about/action";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Modal, Box, style, Typography } from "@mui/material";
import { fetchProductService } from "@/store/productServices/action";
import { fetchCompanyDetail } from "@/store/companyDetails/action";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import { companyFollow } from "@/store/companyFollow/action";
import { toast } from "react-toastify";
import "react-loading-skeleton/dist/skeleton.css";
import PageHead from "@/components/layout/PageHead";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import { MapPin, Phone, Share } from "lucide-react";
import Skeleton from "@mui/material/Skeleton";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteDialog from "../commanView/favourite";
import ReelShareDialog from "../Tabbing/Videos/reelShareDialog";
import { useTranslation } from "react-i18next";
import { t } from "i18next";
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
const ProductDetail = () => {
  const { t } = useTranslation();
  const videoRef = useRef(null);
  const progressRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showPauseIcon, setShowPauseIcon] = useState(false);
  const userdetails = JSON.parse(localStorage.getItem("Authuserdetails"));
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const companyId = searchParams.get("companyId");
  const categorySlugs = searchParams.get("categorySlugs");
  const subCategoryslugs = searchParams.get("subCategoryslugs");
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [selectedTab, setSelectedTab] = useState(
    categorySlugs === "product_purchase" ? "Products" : "Services"
  );
  const [follow, setFollow] = useState();
  // const [selectedCategory, setSelectedCategory] = useState(categorySlugs || "");
  const [selectedCategory, setSelectedCategory] = useState(
    categorySlugs === "travel" ? subCategoryslugs : categorySlugs || ""
  );
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [openPhone, setOpenPhone] = useState(false);
  const [loading, setLoading] = useState(true);
  const [videosStoreForSlide, setVideoList] = useState([]);
  const [openFavorite, setOpenFavorite] = useState(false);
  const [selectedReel, setSelectedReel] = useState();
  const [folderResponse, setFolderResponse] = useState();
  const [openShare, setOpenShare] = useState(false);
  const [selectedReels, setSelectedReels] = useState([]);
  const [selectedData, setSelectedData] = useState();

  const [cruiseProductServiceFilter, setCruiseProductServiceFilter] = useState({
    destination: "",
    port: "",
    checkin_date: null,
  });

  // const {
  //   comanyDetail,
  //   loading: companyDetailLoading,
  //   error: companyDetailError,
  // } = useSelector((state) => state.comanyDetail);

  const [comanyDetailData, setComanyDetailData] = useState({});
  const [productService, setProductService] = useState({});
  const [about, setAbout] = useState({});
  const [feedback, setFeedback] = useState({});
  const [event, setEvent] = useState({});
  const [productMedia, setProductMedia] = useState({});

  const [loadingSkeleton, serLoadingSkeleton] = useState(true);
  const [productServiceloading, serProductServiceloading] = useState(true);

  const [aboutLoading, setAboutLoading] = useState(true);
  const [feedbackLoading, setFeedbackLoading] = useState(true);
  const [eventLoading, setEventLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (companyId || cruiseProductServiceFilter) {
      setIsInitialLoading(true);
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
  }, [companyId, categorySlugs, subCategoryslugs, cruiseProductServiceFilter]);

  useEffect(() => {
    if (companyId && follow !== undefined) {
      getCompanyDetail();
    }
    if (folderResponse?.status) {
      setComanyDetailData((prev) => ({
        ...prev,
        is_saved: folderResponse?.is_saved,
        folder_id:
          folderResponse?.data?.saved_product?.folder || prev.folder_id,
      }));
    }
  }, [follow, folderResponse]);

  const getCompanyDetail = () => {
    dispatch(
      fetchCompanyDetail({ companyId }, (response, error) => {
        if (response?.status === true) {
          setComanyDetailData(response?.data);
          serLoadingSkeleton(false);
        } else {
          serLoadingSkeleton(false);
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
          //toast.error(response.message || "Failed to create folder");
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
  const handleReelsNavigation = () => {
    router.push("/reels");
  };

  const handleProgress = () => {
    const video = videoRef.current;
    const percentage = (video.currentTime / video.duration) * 100;
    setProgress(percentage);
  };

  const handleProgressClick = (e) => {
    const video = videoRef.current;
    const rect = progressRef.current.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    const newTime = clickPosition * video?.duration;
    video.currentTime = newTime;
  };

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
      setShowPauseIcon(false);
    } else {
      video.pause();
      setIsPlaying(false);
      setShowPauseIcon(true);
    }
  };

  useEffect(() => {
    const filteredVideos =
      productMedia?.media?.filter((item) => item?.media_type === "reel") || [];
    setVideoList(filteredVideos);
    setCurrentVideoIndex(0);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [productMedia]);

  const handleNextVideo = () => {
    if (videosStoreForSlide.length > 0) {
      setCurrentVideoIndex((prevIndex) =>
        prevIndex < videosStoreForSlide.length - 1 ? prevIndex + 1 : 0
      );
    }
  };

  const handlePreviousVideo = () => {
    if (videosStoreForSlide.length > 0) {
      setCurrentVideoIndex((prevIndex) =>
        prevIndex > 0 ? prevIndex - 1 : videosStoreForSlide.length - 1
      );
    }
  };

  const handleVideoEnded = () => {
    handleNextVideo();
  };

  const renderStars = (rating) => {
    const numericRating = parseFloat(rating) || 0;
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
      companyId: comanyDetailData?.companyID,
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

  const handleCategoryClick = (category) => {
    setComanyDetailData({});
    if (category?.slug === "food_drink") {
      router.push(
        `/ProductDetails/foodDrinkProductDetail?companyId=${encodeURIComponent(
          category.store_id
        )}&categorySlugs=${encodeURIComponent(category?.slug)}`
      );
    } else if (category?.slug === "travel") {
      router.push(
        `/ProductDetails?companyId=${encodeURIComponent(
          category?.store_id
        )}&categorySlugs=${encodeURIComponent(
          category?.slug
        )}&subCategoryslugs=${encodeURIComponent(category?.subcategory_slug)}`
      );
    } else {
      // setSelectedCategory(category?.slug);
      router.push(
        `/ProductDetails?companyId=${encodeURIComponent(
          category?.store_id
        )}&categorySlugs=${encodeURIComponent(category?.slug)}`,
        undefined,
        { shallow: false }
      );
    }
  };
  const handleClickOpenPhone = () => {
    setOpenPhone(true);
  };

  const handleClosePhone = () => {
    setOpenPhone(false);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const tabsConfig = {
    [categorySlugs === "product_purchase"
      ? t("categoryVideo.products")
      : t("categoryVideo.services")]: {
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
  const handleCopy = () => {
    if (!userdetails?.user) {
      toast.error("Please login first to share content!");
      return;
    }
    setSelectedData(comanyDetail);
    setSelectedReels(comanyDetail?.data?.storeID);
    setOpenShare(true);
  };
  const handleSelectHeart = async (comanyDetailData) => {
    if (!userdetails?.user) {
      toast.error("Please login first to add favorites!");
      return;
    }
    setSelectedReel(comanyDetailData?.storeID);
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
    const lat = comanyDetailData?.manual_address?.lat;
    const lng = comanyDetailData?.manual_address?.lang;
    if (lat && lng) {
      window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
    } else {
      console.warn("Latitude or Longitude not available");
    }
  };
  return (
    <>
      <PageHead headTitle={"Product Details"} />
      {/* <div className="delivery-main-container"> */}
      <div
        fluid
        sx={{
          p: { xs: "0.8rem", sm: "1rem", md: "1rem", lg: "1rem" },
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", md: "30%" },
            height: { xs: "60%", md: "100%" },
            overflow: "hidden",
            position: { xs: "relative", md: "fixed" },
            top: { md: 0 },
            left: { md: 0 },

            zIndex: 10,
            "& video": {
              width: "100%",
              height: { xs: "400px", md: "100%" },
              objectFit: "cover",
              outline: "none",
              backgroundColor: "transparent",
              borderRadius: { xs: "10px", md: "0" },
            },
          }}
        >
          {/* --- VIDEO --- */}
          {videosStoreForSlide.length > 0 ? (
            <video
              ref={videoRef}
              src={
                videosStoreForSlide[currentVideoIndex]?.company_data
                  ?.store_reels?.video
              }
              type="video/mp4"
              autoPlay
              muted={isMuted}
              loop={videosStoreForSlide.length === 1}
              onEnded={
                videosStoreForSlide.length > 1 ? handleVideoEnded : undefined
              }
              onTimeUpdate={handleProgress}
              onClick={handleVideoClick}
            />
          ) : (
            <Card
              sx={{
                width: "100%",
                bgcolor: "background.default",
                boxShadow: "none",
                height: "100%",
                // marginTop: "40px",
                // marginLeft:"-3px"
              }}
            >
              <CardHeader
                avatar={<Skeleton variant="circular" width={60} height={60} />}
                title={
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "1rem", width: "100%" }}
                  />
                }
                subheader={
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "0.9rem", width: "80%" }}
                  />
                }
                sx={{ marginTop: 0, padding: "8px" }}
              />
              <Skeleton
                variant="rectangular"
                sx={{
                  mx: 0,
                  borderRadius: 1,
                  marginTop: 0,
                  height: "79vh",
                }}
              />
              <CardContent sx={{ paddingBottom: "0px", padding: "10px" }}>
                <Skeleton
                  variant="text"
                  sx={{ fontSize: "2rem", width: "100%" }}
                />
                <Skeleton
                  variant="text"
                  sx={{ fontSize: "2rem", width: "80%" }}
                />
              </CardContent>
            </Card>
          )}

          {/* --- PLAY ICON --- */}
          {!isPlaying && (
            <Box
              onClick={handleVideoClick}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                cursor: "pointer",
              }}
            >
              <FaPlay className="play-icon" />
            </Box>
          )}

          {/* --- PAUSE ICON --- */}
          {showPauseIcon && (
            <Box
              onClick={handleVideoClick}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                cursor: "pointer",
              }}
            >
              <FaPause className="pause-icon" />
            </Box>
          )}

          {/* --- MUTE BUTTON --- */}
          <IconButton
            onClick={toggleMute}
            sx={{
              position: "absolute",
              bottom: 20,
              right: 10,
              color: "white",
              bgcolor: "rgba(0,0,0,0.4)",
              "&:hover": { bgcolor: "rgba(0,0,0,0.6)" },
            }}
          >
            {isMuted ? <GoMute /> : <GoUnmute />}
          </IconButton>

          {/* --- PROGRESS BAR --- */}
          <Box
            onClick={handleProgressClick}
            ref={progressRef}
            sx={{
              position: "absolute",
              top: 20,
              left: 30,
              right: 30,
              height: "8px",
              bgcolor: "rgba(255,255,255,0.4)",
              borderRadius: "20px",
              cursor: "pointer",
              zIndex: 5,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: "100%",
                bgcolor: "white",
                borderRadius: "20px",
                transition: "width 0.2s ease",
                width: `${progress}%`,
              }}
            />
          </Box>

          {/* --- CLOSE BUTTON --- */}
          <Box
            sx={{
              position: "absolute",
              top: { xs: 45, sm: 50, md: 55, lg: 55 },
              right: 8,
            }}
          >
            <IconButton
              onClick={handleReelsNavigation}
              sx={{
                backgroundColor: "#ffffff",
                "&:hover": { backgroundColor: "#ffffff" },
                color: "#0000008a",
                height: { xs: "40px", sm: "44px", md: "48px" }, // responsive button size
                width: { xs: "40px", sm: "44px", md: "48px" },
              }}
            >
              <CloseIcon
                sx={{
                  fontSize: { xs: "20px", sm: "25px", md: "30px" }, // responsive font size
                }}
              />
            </IconButton>
          </Box>

          {/* --- HEADING WITH LOGO --- */}
          {comanyDetailData && (
            <Box
              sx={{
                position: "absolute",
                display: "flex",
                alignItems: "center",
                top: { xs: 45, sm: 50, md: 55, lg: 55 },
                left: 10,
                gap: "10px",
                zIndex: 1000,
              }}
            >
              <Box
                component="img"
                src={comanyDetailData?.profilePhoto || "/images/profile.jpg"}
                alt={comanyDetailData?.companyName || "Company Logo"}
                sx={{
                  width: { xs: 40, sm: 43, md: 45, lg: 48 },
                  height: { xs: 40, sm: 43, md: 45, lg: 48 },
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
              <Typography
                sx={{
                  color: "white",
                  fontSize: { xs: "16px", md: "18px" },
                  lineHeight: "25px",
                }}
              >
                {comanyDetailData?.companyName}
              </Typography>
            </Box>
          )}

          {/* --- UP / DOWN LOGOS --- */}
          <Box
            sx={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",
              color: "#fff",
              fontSize: { xs: "40px", md: "50px" },
              //opacity: 0.7,

              cursor: "pointer",
            }}
          >
            <CiCircleChevUp onClick={handlePreviousVideo} />
            <CiCircleChevDown onClick={handleNextVideo} />
          </Box>
        </Box>
        <Box
          className="reel-detail"
          sx={{
            width: { xs: "100%", md: "70%" },
            height: "auto",
            ml: { xs: 0, md: "30%" },
            // pt: { xs: 0, md: 0 },
            p: { xs: "10px", md: "20px" },
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "300px", // fixed height for container
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden",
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
            {comanyDetailData?.coverPhotos?.length > 0 && !imgError ? (
              <Box
                component="img"
                src={comanyDetailData?.coverPhotos[0]}
                alt={comanyDetailData?.companyName}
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
              onClick={() => handleSelectHeart(comanyDetailData)}
            >
              {comanyDetailData?.is_saved == true ||
              folderResponse == "true" ? (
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
                // width: "95%",
                overflowX: "auto",
                whiteSpace: "nowrap",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              {Array.isArray(comanyDetailData?.categories) &&
                comanyDetailData?.categories.map((category, index) => (
                  <>
                    {category.slug === "travel" ? (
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
                          backgroundColor:
                            selectedCategory === category?.subcategory_slug
                              ? "#00C29B"
                              : "white",
                          color:
                            selectedCategory === category?.subcategory_slug
                              ? "white"
                              : "black",
                          border:
                            selectedCategory === category?.subcategory_slug
                              ? "1px solid #00C29B"
                              : "1px solid #ddd",
                        }}
                      >
                        {category?.name}
                      </Button>
                    ) : (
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
                          backgroundColor:
                            selectedCategory === category?.slug
                              ? "#00C29B"
                              : "white",
                          color:
                            selectedCategory === category?.slug
                              ? "white"
                              : "black",
                          border:
                            selectedCategory === category?.slug
                              ? "1px solid #00C29B"
                              : "1px solid #ddd",
                        }}
                      >
                        {category?.name}
                      </Button>
                    )}
                  </>
                ))}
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
                <Box
                  component="img"
                  src={comanyDetailData?.profilePhoto || "/dummyImage.png"}
                  alt={comanyDetailData?.companyName}
                  sx={{
                    width: { xs: 45, sm: 45, md: 48, lg: 56 },
                    height: { xs: 45, sm: 45, md: 48, lg: 56 },
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />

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
                    {comanyDetailData?.companyName}
                  </Typography>

                  {/* Rating */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Typography
                      sx={{ fontSize: "13px", color: "text.secondary" }}
                    >
                      {comanyDetailData?.average_rating}
                    </Typography>
                    {renderStars(comanyDetailData?.average_rating)}
                    <Typography
                      sx={{ fontSize: "13px", color: "text.secondary" }}
                    >
                      ({comanyDetailData?.total_ratings})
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
                  {Math.round(comanyDetailData?.distance_km * 10) / 10} km
                </Button>
                {/* Status */}

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Box
                    component={GoDotFill}
                    sx={{
                      fontSize: { xs: 18, md: 20 },
                      color: (() => {
                        const status =
                          comanyDetailData?.companystatus?.toLowerCase();
                        if (status === "closed" || status === "opening soon") {
                          return "#FF0004"; // red
                        }
                        if (status === "closing soon" || status === "open") {
                          return "#3CB14F"; // green
                        }
                        return "#FF0004"; // default red if no match
                      })(),
                    }}
                  />
                  <Typography
                    sx={{ fontSize: "13px", color: "text.secondary" }}
                  >
                    {(() => {
                      const status =
                        comanyDetailData?.companystatus?.toLowerCase();
                      const time = comanyDetailData?.time || "00:00:00";

                      if (status === "closed") {
                        return `${t("categoryVideo.closed")} ${formatTo12Hour(
                          time
                        )}`;
                      }
                      if (status === "opening soon") {
                        return `${t(
                          "categoryVideo.openingSoon"
                        )} ${formatTo12Hour(time)}`;
                      }
                      if (status === "closing soon") {
                        return `${t(
                          "categoryVideo.closingSoon"
                        )} ${formatTo12Hour(time)}`;
                      }
                      if (status === "open") {
                        return `${t("categoryVideo.openAt")} ${formatTo12Hour(
                          time
                        )}`;
                      }
                      return `${t("categoryVideo.closed")} ${formatTo12Hour(
                        time
                      )}`; // default fallback
                    })()}
                  </Typography>
                  {/* <Typography sx={{ fontSize: "13px", color: "text.secondary" }}>
                    {(() => {
                      const status = comanyDetail?.comanyDetailData?.companystatus?.toLowerCase();
                      const time = comanyDetail?.comanyDetailData?.time;

                      if (status === "closed") return `Closed ${formatTo12Hour(time)}`;
                      if (status === "opening soon") return `Opening soon at ${formatTo12Hour(time)}`;
                      if (status === "closing soon") return `Closing soon at ${formatTo12Hour(time)}`;
                      if (status === "open") return `Open at ${formatTo12Hour(time)}`;
                      return `Closed ${formatTo12Hour(time)}`;
                    })()}
                  </Typography> */}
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
                  {comanyDetailData?.is_follow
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
      </div>
      {/* </div> */}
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
            <span>{comanyDetailData?.phoneNumber} </span>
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

export default ProductDetail;
