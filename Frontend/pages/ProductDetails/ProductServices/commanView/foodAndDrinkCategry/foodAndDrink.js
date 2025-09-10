import React, { useRef, useState } from "react";
import { Add, LocationOn, Star } from "@mui/icons-material";
import { CiCircleChevUp, CiCircleChevDown } from "react-icons/ci";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { useRouter } from "next/navigation";
import {
  IconButton,
  Box,
  Button,
  CircularProgress,
  Alert,
  Card,
  CardHeader,
  CardContent,
  Typography,
} from "@mui/material";
import { BsStarFill } from "react-icons/bs";
import { useSelector, useDispatch } from "react-redux";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { FaPlay, FaPause } from "react-icons/fa";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import FoodAndDrinkDialog from "@/pages/commanView/foodAndDrinkCategry/foodAndDrinkDialog/foodAndDrinkDialog";
import { getUserCartDataByCompany } from "@/store/shoppingCartListByCompany/action";
import { addCart } from "@/store/addCart/action";
import { toast } from "react-toastify";
import { FaPlus, FaMinus } from "react-icons/fa";
import Skeleton from "@mui/material/Skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { ChevronLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

const FoodAndDrinkService = ({ products, likes, comments, shares }) => {
  const {t}=useTranslation();
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const router = useRouter();
  const dispatch = useDispatch();
  const progressRef = useRef(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState({});
  const [progress, setProgress] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [showPauseIcon, setShowPauseIcon] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVideoVisible, setIsVideoVisible] = useState(true);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const { productMedia } = useSelector((state) => state.productMedia);
  const { comanyDetail } = useSelector((state) => state.comanyDetail);
  // console.log("eeeeeeeeeeeeeeeee", comanyDetail);

  const [foodDialogOpen, setFoodDialogOpen] = useState(false);
  const [dialogProductData, setDialogProductData] = useState({
    productId: null,
    categorySlugs: null,
    subCategoryslugs: null,
    itemData: null,
  });
  const [cartListByCompany, setCartListByCompany] = useState(null);
  const [loadingItems, setLoadingItems] = useState({});

  const ITEMS_PER_SLIDE = 4;

  const handleNextSlide = (subcategoryId, totalItems) => {
    setCurrentSlideIndex((prev) => {
      const currentIndex = prev[subcategoryId] || 0;
      const maxIndex = Math.ceil(totalItems / ITEMS_PER_SLIDE) - 1;
      return {
        ...prev,
        [subcategoryId]: currentIndex < maxIndex ? currentIndex + 1 : 0,
      };
    });
  };

  const handlePrevSlide = (subcategoryId, totalItems) => {
    setCurrentSlideIndex((prev) => {
      const currentIndex = prev[subcategoryId] || 0;
      const maxIndex = Math.ceil(totalItems / ITEMS_PER_SLIDE) - 1;
      return {
        ...prev,
        [subcategoryId]: currentIndex > 0 ? currentIndex - 1 : maxIndex,
      };
    });
  };

  const hotelsHotels = (item) => {
    const categorySlugs = item?.category_slug;
    const productId = item?.id;
    const subCategoryslugs = item?.subcategory_slug;
    setDialogProductData({
      productId,
      categorySlugs,
      subCategoryslugs,
      itemData: item,
    });
    setFoodDialogOpen(true);
  };

  const productGroups = products.reduce((groups, product) => {
    const group = groups.find(
      (g) => g.subcategory_Id === product?.subCategoryId
    );
    if (group) {
      group.items.push(product);
    } else {
      groups.push({
        subcategory_Id: product?.subCategoryId,
        subcategory_name: product?.SubcategoryName,
        items: [product],
      });
    }
    return groups;
  }, []);

  const renderStars = (averageRating) =>
    [...Array(5)].map((_, i) =>
      i < averageRating ? <BsStarFill className="text-warning" key={i} /> : null
    );

  const toggleMute = () => {
    const video = videoRef.current;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleReelsNavigation = () => {
    setIsVideoVisible(false);
    setShowOrderSummary(true);
  };

  const handleShowVideo = () => {
    setIsVideoVisible(true);
    setShowOrderSummary(false);
  };

  const handleOrderClick = async () => {
    setShowOrderSummary(true);
    setIsVideoVisible(false);

    try {
      const payload = {
        company_id: comanyDetail?.data?.companyID,
        // company_id: 2,
        category_id: products[0]?.categoryId,
      };
      console.log("payloaddddddd", payload);

      dispatch(
        getUserCartDataByCompany(payload, (response, error) => {
          if (response?.statusCode === 200) {
            setCartListByCompany(response);
          } else {
            console.error("Failed to fetch cart data:", error);
            toast.error(response?.message);
          }
        })
      );
    } catch (err) {
      console.error("An unexpected error occurred:", err);
      toast.error(err.message || "An error occurred");
    }
  };

  const handleQuantityChange = async (
    itemId,
    productId,
    currentQuantity,
    item,
    action
  ) => {
    try {
      if (action === "decrement" && currentQuantity <= 1) {
        return;
      }
      setLoadingItems((prev) => ({ ...prev, [itemId]: true }));

      const newQuantity =
        action === "increment"
          ? currentQuantity + 1
          : Math.max(1, currentQuantity - 1);

      const payload = {
        product_id: productId,
        company_id: cartListByCompany.company_id,
        quantity: newQuantity,
        order_type_key: item.order_type,
        product_size_id: item?.selected_size?.id,
        color_variant_id: item?.selected_color?.id,
      };

      dispatch(
        addCart(payload, (response, error) => {
          setLoadingItems((prev) => ({ ...prev, [itemId]: false }));
          if (error || !response?.status) {
            toast.error(
              error?.message || response?.message || "Failed to update cart"
            );
            return;
          }
          if (response?.status === true || response?.statusCode === 200) {
            toast.success(response.message || "Cart updated successfully");
            const item = {
              company: {
                company_id: cartListByCompany.company_id,
              },
              category_id:
                cartListByCompany?.cart_by_order_type?.items[0]?.product
                  ?.categoryId,
            };
            handleOrderClick();
          } else {
            toast.error(response?.message || "Failed to update cart");
          }
        })
      );
    } catch (err) {
      setLoadingItems((prev) => ({ ...prev, [itemId]: false }));
      console.error("Error updating cart:", err);
      toast.error("An error occurred while updating cart");
    }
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

  const videosStoreForSlide =
    productMedia?.media?.filter((item) => item?.media_type === "reel") || [];

  //console.log("videosStoreForSlidevideosStoreForSlide", videosStoreForSlide);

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

  const getCurrentSlideItems = (items, subcategoryId) => {
    const currentIndex = currentSlideIndex[subcategoryId] || 0;
    const startIndex = currentIndex * ITEMS_PER_SLIDE;
    const endIndex = startIndex + ITEMS_PER_SLIDE;
    return items.slice(startIndex, endIndex);
  };

  const total = cartListByCompany?.cart_by_order_type?.total_price || 0;
  const handleAddToCart = () => {
    router.push("/orderShoppingCart");
  };
  return (
    <>
      {productGroups?.map((productGroup) => (
        <div
          key={productGroup?.subcategory_Id}
          className="burger-item-container-old"
        >
          <Box
            className="main-grid-container"
            sx={{
              display: { xs: "flex", sm: "flex", md: "grid" },
              flexDirection: { xs: "column", sm: "column", md: "row" },
              gridTemplateColumns: showOrderSummary
                ? "auto 2fr 1fr"
                : "1fr 2fr auto",
              gap: "20px",
              paddingLeft: "0px",
              paddingBottom: "10px",
              paddingRight: "10px",
              paddingTop: "10px",
            }}
          >
            {(!isVideoVisible || showOrderSummary) && (
              <Button
                onClick={handleShowVideo}
                sx={{
                  backgroundColor: "#00C29B",
                  transform: "translateY(-50%) rotate(-90deg)",
                  color: "#fff",
                  px: 2.5,
                  py: 0.5,
                  borderRadius: "5px",
                  fontSize: "16px",
                  position: "absolute",
                  textTransform: "capitalize",
                  left: { xs: "-20px", md: "-25px" },
                  // top: { xs: "49%", md: "50%" },
                  top: "30.5%",
                  zIndex: "9",
                  "&:hover": {
                    backgroundColor: "#00a885",
                  },
                }}
              >
                {t("invoiceDetails.video")}
              </Button>
            )}
           
            {isVideoVisible && !showOrderSummary && (
              <Box
                sx={{
                  // height: { xs: "400px", sm: "500px", md: "600px" },
                  height: { xs: "350px", sm: "450px", md: "450px" },
                  overflow: "hidden",
                  position: "relative",
                  width: "100%",
                }}
              >
                {videosStoreForSlide.length > 0 ? (
                  <>
                    {/* Controls */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: "60%",
                        right: 0,
                        zIndex: 10,
                        p: 1.5,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <Button
                          onClick={toggleMute}
                          sx={{
                            minWidth: 0,
                            p: 1,
                            background: "none",
                            "&:hover": { background: "none" },
                          }}
                        >
                          {isMuted ? (
                            <VolumeOffIcon
                              sx={{ color: "#fff", fontSize: 30 }}
                            />
                          ) : (
                            <VolumeUpIcon
                              sx={{ color: "#fff", fontSize: 30 }}
                            />
                          )}
                        </Button>
                      </Box>
                    </Box>

                    {/* Video */}
                    <Box sx={{ position: "relative" }}>
                      {videosStoreForSlide ? (
                        <Box
                          sx={{
                            position: "relative",
                            width: "100%",
                            maxWidth: "100%",
                            height: { xs: "350px", sm: "450px", md: "450px" },
                            overflow: "hidden",
                            borderRadius: "10px",
                            cursor: "pointer",
                            maxHeight: {
                              xs: "350px",
                              sm: "500px",
                              md: "500px",
                            },
                          }}
                        >
                          {videosStoreForSlide && (
                            <video
                              ref={videoRef}
                              src={
                                videosStoreForSlide[currentVideoIndex]
                                  ?.company_data?.store_reels?.video
                              }
                              type="video/mp4"
                              autoPlay
                              muted={isMuted}
                              onTimeUpdate={handleProgress}
                              onClick={handleVideoClick}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }} // added for responsiveness
                            >
                              {t("categoryVideo.browserNotSupport")}
                            </video>
                          )}
                        </Box>
                      ) : (
                        <Card
                          sx={{
                            width: "100%",
                            bgcolor: "background.default",
                            boxShadow: "none",
                            height: "100%",
                          }}
                        >
                          <CardHeader
                            avatar={
                              <Skeleton
                                variant="circular"
                                width={60}
                                height={60}
                              />
                            }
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
                            sx={{ mt: 0, p: 1 }}
                          />
                          <Skeleton
                            variant="rectangular"
                            sx={{
                              mx: 3,
                              borderRadius: 1,
                              mt: 0,
                              height: "79vh",
                            }}
                          />
                          <CardContent sx={{ p: 1 }}>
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

                      {/* Play/Pause Icons */}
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
                          <FaPlay style={{ fontSize: "40px", color: "#fff" }} />
                        </Box>
                      )}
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
                          <FaPause
                            style={{ fontSize: "40px", color: "#fff" }}
                          />
                        </Box>
                      )}

                      {/* Progress Bar */}
                      <Box
                        ref={progressRef}
                        onClick={handleProgressClick}
                        sx={{
                          position: "absolute",
                          bottom: 0,
                          width: "80%",
                          maxWidth: "100%",
                          height: "5px",
                          bgcolor: "#ccc",
                          cursor: "pointer",
                          top: "20px",
                          left: { xs: "10px", sm: "10px" },
                        }}
                      >
                        <Box
                          sx={{
                            width: `${progress}%`,
                            height: "100%",
                            bgcolor: "#fff",
                            borderRadius: "50px",
                          }}
                        />
                      </Box>

                      {/* Close Button */}
                      <Box
                        sx={{
                          position: "absolute",
                          top: { xs: "8px", sm: "10px", md: "15px" },
                          right: { xs: "5px", sm: "10px", md: "15px" },
                          zIndex: 1200,
                        }}
                      >
                        <IconButton
                          onClick={handleReelsNavigation}
                          sx={{
                            cursor:'pointer',
                            bgcolor: "#000",
                            "&:hover": {
                              boxShadow: "none",
                              bgcolor: "#000",
                              transform: "none",
                            },
                            height: { xs: 28, sm: 28, md: 30 },
                            width: { xs: 28, sm: 28, md: 30 },
                          }}
                        >
                          <ChevronLeft 
                           style={{color:'white'}}
                          />
                        </IconButton>
                        {/* <ChevronLeft/> */}
                      </Box>

                      {/* Company Detail */}
                      {comanyDetail?.data && (
                        <Box
                          sx={{
                            position: "absolute",
                            display: "flex",
                            alignItems: "center",
                            top: { xs: 35, sm: 45, md: 50, lg: 55 },
                            left: { xs: 3, sm: 5, md: 5, lg: 5 },
                            gap: {
                              xs: "5px",
                              sm: "8px",
                              md: "10px",
                              lg: "12px",
                            },
                            zIndex: 1000,
                          }}
                        >
                          <Box
                            component="img"
                            src={
                              comanyDetail?.data?.profilePhoto ||
                              "/images/profile.jpg"
                            }
                            alt={
                              comanyDetail?.data?.companyName || "Company Logo"
                            }
                            sx={{
                              width: { xs: 35, sm: 40, md: 45, lg: 50 }, 
                              height: { xs: 35, sm: 40, md: 45, lg: 50 },
                              borderRadius: "50%",
                              objectFit: "cover",
                            }}
                          />
                          <Typography
                            sx={{
                              color: "white",
                              fontSize: {
                                xs: "12px",
                                sm: "14px",
                                md: "16px",
                                lg: "18px",
                              }, // text size responsive
                              lineHeight: {
                                xs: "15px",
                                sm: "18px",
                                md: "20px",
                                lg: "22px",
                              },
                            }}
                          >
                            {comanyDetail?.data?.companyName}
                          </Typography>
                        </Box>
                      )}

                      {/* Up/Down Controls */}
                      <Box
                        sx={{
                          position: "absolute",
                          left: "10px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <CiCircleChevUp
                          onClick={handlePreviousVideo}
                          style={{
                            cursor: "pointer",
                            color: "#fff",
                            fontSize: "30px",
                          }}
                        />
                        <CiCircleChevDown
                          onClick={handleNextVideo}
                          style={{
                            cursor: "pointer",
                            color: "#fff",
                            fontSize: "30px",
                          }}
                        />
                      </Box>
                    </Box>
                  </>
                ) : (
                  <Box
                    sx={{
                      textAlign: "center",
                      mt: "45px",
                      position: "relative",
                    }}
                  >
                    {videosStoreForSlide.length > 0 && (
                      <Button
                        onClick={handleShowVideo}
                        sx={{
                          position: "absolute",
                          left: 0,
                          top: "100%",
                          transform: "translateY(-50%) rotate(-90deg)",
                          transformOrigin: "center",
                          bgcolor: "#00C29B",
                          color: "#fff",
                          px: 2.5,
                          py: 0,
                          borderRadius: "5px",
                          fontSize: "16px",
                          textTransform: "capitalize",
                          "&:hover": { bgcolor: "#00a885" },
                        }}
                      >
                        {t("invoiceDetails.video")}
                      </Button>
                    )}
                  </Box>
                )}
              </Box>
            )}
            {/* product detials */}
            <div
              className="products-container"
              style={{ gridColumn: showOrderSummary ? "2 / 3" : "2 / 3" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <Box
                  sx={{
                    fontSize: { xs: "16px", sm: "16px", md: "18px" },
                    fontWeight: "bold",
                  }}
                >
                  {productGroup?.subcategory_name || "No Subcategory"}
                </Box>
                {productGroup?.items?.length > ITEMS_PER_SLIDE && (
                  <div
                    className="navigation-controls"
                    style={{ display: "flex", gap: "0px" }}
                  >
                    <IconButton
                      onClick={() =>
                        handlePrevSlide(
                          productGroup?.subcategory_Id,
                          productGroup?.items?.length
                        )
                      }
                      sx={{
                        backgroundColor: "#00C29B",
                        color: "#fff",
                        width: "35px",
                        height: "35px",
                        "&:hover": { backgroundColor: "#3a9266" },
                      }}
                    >
                      <MdChevronLeft
                        style={{
                          backgroundColor: "rgb(249 249 249)",
                          borderRadius: "50px",
                          padding: "5px",
                        }}
                        size={40}
                      />
                    </IconButton>
                    <IconButton
                      onClick={() =>
                        handleNextSlide(
                          productGroup?.subcategory_Id,
                          productGroup?.items?.length
                        )
                      }
                      sx={{
                        backgroundColor: "#00C29B",
                        color: "#fff",
                        width: "35px",
                        height: "35px",
                        "&:hover": { backgroundColor: "#3a9266" },
                      }}
                    >
                      <MdChevronRight
                        style={{
                          backgroundColor: "rgb(249 249 249)",
                          borderRadius: "50px",
                          padding: "5px",
                        }}
                        size={40}
                      />
                    </IconButton>
                  </div>
                )}
              </div>
              <div className="responsive-grid">
                {getCurrentSlideItems(
                  productGroup?.items,
                  productGroup?.subcategory_Id
                )?.map((item) => (
                  <div
                    key={item?.item_id}
                    className="responsive-card"
                    style={{
                      borderRadius: "10px",
                      overflow: "hidden",
                      backgroundColor: "rgb(249 249 249)",
                      display: "flex",
                      flexDirection: "column",
                      minHeight: "180px",
                      padding: "6px",
                    }}
                  >
                    <div
                      className="responsive-image"
                      style={{
                        width: "100%",
                        position: "relative",
                      }}
                    >
                      <img
                        src={
                          item?.ProductImage || "/assets/Images/dummy-image.png"
                        }
                        alt={item?.productname}
                        onClick={() => hotelsHotels(item)}
                        style={{
                          width: "100%",
                          height: "160px",
                          objectFit: "cover",
                          cursor: "pointer",
                          borderRadius: "8px",
                        }}
                      />
                      <IconButton
                        size="small"
                        onClick={() => hotelsHotels(item)}
                        sx={{
                          position: "absolute",
                          bottom: 10,
                          right: 10,
                          backgroundColor: "#fff",
                          borderRadius: "50px",
                        }}
                      >
                        <Add
                          sx={{
                            color: "black",
                            backgroundColor: "white",
                            borderRadius: "50px",
                          }}
                        />
                      </IconButton>
                    </div>
                    <div
                      className="responsive-content"
                      style={{
                        paddingTop: "6px",
                        display: "flex",
                        flexDirection: "column",
                        textAlign: "left",
                        minHeight: "140px",
                      }}
                    >
                      <h4
                        style={{
                          fontSize: "16px",
                          fontWeight: "bold",
                          color: "#212529",
                          margin: 0,
                          paddingLeft: "5px",
                          lineHeight: "22px",
                        }}
                      >
                        {item?.productname || "N/A"}
                      </h4>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#555",
                          margin: "0",
                          lineHeight: "22px",
                          paddingLeft: "5px",
                        }}
                      >
                        {item?.description}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          lineHeight: "22px",
                          paddingLeft: "5px",
                          marginTop: "5px",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "14px",
                            color: "#00C29B",
                            fontWeight: "bold",
                          }}
                        >
                          {item?.promotionalPrice || "0"} €
                        </div>
                        <div
                          style={{
                            fontSize: "14px",
                            paddingLeft: "6px",
                            color: "gray",
                            textDecoration: "line-through",
                          }}
                        >
                          {item?.priceClickAndCollect || "0"} €
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#555",
                          display: "flex",
                          alignItems: "center",
                          marginTop: "5px",
                        }}
                      >
                        {renderStars(item?.company?.average_rating)}
                        <div style={{ paddingLeft: "5px" }}>
                          {item?.company?.average_rating}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {!showOrderSummary ? (
              <Button
                onClick={handleOrderClick}
                sx={{
                  backgroundColor: "#00C29B",
                  transform: "translateY(-50%) rotate(-90deg)",
                  color: "#fff",
                  px: 2.5,
                  py: 0.6,
                  borderRadius: "5px",
                  fontSize: "16px",
                  position: "absolute",
                  // right: { xs: "-20px", md: "-30px" },
                  right:{xs: "-20px", md: "-25px" },
                  top: "43%",
                  cursor: "pointer",
                  textTransform: "capitalize",
                  "&:hover": {
                    backgroundColor: "#00a885", // hover effect
                  },
                }}
              >
                {t("orderAndShoppingCart.order")}
              </Button>
            ) : (
              <Box
                sx={{
                  border: "2px solid #d9d9d9d1",
                  borderRadius: "10px",
                  p: 2,
                  background: "#fff",
                  mt: { xs: 2, md: 0 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "18px", md: "20px" },
                    fontWeight: "bold",
                    mb: 2,
                  }}
                >
                  {t("orderAndShoppingCart.order")}
                </Typography>
                {cartListByCompany?.cart_by_order_type?.items?.length > 0 ? (
                  <>
                    {cartListByCompany.cart_by_order_type.items.map(
                      (item, index) => (
                        <Box
                          key={index}
                          sx={{
                            borderBottom: "1px solid #ccc",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            pb: 1.5,
                            mb: 1.5,
                          }}
                        >
                          <Box>
                            <Typography
                              sx={{
                                fontSize: { xs: "14px", md: "16px" },
                                fontWeight: "bold",
                              }}
                            >
                              {item.product.productname}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: { xs: "12px", md: "14px" },
                                color: "#555",
                              }}
                            >
                              {item.product.description}
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              border: "1px solid #d9d9d9d1",
                              borderRadius: "50px",
                              background: "#f5f5f5",
                            }}
                          >
                            <Button
                              onClick={() =>
                                handleQuantityChange(
                                  item.id,
                                  item.product.id,
                                  item?.quantity,
                                  item,
                                  "decrement"
                                )
                              }
                              disabled={item?.quantity <= 1}
                              sx={{
                                minWidth: "36px",
                                height: "36px",
                                border: "1px solid #d9d9d9d1",
                                borderRight: "none",
                                borderRadius: "8px 0 0 8px",
                                fontSize: "16px",
                                fontWeight: "bold",
                                color: "black",
                                px: 0,
                                background: "#fff",
                              }}
                            >
                              -
                            </Button>
                            <Box
                              sx={{
                                width: "40px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: "bold",
                              }}
                            >
                              {loadingItems[item.id] ? (
                                <CircularProgress
                                  size={15}
                                  sx={{ color: "#00C29B" }}
                                />
                              ) : (
                                item?.quantity
                              )}
                            </Box>

                            <Button
                              onClick={() =>
                                handleQuantityChange(
                                  item.id,
                                  item.product.id,
                                  item?.quantity,
                                  item,
                                  "increment"
                                )
                              }
                              disabled={item?.quantity >= item.product.quantity}
                              sx={{
                                minWidth: "36px",
                                height: "36px",
                                border: "1px solid #d9d9d9d1",
                                borderLeft: "none",
                                borderRadius: "0 8px 8px 0",
                                fontSize: "16px",
                                fontWeight: "bold",
                                color: "black",
                                px: 0,
                                background: "#fff",
                              }}
                            >
                              +
                            </Button>
                          </Box>
                        </Box>
                      )
                    )}

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: { xs: "16px", md: "18px" },
                        fontWeight: "bold",
                        mt: 2,
                      }}
                    >
                      <Typography>{t("orderDetails.total")}</Typography>
                      <Typography sx={{ color: "#00C29B" }}>
                        {total.toFixed(2)} €
                      </Typography>
                    </Box>

                    <Button
                      fullWidth
                      onClick={handleAddToCart}
                      sx={{
                        mt: 2,
                        py: 1.5,
                        background: "#00C29B",
                        color: "#fff",
                        fontSize: { xs: "14px", md: "16px" },
                        borderRadius: "5px",
                        textTransform: "capitalize",
                        "&:hover": {  boxShadow:"none" },
                         boxShadow:"none"
                      }}
                    >
                      {t("categoryVideo.finalizeOrder")}
                    </Button>
                  </>
                ) : (
                  <Box sx={{ textAlign: "center", py: 4, color: "#555" }}>
                    <Box sx={{ fontSize: "40px", mb: 1 }}>🛒</Box>
                    <Typography>{t("orderAndShoppingCart.emptyCart")}</Typography>
                    {/* <Button
                      fullWidth
                      disabled
                      sx={{
                        mt: 2,
                        py: 1.5,
                        background: "#ccc",
                        color: "#fff",
                        fontSize: { xs: "14px", md: "16px" },
                        borderRadius: "5px",
                        textTransform: "capitalize",
                      }}
                    >
                      Complete order
                    </Button> */}
                  </Box>
                )}
              </Box>
            )}
          </Box>
        </div>
      ))}
      <FoodAndDrinkDialog
        open={foodDialogOpen}
        onClose={() => setFoodDialogOpen(false)}
        productId={dialogProductData?.productId}
        categorySlugs={dialogProductData?.categorySlugs}
        subCategoryslugs={dialogProductData?.subCategoryslugs}
        productData={dialogProductData?.itemData}
      />
      <style jsx>{`
        .rating-btn img {
          width: 100%;
          height: 100%;
        }
        .rating-btn {
          background: none;
          border: none;
          position: absolute;
          top: 86%;
          left: -325px;
          transform: translateY(-50%);
        }
        .paddtp {
          // padding-top: 130px;
        }
        .likback {
          background: none;
          border: none;
        }
        .mrtop {
          border-radius: 10px;
          background: black;
        }
        .contcent {
          margin-left: 1px;
        }
        .mictop {
          margin-top: 30px;
        }
        .grop-rating {
          padding-right: 157px;
          padding-top: 207px;
        }
        .video-controls {
          top: 11%;
          z-index: 1;
          position: absolute;
          right: 0px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .control-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .control-btn img {
          width: 30px;
          height: 30px;
        }
        .fontcolor {
          font-size: 12px;
          color: white;
        }
        .navigation-controls {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        @media (max-width: 768px) {
          .main-grid-container {
            grid-template-columns: 1fr !important;
            gap: 10px;
          }
          .reel-video-container {
            height: 600px;
            width: 100%;
            overflow: hidden;
          }
          .products-container {
            width: 100%;
          }
          // .responsive-grid {
          //   grid-template-columns: 1fr !important;
          // }
          .responsive-card {
            flex-direction: column !important;
          }
          .responsive-image {
            width: 100% !important;
          }
          .burger-item-container
            .responsive-grid
            .responsive-card
            .responsive-image {
            max-width: 100% !important;
          }
          .responsive-content {
            width: 100% !important;
          }
          .order-summary-card {
            margin-top: 20px;
          }
        }
        .play-icon-container,
        .pause-icon-container {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          cursor: pointer;
        }
        .play-icon,
        .pause-icon {
          font-size: 40px;
          color: #fff;
        }

        .responsive-grid {
          display: grid;
          gap: 12px;
          width: 100%;
          grid-template-columns: repeat(1, 1fr); /* default = col-12 */
        }

        @media (min-width: 500px) {
          /* sm devices */
          .responsive-grid {
            grid-template-columns: repeat(2, 1fr); /* col-6 */
          }
        }

        @media (min-width: 700px) {
          /* md devices */
          .responsive-grid {
            grid-template-columns: repeat(3, 1fr); /* col-4 */
          }
        }

        @media (min-width: 992px) {
          /* lg devices */
          .responsive-grid {
            grid-template-columns: repeat(3, 1fr); /* col-3 */
          }
        }

        @media (min-width: 1300px) {
          /* xl devices */
          .responsive-grid {
            grid-template-columns: repeat(4, 1fr); /* optional col-xxl */
          }
        }
      `}</style>
    </>
  );
};

export default FoodAndDrinkService;
