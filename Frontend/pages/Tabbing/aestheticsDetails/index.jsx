import { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  CardMedia,
  Dialog,
  DialogContent,
  CircularProgress,
  Grid,
  Container,
  Button,
  IconButton,
  Paper,
} from "@mui/material";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import UserFooter from "@/pages/footer/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAestheticsData,
  fetchAvailableAestheticSlots,
} from "../../../store/hotelDetails/action";
import CustomerDetailsDialog from "@/pages/commanView/customerDetailsDialog/customerDetailsDialog";
import { useSearchParams } from "next/navigation";
import { AccessTime, Close, CalendarToday } from "@mui/icons-material";
import StarIcon from "@mui/icons-material/Star";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import CommanViewDetails from "../commanViewDetails";
import TopBreadcrumb from "../commonNavigation/TopBreadcrumb";
import { useTranslation } from "react-i18next";
const AestheticsDetails = () => {
  const {t}=useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const [openGallery, setOpenGallery] = useState(false);
  const [loading, setLoading] = useState(false);
  const [customerDetailsDialogOpen, setCustomerDetailsDialogOpen] =
    useState(false);
  const [members, setMembers] = useState(1);
  const productId = searchParams.get("productId");
  const categorySlugs = searchParams.get("categorySlugs");
  const subCategoryslugs = searchParams.get("subCategoryslugs");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");
  const [showCalendarTime, setShowCalendarTime] = useState(false);
  const calendarRef = useRef(null);
  const [prepareData, setPrepareData] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);
  const { hotelDetails } = useSelector((state) => state.hotelDetails);
  const dummyImage = "/dummy.png";
  const [imageData, setImageData] = useState({
    main: dummyImage,
    horizontal: Array.from({ length: 5 }, () => dummyImage),
    gallery: Array.from({ length: 5 }, () => dummyImage),
  });
  const [hotelData, setHotelData] = useState({});
  const formatDateYYYYMMDD = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const [availableTimes, setAvailableTimes] = useState([]);

  useEffect(() => {
    if (productId) {
      dispatch(fetchAestheticsData(productId));
    }
    const today = new Date();
    const dateSend = formatDateYYYYMMDD(today);
    fetchAvailableSlots(dateSend, today);
  }, []);

  useEffect(() => {
    if (hotelDetails?.data) {
      setHotelData(hotelDetails.data);
      const galleryImages = Array.isArray(hotelDetails?.data?.gallery_images)
        ? hotelDetails?.data?.gallery_images
        : [];
      const updatedImageData = {
        main: hotelDetails?.data?.image
          ? getValidImage(hotelDetails?.data?.image)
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
      setTotalPrice(hotelDetails?.data?.promotional_price);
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
  const fetchAvailableSlots = (dateSend, dateChange) => {
    setAvailableTimes([]);
    const sendPaylod = {
      product_id: productId,
      date: dateSend,
    };
    dispatch(
      fetchAvailableAestheticSlots(sendPaylod, (response, error) => {
        if (response?.statusCode === 200) {
          const currentDateTime = new Date();
          currentDateTime.setSeconds(0, 0);
          const selectedDateOnly = new Date(dateChange);
          selectedDateOnly.setHours(0, 0, 0, 0);
          // Compare only the date parts (at 00:00)
          const isPastDate =
            selectedDateOnly.getTime() < new Date().setHours(0, 0, 0, 0);
          const isToday =
            selectedDateOnly.toDateString() === currentDateTime.toDateString();

          var timesPerDate = response?.time_slots.map((timeStr) => {
            let [hours, minutes] = timeStr.split(":").map(Number);
            const timeDate = new Date(dateChange);
            timeDate.setHours(hours, minutes, 0, 0);
            const disabled = isPastDate || (isToday && timeDate <= new Date());

            return {
              time: timeStr,
              disabled,
            };
          });
          setAvailableTimes(timesPerDate);
        } else {
          toast.error(response?.message);
        }
      })
    );
  };

  const handleClickDate = (value) => {
    setSelectedDate(value);
    setShowCalendar(false);
    setSelectedTime("");
    const dateSend = formatDateYYYYMMDD(value);
    fetchAvailableSlots(dateSend, value);
  };

  const handleOpenGallery = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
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
    let bookingDate = selectedDate
      ? (() => {
          const d = new Date(selectedDate);
          const year = d.getFullYear();
          const month = String(d.getMonth() + 1).padStart(2, "0");
          const day = String(d.getDate()).padStart(2, "0");
          return `${year}-${month}-${day}`;
        })()
      : "";

    if (bookingDate === "") {
      toast.error(t("singleCategory.validation.pleaseselectDate"), {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    if (!selectedTime) {
      toast.error(t("singleCategory.validation.selectTimeSlot"), {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const unitPrice = hotelData?.price_onsite || 0;
    const vatRatePercent = hotelData?.vat_rate || 0;
    const discount = hotelData?.discount || 0;
    const baseAmount = unitPrice * members;
    const discountGrandTotal = (baseAmount * discount) / 100;
    const discountedBaseAmount = baseAmount - discountGrandTotal;
    const vatAmount = (discountedBaseAmount * vatRatePercent) / 100;
    const totalGrandTotal = discountedBaseAmount + vatAmount;
    const subtotal = baseAmount;

    setPrepareData({
      platform_company: {
        logo: hotelDetails.data.platform_company?.logo || "",
        representative:
          hotelDetails.data.platform_company?.representative || "",
        company_name: hotelDetails.data.platform_company?.company_name || "",
        address: hotelDetails.data.platform_company?.address || "",
      },
      companyDetails: {
        company_name: hotelDetails.data.company?.company_name || "",
        company_address: hotelDetails.data.company?.company_address || "",
        company_id: hotelDetails.data.company?.company_id || "",
        company_profile_photo:
          hotelDetails.data.company?.company_profile_photo || "",
      },
      customerDetails: {
        name: authUserData?.user?.username || "",
        address: authUserData?.user?.automatic_address?.address1 || "",
        phone: authUserData?.user?.phone || "",
      },
      bookingDetails: {
        bookingDate: bookingDate,
        slot: selectedTime,
        fullName: authUserData?.user?.username || "",
        email: authUserData?.user?.email || "",
        phone: authUserData?.user?.phone || "",
        countryCode: authUserData?.user?.countryCode || "",
        number_of_people: members,
      },
      order_id: hotelDetails.data.id || "",
      order_type: hotelDetails.data.product_type || "",
      created_at: hotelDetails.data.availabilityDate || "",
      items: [
        {
          name: hotelData?.product_name,
          quantity: members,
          vatRate: vatAmount,
          unit_price: unitPrice,
          subtotal: subtotal,
        },
      ],
      pricing: {
        subtotal: subtotal,
        discount: discountGrandTotal,
        vatRate: vatAmount,
        total_price: totalGrandTotal,
      },
    });
    setCustomerDetailsDialogOpen(true);
  };

  const closeCustomerDetailsDialog = () => {
    setCustomerDetailsDialogOpen(false);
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
                              top: "75%",
                              left: "66%",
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
                    {hotelData?.product_name}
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
                      {/* {hotelData?.company?.company_ratings}{" "} */}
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
              <Box mt={{ xs: 1, sm: 3 }}>
                <Box
                  display="flex"
                  flexWrap="wrap"
                  gap={2}
                  mb={{ xs: 1, sm: 2 }}
                >
                  {/* Date Box */}
                  <Box
                    onClick={() => {
                      setShowCalendarTime(false);
                      setShowCalendar(!showCalendar);
                    }}
                    sx={{
                      border: "1px solid #ddd",
                      borderRadius: "12px",
                      padding: "16px",
                      minWidth: { xs: "100%", sm: "300px" },
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1}>
                      <CalendarToday sx={{ fontSize: 20 }} />
                      <Typography fontWeight={500} fontSize="0.9rem">
                         {t("singleCategory.date")}
                      </Typography>
                    </Box>

                    <Typography
                      fontWeight={500}
                      fontSize="0.9rem"
                      color="text.secondary"
                    >
                      {selectedDate
                        ? selectedDate.toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })
                        : t("singleCategory.commonSearch.selectDate")}
                    </Typography>
                  </Box>
                  {/* Time Box */}
                  <Box
                    sx={{
                      border: "1px solid #ddd",
                      borderRadius: "12px",
                      padding: "16px",
                      minWidth: { xs: "100%", sm: "300px" },
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      backgroundColor: "#fff",
                    }}
                  >
                    <Box
                      display="flex"
                      alignItems="flex-start"
                      gap={1}
                      sx={{ cursor: "pointer" }}
                      onClick={() => {
                        setShowCalendarTime(!showCalendarTime);
                        setShowCalendar(false);
                      }}
                    >
                      <AccessTime sx={{ fontSize: 24 }} />
                      <Box>
                        <Typography
                          fontWeight={500}
                          fontSize="0.9rem"
                          color="text.secondary"
                          pt={0.4}
                        >
                          {selectedTime && selectedTime !== ""
                            ? selectedTime
                            : t("singleCategory.selectTimePlaceholder")}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    width: {
                      xs: "350px",
                      sm: "550px",
                      md: "920px",
                      lg: "930px",
                    },
                  }}
                >
                  {showCalendar && (
                    <Box sx={{ position: "relative" }}>
                      <Paper
                        elevation={3}
                        ref={calendarRef}
                        sx={{
                          position: "absolute",
                          top: "0px",
                          zIndex: 10,
                          width: {
                            sm: "320px",
                            xs: "280px",
                          },
                          borderRadius: "8px",
                          overflow: "hidden",
                          left: {
                            xs: "50%",
                            sm: "0px",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            "& .react-calendar": {
                              width: "100%",
                              border: "none",
                              padding: "5px",
                              fontFamily: "Roboto, sans-serif",
                            },
                            "& .react-calendar__navigation": {
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "0 10px",
                            },
                            "& .react-calendar__navigation button": {
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontWeight: "600",
                              padding: "8px",
                              backgroundColor: "#fff",
                            },
                            "& .react-calendar__navigation__prev2-button, \
                                                    .react-calendar__navigation__next2-button":
                              {
                                display: "none",
                              },
                            "& .react-calendar__navigation__label": {
                              fontWeight: "bold",
                              fontSize: "1rem",
                              color: "#333",
                            },
                            "& .react-calendar__tile": {
                              backgroundColor: "#fff",
                              border: "none",
                              borderRadius: "8px",
                              padding: "16px",
                              textAlign: "center",
                              cursor: "pointer",
                            },
                            "& .react-calendar__tile--active": {
                              backgroundColor: "#00C29B",
                              color: "#fff",
                              fontWeight: "bold",
                            },
                          }}
                        >
                          <Calendar
                            onChange={handleClickDate}
                            value={selectedDate}
                            view="month"
                            maxDetail="month"
                            minDetail="year"
                          />
                        </Box>
                      </Paper>
                    </Box>
                  )}
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    width: {
                      xs: "100%",
                      sm: "550px",
                      md: "920px",
                      lg: "930px",
                    },
                    position: "relative",
                  }}
                >
                  {showCalendarTime && (
                    <Paper
                      elevation={3}
                      ref={calendarRef}
                      sx={{
                        position: "absolute",
                        top: 0,
                        zIndex: 10,
                        width: {
                          xs: "100%",
                          sm: "420px",
                        },
                        left: {
                          xs: "0px",
                          sm: "27%",
                        },
                        borderRadius: "16px",
                        padding: 2,
                        backgroundColor: "#fff",
                        boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
                      }}
                    >
                      <Typography
                        fontWeight={600}
                        fontSize="0.95rem"
                        mb={2}
                        textAlign="center"
                        color="#333"
                      >
                        {selectedDate
                          ? selectedDate.toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : t("singleCategory.chooseDate")}
                      </Typography>

                      <Grid container spacing={1}>
                        {availableTimes?.map(({ time, disabled }, idx) => (
                          <Grid item xs={6} sm={3} key={idx}>
                            <Box
                              onClick={
                                !disabled
                                  ? () => {
                                      setSelectedTime(time);
                                      setShowCalendarTime(false);
                                    }
                                  : undefined
                              }
                              sx={{
                                textAlign: "center",
                                py: 1.2,
                                borderRadius: "10px",
                                cursor: disabled ? "not-allowed" : "pointer",
                                border:
                                  selectedTime === time
                                    ? "2px solid #00C29B"
                                    : "1px solid #ddd",
                                backgroundColor: disabled
                                  ? "#e0e0e0"
                                  : selectedTime === time
                                  ? "#00C29B"
                                  : "#fff",
                                color: disabled
                                  ? "#888"
                                  : selectedTime === time
                                  ? "#fff"
                                  : "#000",
                                opacity: disabled ? 0.6 : 1,
                                transition: "all 0.3s ease",
                              }}
                            >
                              <Typography fontWeight="600" variant="body2">
                                {time}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Paper>
                  )}
                </Box>
              </Box>

              <Box
                sx={{
                  mt: { xs: 0.5, sm: 4, md: 4, lg: 4 },
                  mb: { xs: 0.5, sm: 2, md: 2, lg: 2 },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "1.2rem", sm: "1.3rem" },
                    mb: { xs: 1, sm: 2, md: 2, lg: 2 },
                  }}
                >
                   {t("common.description")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.2rem" },
                    mb: { xs: 0.5, sm: 1, md: 1, lg: 1 },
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
                      {isNaN(Number(totalPrice))
                        ? "0.00"
                        : Number(totalPrice).toFixed(2)}{" "}
                      €
                    </span>
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography>
                      {selectedDate?.toLocaleDateString("en-US", {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </Typography>
                    <Typography sx={{ color: "grey.500" }}>|</Typography>
                    <Typography>{selectedTime}</Typography>
                  </Box>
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
                       boxShadow:"none"
                    },
                     boxShadow:"none"
                  }}
                  onClick={openCustomerDetailsDialog}
                >
                  {t("singleCategory.continue")}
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
                    <Close />
                  </IconButton>
                  {loading ? (
                    <Box display="flex" justifyContent="center" py={5}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <Grid container spacing={{ xs: 1, sm: 2 }}>
                      {imageData?.horizontal.map((src, i) => (
                        <Grid item xs={12} sm={6} md={4} key={`gallery-${i}`}>
                          <CardMedia
                            component="img"
                            image={src}
                            alt={`${
                              hotelData?.product_name || "Gallery"
                            } photo ${i + 1}`}
                            sx={{
                              borderRadius: 1,
                              width: "100%",
                              height: { xs: 120, sm: 150, md: 180 },
                              objectFit: "cover",
                            }}
                            onError={(e) => {
                              e.target.src = dummyImage;
                            }}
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

export default AestheticsDetails;
