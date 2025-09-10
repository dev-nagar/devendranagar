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
  IconButton,
  Button,
  Collapse,
  Paper,
} from "@mui/material";
import {
  Remove,
  Add,
  CalendarToday,
  AccessTime,
  ExpandMore,
} from "@mui/icons-material";
import { CheckCircleOutline } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import UserFooter from "@/pages/footer/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAmusementData,
  fetchAvailableAmusmentChildAnimalExpSlots,
} from "../../../store/hotelDetails/action";
import CustomerDetailsDialog from "@/pages/commanView/customerDetailsDialog/customerDetailsDialog";
import { useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import StarIcon from "@mui/icons-material/Star";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useRouter } from "next/router";
import CommanViewDetails from "../commanViewDetails";
import { Tickets, User } from "lucide-react";
import Calendar from "react-calendar";
import TopBreadcrumb from "../commonNavigation/TopBreadcrumb";
import { useTranslation } from "react-i18next";

const AmusementParkExperience = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [openGallery, setOpenGallery] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedTickets, setSelectedTickets] = useState([]); // [1,2,3]
  const dispatch = useDispatch();
  const [customerDetailsDialogOpen, setCustomerDetailsDialogOpen] =
    useState(false);
  const categorySlugs = searchParams.get("categorySlugs");
  const subCategoryslugs = searchParams.get("subCategorySlugs");
  const productId = searchParams.get("productId");
  const [ticketQuantities, setTicketQuantities] = useState({});
  const [prepareData, setPrepareData] = useState({});
  const { hotelDetails } = useSelector((state) => state.hotelDetails);
  const [expanded, setExpanded] = useState({});
  const calendarRef = useRef(null);
  const dummyImage = "/dummy.png";
  const [hotelData, setHotelData] = useState({});
  const [imageData, setImageData] = useState({
    main: dummyImage,
    horizontal: Array.from({ length: 5 }, () => dummyImage),
    gallery: Array.from({ length: 5 }, () => dummyImage),
  });
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showCalendarTime, setShowCalendarTime] = useState(false);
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
      dispatch(fetchAmusementData(productId));
    }
    const today = new Date();
    const dateSend = formatDateYYYYMMDD(today);
    fetchAvailableSlots(dateSend, today);
  }, []);

  const tickets = hotelData?.ticket || [];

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
      fetchAvailableAmusmentChildAnimalExpSlots(
        sendPaylod,
        (response, error) => {
          if (response?.statusCode === 200) {
            const currentDateTime = new Date();
            currentDateTime.setSeconds(0, 0);
            const selectedDateOnly = new Date(dateChange);
            selectedDateOnly.setHours(0, 0, 0, 0);
            // Compare only the date parts (at 00:00)
            const isPastDate =
              selectedDateOnly.getTime() < new Date().setHours(0, 0, 0, 0);
            const isToday =
              selectedDateOnly.toDateString() ===
              currentDateTime.toDateString();

            var timesPerDate = response?.available_slots.map((timeStr) => {
              const convertTo24 = convertTo24HourFormat(timeStr);

              let [hours, minutes] = convertTo24.split(":").map(Number);
              const timeDate = new Date(dateChange);
              timeDate.setHours(hours, minutes, 0, 0);
              const disabled =
                isPastDate || (isToday && timeDate <= new Date());

              return {
                time: timeStr,
                disabled,
              };
            });
            setAvailableTimes(timesPerDate);
          } else {
            toast.error(response?.message);
          }
        }
      )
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
  const convertTo24HourFormat = (time12h) => {
    if (!time12h || typeof time12h !== "string") return "";
    const [time, modifier] = time12h.trim().split(" ");
    if (!time || !modifier) return "";

    let [hours, minutes] = time.split(":").map(Number);

    if (modifier.toUpperCase() === "PM" && hours < 12) {
      hours += 12;
    } else if (modifier.toUpperCase() === "AM" && hours === 12) {
      hours = 0;
    }
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}`;
  };
  const openCustomerDetailsDialog = () => {
    const authData = localStorage.getItem("Authuserdetails");
    const authUserData = authData ? JSON.parse(authData) : null;

    if (authUserData == null) {
      router.push("/login");
      return;
    }
    if (selectedTickets.length === 0) {
      toast.error(t("singleCategory.validation.pleaseselectDate"), {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const availabilityDate = hotelData?.availabilityDate || "";
    let bookingDate = "";
    if (availabilityDate) {
      const parsedDate = new Date(availabilityDate);
      bookingDate = parsedDate.toISOString().split("T")[0];
    }
    if (!selectedTime) {
      toast.error(t("singleCategory.validation.selectTimeSlot"), {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    const formattedTime = convertTo24HourFormat(selectedTime);
    const numberOfPeople = Object.values(ticketQuantities).reduce(
      (sum, qty) => sum + qty,
      0
    );

    const prepareDataCalculate = selectedTickets.map((ticketId) => {
      const ticket = ticketQuantities[ticketId]; // Correct way to access from object
      return {
        ticket_type: subCategoryslugs,
        ticket_id: ticket?.ticket_id || ticketId,
        ticket_name: ticket?.ticket_name || "",
        quantity_child: Number(ticket?.child) || 0,
        quantity_adult: Number(ticket?.adult) || 0,
        unit_price_child: Number(ticket?.childPrice) || 0,
        unit_price_adult: Number(ticket?.adultPrice) || 0,
        vatRate: Number(hotelData?.vat_rate) || 0,
      };
    });

    // console.log('prepareDataCalculate',prepareDataCalculate)

    const finalTickets = calculateFinalTickets(prepareDataCalculate);
    //console.log('finalTickets',finalTickets)

    const grandSubtotal = finalTickets.reduce(
      (sum, item) => sum + item.subtotalChildAndAdult,
      0
    );
    const vatRateTotal = finalTickets.reduce(
      (sum, item) => sum + item.vatRate,
      0
    );

    const discount = Number(hotelData?.discount) || 0;
    const grandDiscountTotal = Number((grandSubtotal * discount) / 100);
    const grandTotal = Number(grandSubtotal + vatRateTotal);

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
        fullName: authUserData?.user?.username || "",
        email: authUserData?.user?.email || "",
        phone: authUserData?.user?.phone || "",
        countryCode: authUserData?.user?.countryCode || "",
        bookingDate: bookingDate,
        slot: formattedTime,
        memberCount: numberOfPeople,
        tickets: prepareDataCalculate,
      },
      order_id: hotelDetails.data.id || "",
      order_type: hotelDetails.data.product_type || "",
      created_at: hotelDetails.data.availabilityDate || "",
      items: finalTickets,
      pricing: {
        subtotal: grandSubtotal,
        discount: grandDiscountTotal,
        vatRate: vatRateTotal,
        total_price: grandTotal,
      },
    });
    setCustomerDetailsDialogOpen(true);
  };

  const calculateFinalTickets = (data) => {
    return data.map((item) => {
      const basePriceChild =
        item.quantity_child * parseFloat(item.unit_price_child);
      //const vatAmount = (basePriceChild *  Number(hotelData?.vat_rate)) / 100;
      const totalPriceChild = basePriceChild;

      const basePriceAdult =
        item.quantity_adult * parseFloat(item.unit_price_adult);
      const totalPriceAdult = basePriceAdult;
      return {
        ...item,
        name: hotelData?.product_name,
        ticket_name: item.ticket_name,
        vatRate: 0, //parseFloat(vatAmount.toFixed(2)),
        quantity_child: item.quantity_child,
        quantity_adult: item.quantity_adult,
        unit_price_child: item.unit_price_child,
        unit_price_adult: item.unit_price_adult,
        subtotalChild: parseFloat(totalPriceChild.toFixed(2)),
        subtotalAdult: parseFloat(totalPriceAdult.toFixed(2)),
        subtotalChildAndAdult: totalPriceChild + totalPriceAdult,
      };
    });
  };

  const closeCustomerDetailsDialog = () => {
    setCustomerDetailsDialogOpen(false);
  };

  const handleIncreaseQuantity = (ticketSingle, type) => {
    const ticketId = ticketSingle.id;
    //const ticket = tickets.find((t) => t.id === ticketId);
    //const max = type === "adult" ? ticket.quantityAdult : ticket.quantityChild;

    setTicketQuantities((prev) => {
      const current = prev[ticketId]?.[type] || 0;
      //   const newQty = Math.min(current + 1, max);
      const newQty = Math.min(current + 1, 10000);
      const updatedQuantities = {
        ...prev,
        [ticketId]: {
          ...prev[ticketId],
          [type]: newQty,
          childPrice: ticketSingle.childPrice,
          adultPrice: ticketSingle.adultPrice,
          ticket_id: ticketId,
          ticket_name: ticketSingle.name,
        },
      };
      // Update selectedTickets
      if (
        newQty > 0 ||
        updatedQuantities[ticketId].adult > 0 ||
        updatedQuantities[ticketId].child > 0
      ) {
        setSelectedTickets((prev) =>
          prev.includes(ticketId) ? prev : [...prev, ticketId]
        );
      } else {
        setSelectedTickets((prev) => prev.filter((id) => id !== ticketId));
      }
      return updatedQuantities;
    });

    console.log("ticketQuantities", ticketQuantities, ticketSingle);
  };

  const handleDecreaseQuantity = (ticketSingle, type) => {
    const ticketId = ticketSingle.id;
    setTicketQuantities((prev) => {
      const current = prev[ticketId]?.[type] || 0;
      const newQty = Math.max(current - 1, 0);
      const updatedQuantities = {
        ...prev,
        [ticketId]: {
          ...prev[ticketId],
          [type]: newQty,
          childPrice: ticketSingle.childPrice,
          adultPrice: ticketSingle.adultPrice,
          ticket_id: ticketId,
          ticket_name: ticketSingle.name,
        },
      };
      // Update selectedTickets
      if (
        newQty === 0 &&
        updatedQuantities[ticketId].adult === 0 &&
        updatedQuantities[ticketId].child === 0
      ) {
        setSelectedTickets((prev) => prev.filter((id) => id !== ticketId));
      }
      return updatedQuantities;
    });
  };

  // Calculate total price based on selected tickets and their quantities
  const totalPrice = Object.entries(ticketQuantities).reduce(
    (total, [ticketId, qty]) => {
      const ticket = tickets.find((t) => t.id === parseInt(ticketId));
      if (!ticket) return total;
      const adultTotal = parseFloat(ticket.adultPrice) * (qty.adult || 0);
      const childTotal = parseFloat(ticket.childPrice) * (qty.child || 0);
      return total + adultTotal + childTotal;
    },
    0
  );

  const handleToggleDetails = (ticketId) => {
    setExpanded((prev) => ({
      ...prev,
      [ticketId]: !prev[ticketId],
    }));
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
              <Grid
                container
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  mb: { xs: 1, sm: 2 },
                  mt: { xs: 1, sm: 2 },
                }}
              ></Grid>
              <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                <Grid item xs={12} md={6} style={{ paddingLeft: "4px" }}>
                  <CardMedia
                    component="img"
                    src={imageData.main}
                    alt="Main Concert View"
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
                              top: { lg: "75%", xs: "60%" },
                              right: { lg: "3%", xs: "1%" },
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

              {/* Details Section */}
              <Grid container spacing={2} mt={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "",
                      fontSize: { xs: 16, sm: 16, md: 18 },
                    }}
                  >
                    {hotelData?.product_name || t("singleCategory.concertName")}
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
                    {[
                      ...Array(
                        Math.floor(hotelData?.company?.company_ratings || 0)
                      ),
                    ].map((_, i) => (
                      <StarIcon
                        key={i}
                        sx={{ color: "#FFC107", fontSize: 20, mr: 0.5 }}
                      />
                    ))}
                    {hotelData?.company?.company_ratings % 1 !== 0 && (
                      <StarHalfIcon
                        sx={{ color: "#FFC107", fontSize: 20, mr: 1 }}
                      />
                    )}
                    <Typography variant="body2" color="text.secondary">
                      {hotelData?.company?.company_ratings} (
                      {hotelData?.total_ratings || 0} {t("singleCategory.reviews")})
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
                    {hotelData?.description || t("singleCategory.noDescriptionAvailable")}
                  </Typography>
                </Grid>
              </Grid>

              {/* New Booking Section */}
              <Grid container spacing={4} mt={3}>
                {/* Left Column - Date and Tickets */}
                <Grid item xs={12} md={6}>
                  {/* Date Section */}
                  <Box mt={{ xs: 2, sm: 3 }}>
                    <Box display="flex" flexWrap="wrap" gap={2} mb={2}>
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
                                minDate={new Date()}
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
                                    cursor: disabled
                                      ? "not-allowed"
                                      : "pointer",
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

                  {/* About Section */}
                  <Box>
                    <Box sx={{ mb: { xs: 2, sm: 4 } }}>
                      <Typography variant="h6" fontWeight="bold" mb={2}>
                        {t("singleCategory.about")}
                      </Typography>
                      <Typography variant="body1" lineHeight={1.6}>
                        {hotelData?.description}
                      </Typography>
                    </Box>

                    {/* Included Section */}
                    <Box sx={{ mb: { xs: 2, sm: 4 }, mt: { xs: 1, sm: 2 } }}>
                      <Typography variant="h6" fontWeight="bold" mb={2}>
                        {t("singleCategory.included")}
                      </Typography>
                      {hotelData?.include?.length > 0 ? (
                        hotelData.include.map((item, index) => (
                          <Box
                            key={index}
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              mb: 1,
                            }}
                          >
                            <CheckCircleOutline
                              sx={{ color: "green", mr: 1, mt: 0.5 }}
                            />
                            <Typography
                              variant="body1"
                              fontWeight="bold"
                              lineHeight={1.6}
                            >
                              {item}
                            </Typography>
                          </Box>
                        ))
                      ) : (
                        <Typography variant="body1" color="text.secondary">
                          {t("singleCategory.noInclusions")}
                        </Typography>
                      )}
                    </Box>

                    {/* Important Information Section */}
                    <Box sx={{ mt: { xs: 1, sm: 3 } }}>
                      <Typography variant="h6" fontWeight="bold" mb={1}>
                        {t("singleCategory.importantInformation")}
                      </Typography>
                      {(hotelData?.importantInformation || []).map(
                        (info, index) => (
                          <Typography
                            key={index}
                            variant="body1"
                            fontWeight="medium"
                            color="#000"
                            mb={2}
                          >
                            {info}
                          </Typography>
                        )
                      )}
                    </Box>
                  </Box>
                </Grid>

                {/* Right Column - Tickets */}
                <Grid item xs={12} md={6}>
                  <Box
                    sx={{ mb: { xs: 2, sm: 4 } }}
                    border={1}
                    padding={2}
                    borderColor={"#e0e0e0"}
                    borderRadius={4}
                  >
                    {/* Ticket Section Header */}
                    <Box
                      display="flex"
                      alignItems="center"
                      mb={{ xs: 2, sm: 3 }}
                      pb={1.5}
                      sx={{ borderBottom: "1px solid #e0e0e0" }}
                    >
                      <Tickets sx={{ mr: 1, fontSize: 24, color: "#333" }} />
                      <Typography
                        ml={2}
                        variant="h6"
                        fontWeight="bold"
                        sx={{ color: "#000" }}
                      >
                        {t("singleCategory.selectTicket")}
                      </Typography>
                    </Box>

                    {/* Scrollable Ticket List */}
                    <Box
                      sx={{
                        maxHeight: tickets.length > 3 ? "400px" : "auto",
                        overflowY: tickets.length > 3 ? "auto" : "visible",
                        pr: tickets.length > 3 ? 2 : 0,
                        "&::-webkit-scrollbar": {
                          width: "6px",
                        },
                        "&::-webkit-scrollbar-thumb": {
                          backgroundColor: "#ccc",
                          borderRadius: "3px",
                        },
                      }}
                    >
                      {tickets.map((ticket) => (
                        <Box
                          key={ticket.id}
                          sx={{
                            mb: 2,
                            p: { xs: 1, sm: 2 },
                            borderBottom: "1px solid #e0e0e0",
                            backgroundColor: "#fff",
                          }}
                        >
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={1}
                          >
                            <Box>
                              <Typography
                                variant="body1"
                                fontWeight="bold"
                                sx={{
                                  color: "#000",
                                  fontSize: "1rem",
                                  mb: 0.5,
                                }}
                              >
                                {ticket.name}
                              </Typography>
                            </Box>
                          </Box>

                          {/* Adult Ticket */}
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={1}
                          >
                            <Typography>
                              {t("singleCategory.commonSearch.adult")} - {parseFloat(ticket.adultPrice).toFixed(2)}{" "}
                              €/–
                            </Typography>
                            <Box display="flex" alignItems="center" gap={1}>
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleDecreaseQuantity(ticket, "adult")
                                }
                                disabled={
                                  ticketQuantities[ticket.id]?.adult <= 0
                                }
                              >
                                <Remove fontSize="small" />
                              </IconButton>
                              <Typography>
                                {ticketQuantities[ticket.id]?.adult || 0}
                              </Typography>
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleIncreaseQuantity(ticket, "adult")
                                }
                                disabled={
                                  ticketQuantities[ticket.id]?.adult >=
                                  ticket.quantityAdult
                                }
                              >
                                <Add fontSize="small" />
                              </IconButton>
                            </Box>
                          </Box>

                          {/* Child Ticket */}
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                          >
                            <Typography>
                              {t("singleCategory.commonSearch.child")} - {parseFloat(ticket.childPrice).toFixed(2)}{" "}
                              €/–
                            </Typography>
                            <Box display="flex" alignItems="center" gap={1}>
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleDecreaseQuantity(ticket, "child")
                                }
                              // disabled={
                              //   ticketQuantities[ticket.id]?.child <= 0
                              // }
                              >
                                <Remove fontSize="small" />
                              </IconButton>
                              <Typography>
                                {ticketQuantities[ticket.id]?.child || 0}
                              </Typography>
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleIncreaseQuantity(ticket, "child")
                                }
                              // disabled={
                              //   ticketQuantities[ticket.id]?.child >=
                              //   ticket.quantityChild
                              // }
                              >
                                <Add fontSize="small" />
                              </IconButton>
                            </Box>
                          </Box>

                          {/* Details + Availability */}
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="flex-start"
                          >
                            <Box sx={{ flex: 1, pr: 2 }}>
                              <Button
                                variant="text"
                                size="small"
                                onClick={() => handleToggleDetails(ticket.id)}
                                sx={{
                                  textTransform: "none",
                                  color: "#555",
                                  fontSize: "0.875rem",
                                  fontWeight: "500",
                                  p: 0,
                                  "&:hover": {
                                    backgroundColor: "transparent",
                                    textDecoration: "underline",
                                  },
                                }}
                                endIcon={
                                  <ExpandMore
                                    sx={{
                                      transform: expanded[ticket.id]
                                        ? "rotate(180deg)"
                                        : "rotate(0deg)",
                                      transition: "transform 0.2s",
                                      fontSize: "1rem",
                                    }}
                                  />
                                }
                              >
                                {t("singleCategory.details")}
                              </Button>
                              <Collapse in={expanded[ticket.id]}>
                                <Box sx={{ mt: 1 }}>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                      fontSize: {
                                        xs: "0.8rem",
                                        sm: "0.875rem",
                                      },
                                    }}
                                  >
                                    {ticket.description ||
                                      t("singleCategory.noDescription")}
                                  </Typography>
                                </Box>
                              </Collapse>
                            </Box>
                            {/* <Box sx={{ flex: 0.6, textAlign: "right" }}>
                                                            <Typography
                                                                variant="body2"
                                                                sx={{
                                                                    color: "#28a745",
                                                                    fontSize: "0.875rem",
                                                                    fontWeight: 500,
                                                                }}
                                                            >
                                                                Available Tickets:{" "}
                                                                {ticket.quantity -
                                                                    (ticket.current_quantity || 0)}
                                                            </Typography>
                                                        </Box> */}
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Grid>
              </Grid>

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
                  mt: 6,
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "stretch", sm: "center" },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    gutterBottom
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "1rem", sm: "1.2rem", md: "1.2rem" },
                    }}
                  >
                    {t("singleCategory.totalPrice")}: <span>{totalPrice.toFixed(2)} € </span>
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
                <Box>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      width: {
                        xs: "200px",
                        sm: "200px",
                        md: "200px",
                        lg: "200px",
                      },
                      padding: "10px",
                      fontWeight: 600,
                      backgroundColor: "#00C29B",
                      color: "white",
                      textTransform: "capitalize",
                      "&:hover": {
                        backgroundColor: "#00C29B",
                        boxShadow: "none"
                      },
                      boxShadow: "none"
                    }}
                    onClick={openCustomerDetailsDialog}
                  >
                    {t("singleCategory.continue")}
                  </Button>
                </Box>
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
                  {loading ? (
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

export default AmusementParkExperience;
