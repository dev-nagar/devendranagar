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
  Checkbox,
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
  ScanFace,
  ChevronRightIcon,
  ChevronLeftIcon,
} from "lucide-react";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import CloseIcon from "@mui/icons-material/Close";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import UserFooter from "@/pages/footer/Footer";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { useDispatch, useSelector } from "react-redux";
import { fetcheHotelData } from "../../../store/hotelDetails/action";
import CustomerDetailsDialog from "@/pages/commanView/customerDetailsDialog/customerDetailsDialog";
import { useRouter, useSearchParams } from "next/navigation";
import "react-calendar/dist/Calendar.css";
import { toast } from "react-toastify";
import TravelSinglePageSearch from "@/components/travelSinglePageSearch";
import Slider from "react-slick";
import CommanViewDetails from "../commanViewDetails";
import TopBreadcrumb from "../commonNavigation/TopBreadcrumb";
import { useTranslation } from "react-i18next";
const TravelHotelDetails = () => {
  const {t}=useTranslation();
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
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef(null);
  const [includedIndex, setIncludedIndex] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  // const itemsPerPage = 3;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isLargeScreen = useMediaQuery("(min-width:1440px)");
  const itemsPerPage = isMobile ? 1 : isLargeScreen ? 4 : 3;
  const dummyImage = "";
  const [imageData, setImageData] = useState({
    main: dummyImage,
    horizontal: Array.from({ length: 5 }, () => dummyImage),
    gallery: Array.from({ length: 5 }, () => dummyImage),
  });
  const [hotelData, setHotelData] = useState({});
  const [rooms, setRooms] = useState([]);
  const formatDateYYYYMMDD = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  };

  // Create today's date and a new date +1 day
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  // Header filter state
  const [headerFilter, setHeaderFilter] = useState({
    arrival: formatDateYYYYMMDD(today),
    departure: hotelData?.singleDay ? "" : formatDateYYYYMMDD(tomorrow),
    adults: 0,
    children: 0,
    rooms: 0,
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
      console.log("headerFilter", headerFilter);
      dispatch(fetcheHotelData(companyID, productID, headerFilter));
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
        calculateTotalPrice(hotelDetails.data?.rooms[0]);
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
        // setTotalPrice(hotelDetails.data?.rooms[0]?.price_per_night);
        setRooms(hotelDetails.data?.rooms);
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
    if (rooms && rooms.length > 0) {
      const filtered = rooms.filter((item) => item.id === variantRoom?.id);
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
      // setTotalPrice(filtered[0]?.price_per_night);
      calculateTotalPrice(filtered[0]);
    }
  };
  const handleSelectExtraServices = (roomId, serviceId, isChecked) => {
    const updatedRooms = rooms.map((room) => {
      if (room.id === roomId) {
        const updatedServices = room.ExtraServices.map((service) =>
          service.id === serviceId
            ? { ...service, include: isChecked }
            : service
        );
        return { ...room, ExtraServices: updatedServices };
      }
      return room;
    });
    setRooms(updatedRooms);
    if (selectedRoom?.id == roomId) {
      setTimeout(() => {
        const filteredRoom = updatedRooms.filter((room) => room.id === roomId);
        calculateTotalPrice(filteredRoom[0]);
      }, 100);
    }
  };
  const calculateTotalPrice = (roomSelected) => {
    // Step 1: Get the base price
    let totalPriceCalculate = roomSelected?.price_per_night;
    // Step 2: Subtract the price of services where include is false
    if (Array.isArray(roomSelected?.ExtraServices)) {
      roomSelected.ExtraServices.forEach((service) => {
        if (!service?.include) {
          totalPriceCalculate -= service?.price || 0;
        }
      });
    }
    setTotalPrice(totalPriceCalculate);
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
    if (selectedCard == null) {
      toast.error(t("singleCategory.selectRoomType"));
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
        checkin_date: headerFilter?.arrival,
        checkout_date: hotelData?.singleDay ? "" : headerFilter?.departure,
        checkin_time: hotelData?.singleDay ? selectedTime : "",
        roomQuantity: selectedRoom?.length,
        adults: selectedRoom?.totalmember,
        fullName: authUserData?.user?.username || "",
        email: authUserData?.user?.email || "",
        phone: authUserData?.user?.phone || "",
        countryCode: authUserData?.user?.countryCode || "",
      },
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
  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container className="container-main">
          <Container maxWidth="xl">
            <TopBreadcrumb categoryLicationData={hotelDetails?.data} />
            <Box mt={{ xs: 0.3, sm: 1 }}>
              <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                <Grid item xs={12} md={6} style={{ paddingLeft: "4px" }}>
                  {imageData?.main != "" ? (
                    <CardMedia
                      component="img"
                      src={imageData?.main}
                      alt="Main Hotel View"
                      sx={{
                        width: "100%",
                        height: { xs: 250, sm: 350, md: 485 },
                        objectFit: "cover",
                      }}
                      onError={(e) => (e.target.src = dummyImage)}
                    />
                  ) : (
                    <Box
                      sx={{
                        backgroundColor: "#f0f0f0",
                        width: "100%",
                        height: { xs: 250, sm: 350, md: 485 },
                      }}
                    ></Box>
                  )}
                </Grid>
                <Grid item xs={12} md={6} style={{ paddingLeft: "4px" }}>
                  <Grid container spacing={0.5}>
                    {imageData?.horizontal.slice(0, 4).map((src, index) => (
                      <Grid
                        item
                        xs={6}
                        key={`horizontal-${index}`}
                        sx={{ position: "relative" }}
                      >
                        {src != "" ? (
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
                        ) : (
                          <Box
                            sx={{
                              backgroundColor: "#f0f0f0",
                              width: "100%",
                              height: { xs: 125, sm: 170, md: 240 },
                            }}
                          ></Box>
                        )}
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
              <Grid
                container
                spacing={2}
                mt={{ xs: 0.3, sm: 2 }}
                alignItems="center"
              >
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

                  <Box
                    display="flex"
                    alignItems="center"
                    mt={{ xs: 0.3, sm: 1 }}
                  >
                    {renderStars(hotelData?.company?.company_ratings)}{" "}
                    <Typography variant="body2" color="text.secondary" ml={1}>
                      {hotelData?.company?.company_total_ratings} {t("singleCategory.reviews")}
                    </Typography>
                  </Box>
                  <Box
                    display="flex"
                    alignItems="center"
                    mt={{ xs: 0.5, sm: 1 }}
                  >
                    <LocationOnIcon
                      sx={{ color: "#000", fontSize: { xs: 16, sm: 16, md: 18 }, mr: 1 }}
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

              <Box mt={{ xs: 2, sm: 4 }}>
                <TravelSinglePageSearch
                  setHeaderFilter={setHeaderFilter}
                  bedCount={headerFilter?.bed_count}
                />
              </Box>
              {loading ? (
                <Box
                  sx={{
                    position: "absolute",
                    top: "16%",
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
              {/* New Bed Section */}
              <Box mt={2} mb={2}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    width: "100%",
                    maxWidth: { xs: "100%", sm: "400px" },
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

              {/* Time Selection */}
              <Box sx={{ mt: 2, ml: { xs: 0, sm: 5 } }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: {
                      xs: "0.9rem",
                      sm: "1rem",
                      md: "1.2rem",
                      lg: "1.2rem",
                    },
                    mb: { xs: 1, sm: 1 },
                  }}
                >
                   {t("singleCategory.selectTime")}
                </Typography>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(3, 1fr)",
                      sm: "repeat(4, 1fr)",
                      md: "repeat(5, 1fr)",
                    },
                    gridAutoRows: "minmax(60px, auto)",
                    gap: 2,
                    width: "100%",
                    maxWidth: {
                      xs: "100%",
                      sm: "650px",
                      md: "950px",
                      lg: "1100px",
                    },
                  }}
                >
                  {Array.isArray(hotelData?.available_time_slots) &&
                    hotelData.available_time_slots.map((time, index) => (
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
                          height: { xs: "40px", sm: "50px" },
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.3s ease",
                          userSelect: "none",
                          boxShadow: "none",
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
                container
                rowSpacing={{ xs: 1, sm: 4 }}
                columnSpacing={{ xs: 1, sm: 4 }}
                sx={{ py: { xs: 0.5, sm: 3 }, mt: { xs: 0.5, sm: 2 } }}
              >
                {rooms?.length > 0 ? (
                  rooms.map((variant) => {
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
                            sx={{
                              flexGrow: 0,
                              position: "relative",
                              padding: 0,
                            }}
                          >
                            <Slider {...sliderSettings}>
                              {images.map((img, index) => (
                                <>
                                  {img != "" ? (
                                    <Box
                                      key={`variant-img-${index}`}
                                      component="img"
                                      src={img}
                                      alt={`${variant.title} image ${
                                        index + 1
                                      }`}
                                      sx={{
                                        width: "100%",
                                        height: 200,
                                        objectFit: "cover",
                                      }}
                                      onError={(e) =>
                                        (e.target.src = dummyImage)
                                      }
                                    />
                                  ) : (
                                    <Box
                                      sx={{
                                        backgroundColor: "#f0f0f0",
                                        width: "100%",
                                        height: 200,
                                      }}
                                    ></Box>
                                  )}
                                </>
                              ))}
                            </Slider>
                          </CardContent>
                          <CardContent sx={{ flexGrow: 1 }}>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 600,
                                mb: { xs: 0.5, sm: 1 },
                              }}
                            >
                              {variant.name || ""}
                            </Typography>
                            <Box
                              display="flex"
                              alignItems="center"
                              gap={1}
                              sx={{ mb: { xs: 0.5, sm: 1 } }}
                            >
                              <BedDoubleIcon />
                              <Typography
                                variant="body2"
                                sx={{
                                  fontSize: {
                                    xs: "0.9rem", // mobile
                                    sm: "1rem", // tablet
                                    md: "1rem", // desktop
                                    lg: "1rem", // large screens
                                  },
                                }}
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
                              sx={{
                                fontWeight: 600,
                                mb: { xs: 0.5, sm: 1 },
                              }}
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
                                sx={{
                                  fontSize: {
                                    xs: "0.9rem",
                                    sm: "1rem",
                                    md: "1rem",
                                    lg: "1rem",
                                  },
                                }}
                              >
                                {variant.totalmember} {t("singleCategory.adults")}
                              </Typography>
                            </Box>
                            <Box display="flex" alignItems="center" mb={1}>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontSize: {
                                    xs: "0.9rem",
                                    sm: "1rem",
                                    md: "1rem",
                                    lg: "1rem",
                                  },
                                }}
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
                            <Box display="flex" alignItems="center" mb={0.5}>
                              <CreditCardIcon fontSize="small" sx={{ mr: 1 }} />
                              <Typography
                                variant="body2"
                                sx={{
                                  fontSize: {
                                    xs: "0.9rem",
                                    sm: "1rem",
                                    md: "1rem",
                                    lg: "1rem",
                                  },
                                }}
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
                                  sx={{
                                    fontSize: {
                                      xs: "0.9rem",
                                      sm: "1rem",
                                      md: "1rem",
                                      lg: "1rem",
                                    },
                                  }}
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
                                // mb={1}
                              >
                                <Checkbox
                                  checked={item.include}
                                  onChange={(e) =>
                                    handleSelectExtraServices(
                                      variant.id,
                                      item.id,
                                      e.target.checked
                                    )
                                  }
                                  sx={{
                                    color: "#00C29B",
                                    left: "-10px",
                                    "&.Mui-checked": {
                                      color: "#00C29B",
                                    },
                                    "& .MuiSvgIcon-root": {
                                      fontSize: 25,
                                    },
                                  }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontSize: {
                                      xs: "0.9rem",
                                      sm: "1rem",
                                      md: "1rem",
                                      lg: "1rem",
                                    },
                                    marginLeft: "-11px",
                                  }}
                                >
                                  {item.title} (+{item.price}€)
                                </Typography>
                              </Box>
                            ))}
                            <Divider
                              sx={{
                                flexGrow: 1,
                                height: "1px",
                                backgroundColor: "#919191",
                                opacity: 0.1,
                                mb: { xs: 0.5, sm: 1 },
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
                              pt: { xs: 0.5, sm: 2 },
                            }}
                          >
                            <Typography
                              component="span"
                              sx={{
                                fontWeight: "bold",
                                fontSize: { xs: "1rem", sm: "1rem" },
                                mr: 1,
                              }}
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
                          <Box sx={{ p: 3 }}>
                            <Button
                              variant="contained"
                              fullWidth
                              onClick={() => handleCardSelect(variant)}
                              sx={{
                                backgroundColor: "#00C29B",
                                color: "white",
                                borderRadius: 2,
                                fontWeight: "700",
                                "&:hover": {
                                  backgroundColor: "#00C29B",
                                  boxShadow: "none",
                                },
                                boxShadow: "none",
                                textTransform: "none",
                                fontSize: {
                                  xs: "0.9rem", // mobile
                                  sm: "1rem", // tablet
                                  md: "1.1rem", // desktop
                                  lg: "1.2rem", // large screens
                                },
                                padding: {
                                  xs: "10px 10px", // mobile
                                  sm: "10px 12px", // tablet
                                  md: "14px 14px", // desktop
                                  lg: "15px 15px", // large screens
                                },
                              }}
                            >
                               {t("singleCategory.selectRoom")}
                            </Button>
                          </Box>
                        </Card>
                      </Grid>
                    );
                  })
                ) : (
                  <Grid item xs={12}>
                    <Typography
                      variant="h6"
                      textAlign="center"
                      sx={{ py: 4, color: "#888" }}
                    >
                       {t("singleCategory.noAvailableRooms")}
                    </Typography>
                  </Grid>
                )}
              </Grid>
              {/* Included */}
              <Box
                sx={{
                  mt: { xs: 1, sm: 2, md: 3 },
                  mb: { xs: 1, sm: 1.5, md: 2 },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: {
                      xs: "1rem",
                      sm: "1.2rem",
                      md: "1.3rem",
                      lg: "1.3rem",
                    },
                    mb: { xs: 0.5, sm: 2 },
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
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 2,
                      color: "#000000",
                      "&:hover": { backgroundColor: "rgb(228, 225, 225)" },
                    }}
                  >
                    <ChevronLeftIcon />
                  </IconButton>
                  {Array.isArray(selectedRoom?.features) &&
                    selectedRoom.features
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
                                src={item?.icon}
                                alt={item?.name}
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
                                }}
                              >
                                {item?.name}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                      ))}
                  <IconButton
                    onClick={handleIncludedNext}
                    sx={{
                      position: "absolute",
                      right: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 2,
                      color: "#000000",
                      "&:hover": { backgroundColor: "rgb(228, 225, 225)" },
                    }}
                  >
                    <ChevronRightIcon />
                  </IconButton>
                </Grid>
              </Box>
              <Box sx={{ mt: { xs: 2, sm: 4 }, mb: { xs: 1, sm: 2 } }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: {
                      xs: "1rem",
                      sm: "1rem",
                      md: "1.2rem",
                      lg: "1.2rem",
                    },
                    mb: { xs: 1, sm: 2 },
                  }}
                >
                   {t("singleCategory.aboutRoom")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: {
                      xs: "1rem",
                      sm: "1rem",
                      md: "1.2rem",
                      lg: "1.2rem",
                    },
                    mb: { xs: 0.5, sm: 1 },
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
                  mt: { xs: 2, sm: 3, md: 4 }, // smaller margin on mobile, bigger on desktop
                  mb: { xs: 2, sm: 3, md: 4 },
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: { xs: 1, sm: 2, md: 3 },
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: {
                        xs: "0.9rem",
                        sm: "1rem",
                        md: "1.1rem",
                        lg: "1.2rem",
                      },
                    }}
                  >
                    {t("singleCategory.totalPrice")}: {totalPrice || "0"} €
                  </Typography>

                  {selectedTime && (
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: {
                          xs: "0.9rem",
                          sm: "1rem",
                          md: "1.1rem",
                          lg: "1.2rem",
                        },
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
                      boxShadow: "none",
                    },
                    boxShadow: "none",
                  }}
                  onClick={openCustomerDetailsDialog}
                >
                   {t("singleCategory.bookThisRoom")}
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

export default TravelHotelDetails;
