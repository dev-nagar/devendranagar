import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  CardMedia,
  Dialog,
  DialogContent,
  CircularProgress,
  Grid,
  Container,
  IconButton,
  Button,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import { useTheme, useMediaQuery } from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  CreditCard as CreditCardIcon,
  LocalDining as BreakfastIcon,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";
import StarIcon from "@mui/icons-material/Star";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import {
  BedDoubleIcon,
  CheckIcon,
  ScanFace,
  ChevronRightIcon,
  ChevronLeftIcon,
} from "lucide-react";
import CloseIcon from "@mui/icons-material/Close";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import UserFooter from "@/pages/footer/Footer";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { useDispatch, useSelector } from "react-redux";
import { fetcheCruiseData } from "../../../store/hotelDetails/action";
import CustomerDetailsDialog from "@/pages/commanView/customerDetailsDialog/customerDetailsDialog";
import { useRouter, useSearchParams } from "next/navigation";
import "react-calendar/dist/Calendar.css";
import { toast } from "react-toastify";
// import TravelSinglePageSearch from "@/components/travelSinglePageSearch";
import Slider from "react-slick";
import CommanViewDetails from "../commanViewDetails";
import CruiseSinglePageSearch from "@/components/cruiseslSinglePageSearch";
import TopBreadcrumb from "../commonNavigation/TopBreadcrumb";
import { useTranslation } from "react-i18next";
const TravelCruiseDetails = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [openGallery, setOpenGallery] = useState(false);
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const dispatch = useDispatch();
  const [customerDetailsDialogOpen, setCustomerDetailsDialogOpen] =
    useState(false);
  const categorySlugs = searchParams.get("categorySlugs");
  const subCategoryslugs = searchParams.get("subCategoryslugs");
  const productId = searchParams.get("productId");
  const companyID = searchParams.get("companyID");
  const { hotelDetails, loading } = useSelector((state) => state.hotelDetails);
  const [prepareData, setPrepareData] = useState({});
  const [selectedRoom, setSelectedRoom] = useState([]);
  const [rooms, setRooms] = useState(0);
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef(null);
  const [includedIndex, setIncludedIndex] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  // const itemsPerPage = 3;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // <600px
  const isLargeScreen = useMediaQuery("(min-width:1440px)"); // ≥1440px
  const itemsPerPage = isMobile ? 1 : isLargeScreen ? 4 : 3;
  const dummyImage = "/dummy.png";
  const [imageData, setImageData] = useState({
    main: dummyImage,
    horizontal: Array.from({ length: 5 }, () => dummyImage),
    gallery: Array.from({ length: 5 }, () => dummyImage),
  });
  const [hotelData, setHotelData] = useState({});
  const formatDateYYYYMMDD = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  const [headerFilter, setHeaderFilter] = useState({
    cruise_checkin_date: formatDateYYYYMMDD(today),
    cruise_destination: "",
    cruise_port: "",
    bed_count: "",
  });
  const [selectedTime, setSelectedTime] = useState("");
  const roomButtons = [
    { label: t("singleCategory.allRooms"), value: "" },
    { label: t("singleCategory.oneBed"), value: "1" },
    { label: t("singleCategory.twoBeds"), value: "2" },
  ];

  useEffect(() => {
    const productID = productId;
    // const companyID = companyID;
    if (companyID || headerFilter) {
      dispatch(fetcheCruiseData(companyID, productID, headerFilter));
    }
  }, [headerFilter]);
  // Update state once data is fetched
  useEffect(() => {
    if (hotelDetails?.data) {
      setHotelData(hotelDetails.data);
      // Optional: set initial selected room if available
      if (hotelDetails.data?.rooms?.length > 0) {
        const filtered = hotelDetails.data?.rooms.filter(
          (item) => item.id === hotelDetails.data?.rooms[0]?.id
        );
        setSelectedRoom(hotelDetails.data?.rooms[0]);
        setSelectedCard(
          filtered[0]?.id === selectedCard ? null : filtered[0]?.id
        );
        const galleryImages = Array.isArray(filtered[0]?.galleryImage)
          ? filtered[0]?.galleryImage
          : [];
        const updatedImageData = {
          main:
            Array.isArray(filtered[0]?.galleryImage) &&
              filtered[0]?.galleryImage.length > 0
              ? getValidImage(filtered[0].galleryImage[0])
              : dummyImage,
          horizontal: Array.from({ length: 5 }, (_, i) =>
            galleryImages?.[i] ? getValidImage(galleryImages[i]) : dummyImage
          ),
          gallery:
            galleryImages?.length > 0
              ? galleryImages.map(getValidImage)
              : Array.from({ length: 5 }, () => dummyImage),
        };
        setImageData(updatedImageData);
        setTotalPrice(Number(filtered[0]?.price_per_night) || 0);
      }
    }
  }, [hotelDetails?.data]);

  const getValidImage = (img) => {
    if (
      !img ||
      typeof img !== "string" ||
      img.trim() === "" ||
      img.includes("null") ||
      img.includes("undefined") ||
      !img.match(/^https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp)$/i)
    ) {
      return dummyImage;
    }
    return img;
  };
  const handleCardSelect = (variantRoom) => {
    if (hotelData?.rooms && hotelData?.rooms.length > 0) {
      const filtered = hotelData?.rooms.filter(
        (item) => item.id === variantRoom?.id
      );
      setSelectedRoom(variantRoom);
      setSelectedCard(
        filtered[0]?.id === selectedCard ? null : filtered[0]?.id
      );
      const galleryImages = Array.isArray(filtered[0]?.galleryImage)
        ? filtered[0]?.galleryImage
        : [];
      const updatedImageData = {
        main: filtered[0]?.image
          ? getValidImage(filtered[0]?.image)
          : dummyImage,
        horizontal: Array.from({ length: 5 }, (_, i) =>
          galleryImages?.[i] ? getValidImage(galleryImages[i]) : dummyImage
        ),
        gallery:
          galleryImages?.length > 0
            ? galleryImages.map(getValidImage)
            : Array.from({ length: 5 }, () => dummyImage),
      };
      setImageData(updatedImageData);
      setTotalPrice(Number(filtered[0]?.price_per_night) || 0);
    }
  };

  const handleOpenGallery = () => {
    setLoadingLocal(true);
    setTimeout(() => {
      setLoadingLocal(false);
      setOpenGallery(true);
    }, 800);
  };

  const handleCloseGallery = () => {
    setOpenGallery(false);
  };

  const openCustomerDetailsDialog = () => {
    const authData = localStorage.getItem("Authuserdetails");
    const authUserData = authData ? JSON.parse(authData) : null;
    if (authUserData == null) {
      router.push("/login");
      return;
    }
    if (selectedRoom == null) {
      toast.error(t("singleCategory.selectRoomType"));
      return;
    } else if (selectedTime == "") {
      toast.error(t("singleCategory.pleaseSelectTime"));
      return;
    }

    const unitPrice = Number(selectedRoom?.price_per_night) || 0;
    const count = 1;
    const discountAmount = Number(selectedRoom?.discount) || 0;
    const vatRatePercent = Number(selectedRoom?.vat_rate) || 0;
    const subtotal = unitPrice * count + discountAmount;
    const vatAmount = (subtotal * vatRatePercent) / 100;
    const totalPriceNew = subtotal - discountAmount + vatAmount;

    setPrepareData({
      platform_company: {
        logo: hotelData?.platform_company?.logo || "",
        representative: hotelData?.platform_company?.representative || "",
        company_name: hotelData?.platform_company?.company_name || "",
        address: hotelData?.platform_company?.address || "",
      },
      companyDetails: {
        company_name: hotelData?.company?.company_name || "",
        company_address: hotelData?.company?.company_address || "",
        company_id: hotelData?.company?.company_id || "",
        company_profile_photo: hotelData?.company?.company_profile_photo || "",
      },
      customerDetails: {
        name: authUserData?.user?.username || "",
        address: authUserData?.user?.automatic_address?.address1 || "",
        phone: authUserData?.user.phone || "",
      },
      bookingDetails: {
        petType: "",
        selectedRoom: selectedRoom,
        cruise_checkin_date: headerFilter?.cruise_checkin_date,
        cruise_destination: headerFilter?.cruise_destination,
        cruise_port: headerFilter?.cruise_port,
        checkin_time: selectedTime,
        roomCount: count,
        adults: selectedRoom?.totalmember,
        fullName: authUserData?.user?.username || "",
        email: authUserData?.user?.email || "",
        phone: authUserData?.user?.phone || "",
        countryCode: authUserData?.user?.countryCode || "",
      },
      order_id: hotelDetails.data.id || "",
      order_type: hotelDetails.data.product_type || "",
      created_at: hotelDetails.data.availabilityDate || "",
      order_id: selectedRoom?.id || "",
      order_type: hotelData?.product_type || "",
      items: [
        {
          name: selectedRoom?.name,
          quantity: count,
          vatRate: vatAmount,
          unit_price: subtotal,
          subtotal: subtotal,
        },
      ],
      pricing: {
        subtotal: subtotal,
        discount: discountAmount,
        vatRate: vatAmount,
        total_price: totalPriceNew,
      },
    });
    setCustomerDetailsDialogOpen(true);
  };
  const closeCustomerDetailsDialog = () => {
    setCustomerDetailsDialogOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: (
      <IconButton
        sx={{
          position: "absolute",
          left: 100,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 2,
          color: "#000000",
          backgroundColor: "rgb(250, 247, 247)",
          "&:hover": { backgroundColor: "rgb(228, 225, 225)" },
        }}
      >
        <ChevronLeft />
      </IconButton>
    ),
    nextArrow: (
      <IconButton
        sx={{
          position: "absolute",
          right: 10,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 2,
          color: "#000000",
          backgroundColor: "rgb(250, 247, 247)",
          "&:hover": { backgroundColor: "rgb(228, 225, 225)" },
        }}
      >
        <ChevronRight />
      </IconButton>
    ),
  };
  const handleIncludedNext = () => {
    setIncludedIndex((prevIndex) =>
      prevIndex >= selectedRoom?.features?.length - itemsPerPage
        ? 0
        : prevIndex + 1
    );
  };

  const handleIncludedPrev = () => {
    setIncludedIndex((prevIndex) =>
      prevIndex <= 0
        ? selectedRoom?.features?.length - itemsPerPage
        : prevIndex - 1
    );
  };
  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container className="container-main">
          <Container maxWidth="xl">
            <TopBreadcrumb categoryLicationData={hotelDetails?.data} />
            <Box mt={1}>
              {/* <Grid
                container
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  mb: { xs: 1, sm: 2 },
                  mt: { xs: 1, sm: 2 },
                }}
              >
                <Grid item xs={12} md={8}>
                  <Box
                    display="flex"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={0.5}
                  >
                    <Typography
                      variant="body2"
                      sx={{ color: "#006ce4", cursor: "pointer" }}
                    >
                      Home
                    </Typography>
                  </Box>
                </Grid>
              </Grid> */}
              <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                <Grid item xs={12} md={6} style={{ paddingLeft: "4px" }}>
                  <CardMedia
                    component="img"
                    src={imageData.main}
                    alt="Main Hotel View"
                    sx={{
                      width: "100%",
                      height: { xs: 250, sm: 350, md: 485 },
                      objectFit: "cover",
                    }}
                    onError={(e) => (e.target.src = dummyImage)}
                  />
                </Grid>
                <Grid item xs={12} md={6} style={{ paddingLeft: "4px" }}>
                  <Grid container spacing={0.5}>
                    {imageData.horizontal.slice(0, 4).map((src, index) => (
                      <Grid
                        item
                        xs={6}
                        key={`horizontal-${index}`}
                        sx={{ position: "relative" }}
                      >
                        <CardMedia
                          component="img"
                          src={src}
                          alt={`Gallery Image ${index + 1}`}
                          sx={{
                            width: "100%",
                            height: { xs: 125, sm: 170, md: 240 },
                            objectFit: "cover",
                            backgroundColor: "#f5f5f5",
                          }}
                          onError={(e) => (e.target.src = dummyImage)}
                        />
                        {index === 3 && imageData?.gallery?.length > 4 && (
                          <Box
                            onClick={handleOpenGallery}
                            sx={{
                              position: "absolute",
                              top: { lg: "75%", xs: "40%" },
                              left: { lg: "66%", xs: "30%" },
                              width: "100px",
                              height: "45px",
                              borderRadius: "20px",
                              bgcolor: "rgba(0, 0, 0, 0.4)",
                              color: "white",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: "bold",
                              fontSize: { xs: 14, sm: 16, md: 18 },
                              cursor: "pointer",
                              zIndex: 2,
                            }}
                          >
                            {imageData?.gallery?.length - 4}+
                          </Box>
                        )}
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
              <Grid container spacing={2} mt={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "",
                      fontSize: { xs: 16, sm: 16, md: 18 },
                    }}
                  >
                    {selectedRoom?.name}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: 16, sm: 16, md: 18 },
                    }}
                  >
                    {hotelData?.company?.company_name}
                  </Typography>

                  <Box display="flex" alignItems="center" mt={1}>
                    {[...Array(4)].map((_, i) => (
                      <StarIcon
                        key={i}
                        sx={{ color: "#FFC107", fontSize: 20, mr: 0.5 }}
                      />
                    ))}
                    <StarHalfIcon
                      sx={{ color: "#FFC107", fontSize: 20, mr: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {hotelData?.company?.company_ratings}{" "}
                      {hotelData?.company?.company_total_ratings} {t("singleCategory.reviews")}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" mt={1}>
                    <LocationOnIcon
                      sx={{ color: "#000", fontSize: 20, mr: 1 }}
                    />
                    <Typography variant="body2" sx={{ color: "#333" }}>
                      {hotelData?.company?.company_address}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="body1"
                    sx={{ color: "#444", fontSize: { xs: 14, sm: 18 } }}
                  >
                    {hotelData?.about}
                  </Typography>
                </Grid>
              </Grid>
              <Box mt={4}>
                <CruiseSinglePageSearch
                  setHeaderFilter={setHeaderFilter}
                  bedCount={headerFilter?.bed_count}
                />
              </Box>
              {/* New Bed Section */}
              <Box mt={4} mb={2}>
                <Box
                  sx={{
                    // display: "flex",
                    alignItems: "center",
                    gap: 1,
                    width: "100%",
                    maxWidth: { xs: "100%", sm: "400px" },
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(2, 1fr)",
                      sm: "repeat(3, 1fr)",
                    },
                  }}
                >
                  {roomButtons.map((btn) => (
                    <Button
                      key={btn.value}
                      onClick={() =>
                        setHeaderFilter((prev) => ({
                          ...prev,
                          bed_count: btn.value,
                        }))
                      }
                      variant="outlined"
                      sx={{
                        color: "#000",
                        borderRadius: 20,
                        height: 40,
                        minWidth: btn.value === "All Rooms" ? 100 : 60,
                        border:
                          headerFilter.bed_count === btn.value
                            ? "2px solid #00C29B"
                            : "1px solid #00C29B",
                        fontWeight:
                          headerFilter.bed_count === btn.value
                            ? "bold"
                            : "normal",
                        textTransform: "none",
                        "&:hover": {
                          backgroundColor: "#d0d0d0",
                          border: "2px solid #00C29B",
                        },
                      }}
                    >
                      {btn.label}
                    </Button>
                  ))}
                </Box>
              </Box>
              {loading ? (
                <Box
                  sx={{
                    position: "absolute",
                    top: "22%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 999,
                  }}
                >
                  <CircularProgress size={50} sx={{ color: "#00C29B" }} />
                </Box>
              ) : (
                ""
              )}

              {/* Time Selection */}
              <Box sx={{ mt: 4 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "1.2rem", sm: "1.3rem" },
                    mb: { xs: 1, sm: 2 },
                  }}
                >
                 {t("singleCategory.selectTime")}
                </Typography>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(2, 1fr)",
                      sm: "repeat(4, 1fr)",
                      md: "repeat(5, 1fr)",
                    },
                    // gridAutoRows: "minmax(60px, auto)",
                    gap: {
                      xs: 1,
                      sm: 2,
                    },
                    width: "100%",
                    maxWidth: {
                      xs: "100%",
                      sm: "650px",
                      md: "950px",
                      lg: "1100px",
                    },
                  }}
                >
                  {Array.isArray(hotelData?.upcoming_cruise_dates) &&
                    hotelData?.upcoming_cruise_dates.map((time, index) => (
                      <Card
                        key={index}
                        onClick={() => setSelectedTime(time)}
                        sx={{
                          cursor: "pointer",
                          border:
                            selectedTime === time
                              ? "2px solid #00C29B"
                              : "1px solid #00C29B",
                          borderRadius: "8px",
                          bgcolor: selectedTime === time ? "#00C29B" : "#fff",
                          color: selectedTime === time ? "#fff" : "#00C29B",
                          height: "50px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.3s ease",
                          userSelect: "none",
                        }}
                      >
                        <Typography fontWeight="600" variant="body2">
                          {time}
                        </Typography>
                      </Card>
                    ))}
                </Box>
              </Box>
              <Grid
                mt={0}
                container
                rowSpacing={4}
                columnSpacing={{ xs: 4, sm: 4 }}
                sx={{ py: { xs: 2, sm: 3 } }}
              >
                {hotelData?.rooms?.map((variant) => {
                  const images =
                    Array.isArray(variant.galleryImage) &&
                      variant.galleryImage.length > 0
                      ? variant.galleryImage.map(getValidImage)
                      : [getValidImage(variant.galleryImage || dummyImage)];

                  return (
                    <Grid
                      display={"grid"}
                      item
                      xs={12}
                      sm={6}
                      md={5}
                      lg={4}
                      key={variant.id}
                    >
                      <Card
                        variant="outlined"
                        sx={{
                          borderRadius: 3,
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          position: "relative",
                          border:
                            selectedCard === variant.id
                              ? "4px solid #00C29B"
                              : "1px solid rgba(0, 0, 0, 0.12)",
                        }}
                      >
                        <CardContent
                          sx={{ flexGrow: 0, position: "relative", padding: 0 }}
                        >
                          <Slider {...sliderSettings}>
                            {images.map((img, index) => (
                              <Box
                                key={`variant-img-${index}`}
                                component="img"
                                src={img}
                                alt={`${variant.title} image ${index + 1}`}
                                sx={{
                                  width: "100%",
                                  height: 200,
                                  objectFit: "cover",
                                }}
                                onError={(e) => (e.target.src = dummyImage)}
                              />
                            ))}
                          </Slider>
                        </CardContent>
                        <CardContent sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" fontWeight="600" mb={1}>
                            {variant.name || "King Size Room"}
                          </Typography>
                          <Box
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mb={1}
                          >
                            <BedDoubleIcon />
                            <Typography
                              variant="body2"
                              sx={{ fontSize: { xs: "1rem", sm: "0.9rem" } }}
                            >
                              {variant.bed
                                .map(
                                  (bed) => `${bed.bed_number} ${bed.bed_type}`
                                )
                                .join(", ")}
                            </Typography>
                          </Box>
                          <Box
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mb={1}
                          >
                            <PersonOutlineOutlinedIcon
                              sx={{
                                fontSize: {
                                  xs: "1.4rem",
                                  sm: "1.4rem",
                                  md: "1.6rem",
                                },
                              }}
                            />
                            <Typography
                              variant="body2"
                              sx={{ fontSize: { xs: "1rem", sm: "0.9rem" } }}
                            >
                              {variant.totalmember} {t("singleCategory.adults")}
                            </Typography>
                          </Box>
                          <Box display="flex" alignItems="center" mb={1}>
                            <Typography
                              variant="body2"
                              sx={{ fontSize: { xs: "1rem", sm: "0.9rem" } }}
                            >
                              {t("singleCategory.roomSize")}: {variant.roomSize} m²
                            </Typography>
                          </Box>
                          <Divider
                            sx={{
                              flexGrow: 1,
                              height: "1px",
                              backgroundColor: "#919191",
                              opacity: 0.1,
                              mb: 1,
                            }}
                          />
                          <Box display="flex" alignItems="center" mb={1}>
                            <CreditCardIcon fontSize="small" sx={{ mr: 1 }} />
                            <Typography
                              variant="body2"
                              sx={{ fontSize: { xs: "0.9rem", sm: "1rem" } }}
                            >
                              {variant?.payment}
                            </Typography>
                          </Box>
                          {hotelData?.freeCancellation && (
                            <Box display="flex" alignItems="center" mb={1}>
                              <ScanFace fontSize="small" sx={{ mr: 1 }} />
                              <Typography
                                variant="body2"
                                ml={1}
                                sx={{ fontSize: { xs: "0.9rem", sm: "1rem" } }}
                              >
                                 {t("singleCategory.freeCancellation")}
                              </Typography>
                            </Box>
                          )}
                          {variant?.ExtraServices?.map((item) => (
                            <Box
                              key={item.id}
                              display="flex"
                              alignItems="center"
                              mb={1}
                            >
                              <CheckIcon
                                fontSize="small"
                                sx={{ mr: 1 }}
                                style={{
                                  backgroundColor: "#000080",
                                  color: "white",
                                  borderRadius: "5px",
                                }}
                              />
                              <Typography
                                ml={1}
                                variant="body2"
                                sx={{ fontSize: { xs: "0.9rem", sm: "1rem" } }}
                              >
                                {item.title}
                              </Typography>
                            </Box>
                          ))}
                          <Divider
                            sx={{
                              flexGrow: 1,
                              height: "1px",
                              backgroundColor: "#919191",
                              opacity: 0.1,
                              mb: 1,
                            }}
                          />
                        </CardContent>
                        <Box
                          display="flex"
                          alignItems="baseline"
                          fontWeight="bold"
                          mt={1}
                          sx={{
                            pl: "16px",
                            pr: "16px",
                            pb: "0px",
                            pt: 2,
                          }}
                        >
                          <Typography
                            component="span"
                            fontWeight="bold"
                            sx={{ fontSize: { xs: "1rem", sm: "1rem" }, mr: 1 }}
                          >
                            {variant.price_per_night} € / {t("singleCategory.night")}
                          </Typography>
                        </Box>
                        <Typography
                          style={{
                            paddingLeft: "16px",
                            paddingRight: "16px",
                          }}
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: { xs: "1rem", sm: "1rem" } }}
                        >
                          {t("singleCategory.taxesIncluded")}
                        </Typography>
                        <Box sx={{ p: { xs: 2, sm: 3 } }}>
                          <Button
                            variant="contained"
                            fullWidth
                            onClick={() => handleCardSelect(variant)}
                            sx={{
                              backgroundColor: "#00C29B",
                              color: "white",
                              borderRadius: 2,
                              fontWeight: "700",
                              "&:hover": { backgroundColor: "#00C29B" },
                              textTransform: "none",
                              fontSize: { xs: "1.2rem", sm: "1.2rem" },
                              p: { xs: 1, sm: 1.5 },
                            }}
                          >
                             {t("singleCategory.selectRoom")}
                          </Button>
                        </Box>
                      </Card>
                    </Grid>
                  );
                })}
              </Grid>
              {/* Included */}
              <Box sx={{ mt: 4, mb: 2 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "1.2rem", sm: "1.3rem" },
                    mb: 2,
                  }}
                >
                  {t("singleCategory.included")}
                </Typography>
                <Grid
                  container
                  spacing={1}
                  alignItems="center"
                  justifyContent="center"
                  sx={{ position: "relative", p: "0px" }}
                >
                  <IconButton
                    onClick={handleIncludedPrev}
                    disabled={includedIndex === 0}
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 2,
                      color: includedIndex === 0 ? "#cccccc" : "#000000", // Gray out when disabled
                      "&:hover": {
                        backgroundColor:
                          includedIndex === 0
                            ? "transparent"
                            : "rgb(228, 225, 225)",
                      },
                    }}
                  >
                    <ChevronLeftIcon />
                  </IconButton>
                  {Array.isArray(hotelData?.features) &&
                    hotelData?.features
                      .slice(includedIndex, includedIndex + itemsPerPage)
                      .map((item, index) => (
                        <Grid
                          item
                          xs={12}
                          sm={3}
                          lg={3}
                          key={item?.id}
                          sx={{
                            display: {
                              xs: index === 0 ? "flex" : "none",
                              sm: "flex",
                            },
                            justifyContent: "center",
                            p: "0px",
                          }}
                        >
                          <Box
                            sx={{
                              minHeight: 64,
                            }}
                          >
                            <Box display="flex" alignItems="center">
                              <Box
                                component="img"
                                src={item.black_icon}
                                alt={item.name}
                                sx={{
                                  width: 50,
                                  height: 50,
                                  objectFit: "contain",
                                  mr: 1,
                                }}
                              />
                              <Typography
                                sx={{
                                  fontSize: { xs: "1rem", sm: "1.2rem" },
                                  mb: 1,
                                }}
                              >
                                {item.name}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                      ))}
                  <IconButton
                    onClick={handleIncludedNext}
                    disabled={
                      includedIndex >=
                      (hotelData?.features?.length || 0) - itemsPerPage
                    }
                    sx={{
                      position: "absolute",
                      right: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 2,
                      color:
                        includedIndex >=
                          (hotelData?.features?.length || 0) - itemsPerPage
                          ? "#cccccc"
                          : "#000000",
                      "&:hover": {
                        backgroundColor:
                          includedIndex >=
                            (hotelData?.features?.length || 0) - itemsPerPage
                            ? "transparent"
                            : "rgb(228, 225, 225)",
                      },
                    }}
                  >
                    <ChevronRightIcon />
                  </IconButton>
                </Grid>
              </Box>
              <Box sx={{ mt: 4, mb: 2 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "1.2rem", sm: "1.3rem" },
                    mb: 2,
                  }}
                >
                  {t("singleCategory.aboutRoom")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.2rem" },
                    mb: 1,
                  }}
                >
                  {hotelData?.description}
                </Typography>
              </Box>
              <CommanViewDetails
                companyData={hotelData?.company}
                rulesAndRegulations={hotelData?.rules_and_regulations}
                policyData={hotelData?.cancellation_policy}
                reviewsUserData={hotelData?.reviews}
                howToGetThere={hotelData?.how_to_get_data}
                other_category_products={hotelData?.other_category_products}
                recommended={hotelData?.recommended}
              />
              <Box
                sx={{
                  mt: 4,
                  mb: 4,
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "1.2rem", sm: "1.3rem" },
                    }}
                  >
                    {t("singleCategory.totalPrice")}:{" "}
                    <span style={{ textDecoration: "underline" }}>
                      {typeof totalPrice === "number"
                        ? totalPrice.toFixed(2)
                        : "0.00"}{" "}
                      €
                    </span>
                  </Typography>
                  {selectedTime && (
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: "1rem",
                      }}
                    >
                      <span>{selectedTime}</span>
                    </Typography>
                  )}
                </Box>
                <Button
                  variant="contained"
                  sx={{
                    minWidth: { xs: "100%", sm: 200 },
                    py: 1.5,
                    fontWeight: 600,
                    backgroundColor: "#00C29B",
                    color: "white",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#00C29B",
                      boxShadow: "none"
                    },
                    boxShadow: "none"
                  }}
                  onClick={openCustomerDetailsDialog}
                >
                  {/* Continue */}
                  {t("singleCategory.bookThisCruise")}
                </Button>
              </Box>
              <Dialog
                open={openGallery}
                onClose={handleCloseGallery}
                fullWidth
                maxWidth="md"
                sx={{
                  "& .MuiDialog-paper": {
                    width: { xs: "95%", sm: "80%", md: "70%" },
                    maxWidth: "900px",
                  },
                }}
              >
                <DialogContent
                  sx={{ position: "relative", p: { xs: 1, sm: 2 } }}
                >
                  <IconButton
                    onClick={handleCloseGallery}
                    sx={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}
                  >
                    <CloseIcon />
                  </IconButton>
                  {loadingLocal ? (
                    <Box display="flex" justifyContent="center" py={5}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <Grid container spacing={{ xs: 1, sm: 2 }}>
                      {imageData.gallery.map((src, i) => (
                        <Grid item xs={12} sm={6} md={4} key={`gallery-${i}`}>
                          <CardMedia
                            component="img"
                            image={src}
                            alt={`Gallery photo ${i + 1}`}
                            sx={{
                              borderRadius: 1,
                              width: "100%",
                              height: { xs: 120, sm: 150, md: 180 },
                              objectFit: "cover",
                            }}
                            onError={(e) => (e.target.src = dummyImage)}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </DialogContent>
              </Dialog>
            </Box>
          </Container>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
      <CustomerDetailsDialog
        open={customerDetailsDialogOpen}
        onClose={closeCustomerDetailsDialog}
        categorySlugs={categorySlugs}
        subCategoryslugs={subCategoryslugs}
        prepareData={prepareData}
      />
    </>
  );
};

export default TravelCruiseDetails;
