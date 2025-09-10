import React, { useState } from "react";
import { FaCalendarAlt, FaClock, FaUsers } from "react-icons/fa";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Typography,
} from "@mui/material";
import { Discount } from "@mui/icons-material";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { addNote } from "@/store/promoCode/action";
import { toast } from "react-toastify";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import { useEffect } from "react";
import { date } from "yup";
import { onsiteBookingOptions } from "@/store/shoppingCartListByCompany/action";
import { useTranslation } from "react-i18next";
const CustomDatePicker = ({
  blockedDates = [],
  blockedTimes = [],
  onDateChange,
  onTimeChange,
}) => {
  const {t}=useTranslation();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [selectedTime, setSelectedTime] = useState("");
  const router = useRouter();
  const searchparam = useSearchParams();
  const companyID = searchparam.get("companyId");
  const orderNumber = searchparam.get("orderType");
  const categoryID = searchparam.get("categoryId");
  const [loadingBook, setLoadingBook] = useState(false);
  const dispatch = useDispatch();
  const [timeSlotsAll, setTimeSlotsAll] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [datesStore, setDatessStore] = useState([]);
  const [membersStore, setembersStore] = useState([]);
  
  useEffect(() => {
    if (companyID && categoryID) {
      try {
        const payload = {
          company_id: companyID,
          category_id: categoryID,
        };

        dispatch(
          onsiteBookingOptions(payload, (response, error) => {
            if (response?.statusCode === 200) {
              setTimeSlotsAll(response?.data?.timeSlots);
              setembersStore(response?.data?.members);
              setDatessStore(response?.data?.days);
            } else {
              toast.error(response?.message || "Failed to load cart");
            }
          })
        );
      } catch (err) {
        toast.error(err.message || "An error occurred");
      }
    }
  }, [companyID, categoryID, dispatch]);

  const handleDateClick = (date, filterDate) => {
    setSelectedDate(date);
    if (onDateChange) onDateChange(date);

    const selectedSlot = timeSlotsAll.find((item) => item.date === filterDate);
    setTimeSlots(selectedSlot?.slots || []);
  };
  const handleTimeClick = (time) => {
    setSelectedTime(time);
    if (onTimeChange) onTimeChange(time);
  };

  const handleGuestClick = (count) => {
    setSelectedGuests(count);
  };

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      toast.error("Please select both date and time");
      setLoadingBook(false);
      return;
    }
    console.log("dddddddd");
    // Format the date as YYYY-MM-DD
    const formattedDate = selectedDate;

    const convertTo24Hour = (time12h) => {
      const [time, modifier] = time12h.split(" ");
      let [hours, minutes] = time.split(":");
      if (modifier === "PM" && hours !== "12") {
        hours = String(parseInt(hours, 10) + 12);
      }
      if (modifier === "AM" && hours === "12") {
        hours = "00";
      }
      return `${hours.padStart(2, "0")}:${minutes}`;
    };

    const payload = {
      company_id: companyID,
      order_type_key: orderNumber,
      date: formattedDate,
      time: convertTo24Hour(selectedTime),
      members: selectedGuests,
      category_id: categoryID,
    };
    setLoadingBook(true);
    try {
      dispatch(
        addNote(payload, (response, error) => {
          if (response?.status === true && response?.statusCode === 200) {
            setLoadingBook(false);
            toast.success(response.message);
            router.push(
              `/orderYourWay/orderDetail?companyId=${encodeURIComponent(
                companyID
              )}&categoryId=${encodeURIComponent(
                categoryID
              )}&orderType=${encodeURIComponent(orderNumber)}`
            );
          } else {
            setLoadingBook(false);
            toast.error(response?.message || "Failed to book appointment");
          }
        })
      );
    } catch (error) {
      setLoadingBook(false);
      toast.error("An error occurred while booking appointment");
      console.error("Booking error:", error);
    }
  };

  return (
    <>
      <div style={{ display: "flex" }}>
        <HeaderUser />
        <SidebarUser />
        <Container maxWidth="xl" className="container-main">
          <Box className="container">
            <Box
              sx={{
                textAlign: "center",
                pt: { xs: 1, sm: 5, md: 5 },
                pb: { xs: 1, sm: 5, md: 5 },
              }}
            >
              <Typography variant="h5" component="h4">
                {t("dateTime.onSite")}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: { xs: 2, sm: 3, md: 4 },
                mb: 4,
                justifyContent: { xs: "center", sm: "flex-start" },
              }}
            >
              {/* DATE BOX */}
              <Box
                sx={{
                  flex: "1 1 250px",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  p: 2,
                }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                >
                  <FaCalendarAlt size={18} color="#00C29B" />
                  <Typography
                    sx={{ fontWeight: 600, fontSize: "15px", pt: "5px" }}
                  >
                    {t("dateTime.date")}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {datesStore.map((date, index) => {
                    const isSelected = selectedDate === date.date_value;
                    return (
                      <Button
                        key={index}
                        variant={isSelected ? "contained" : "outlined"}
                        color="success"
                        size="small"
                        onClick={() =>
                          handleDateClick(date.date_value, date.date)
                        }
                        sx={{
                          textTransform: "none",
                          fontSize: "13px",
                          px: 2,
                          py: 1,
                          borderRadius: "6px",
                          color: isSelected ? "white" : "#00C29B",
                          backgroundColor: isSelected
                            ? "#00C29B"
                            : "transparent",
                          borderColor: "#00C29B",
                        }}
                      >
                        {date.date}
                      </Button>
                    );
                  })}
                </Box>
              </Box>
              {/* TIME BOX */}
              <Box
                sx={{
                  flex: "1 1 250px",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  p: 2,
                }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                >
                  <FaClock size={18} color="#00C29B" />
                  <Typography
                    sx={{ fontWeight: 600, fontSize: "15px", pt: "5px" }}
                  >
                    {t("dateTime.time")}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {Array.isArray(timeSlots) && timeSlots.length > 0 ? (
                    timeSlots.map((time, index) => {
                      const isSelected = selectedTime === time?.time;
                      return (
                        <Button
                          key={index}
                          variant={isSelected ? "contained" : "outlined"}
                          color="success"
                          size="small"
                          onClick={() => handleTimeClick(time?.time)}
                          sx={{
                            textTransform: "none",
                            fontSize: "13px",
                            px: 2,
                            py: 1,
                            borderRadius: "6px",
                            color: isSelected ? "white" : "#00C29B",
                            backgroundColor: isSelected
                              ? "#00C29B"
                              : "transparent",
                            borderColor: "#00C29B",
                          }}
                        >
                          {time?.time}
                        </Button>
                      );
                    })
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      {t("dateTime.noTimeAvailable")}
                    </Typography>
                  )}
                </Box>
              </Box>
              {/* GUESTS BOX */}
              <Box
                sx={{
                  flex: "1 1 250px",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  p: 2,
                }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                >
                  <FaUsers size={18} color="#00C29B" />
                  <Typography
                    sx={{ fontWeight: 600, fontSize: "15px", pt: "5px" }}
                  >
                    {t("dateTime.guests")}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {Array.isArray(membersStore) && membersStore.length > 0 ? (
                    membersStore.map((count) => {
                      const isSelected = selectedGuests === count;
                      return (
                        <Button
                          key={count}
                          variant={isSelected ? "contained" : "outlined"}
                          color="success"
                          size="small"
                          onClick={() => handleGuestClick(count)}
                          sx={{
                            textTransform: "none",
                            fontSize: "13px",
                            px: 2,
                            py: 1,
                            borderRadius: "6px",
                            color: isSelected ? "white" : "#00C29B",
                            backgroundColor: isSelected
                              ? "#00C29B"
                              : "transparent",
                            borderColor: "#00C29B",
                          }}
                        >
                          {count}
                        </Button>
                      );
                    })
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                     {t("dateTime.noMembersAvailable")}
                    </Typography>
                  )}
                </Box>
              </Box>
            </Box>

            {/* Confirm Button */}
            <Box sx={{ textAlign: "center", mt: 4 }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleSubmit}
                sx={{
                  backgroundColor: "#00C29B !important",
                  px: 5,
                  py: 1.5,
                  fontSize: "16px",
                  fontWeight: "600",
                  borderRadius: "8px",
                  textTransform: "none",
                  color: "#fff",
                  boxShadow:"none",
                  "&:hover": {  boxShadow:"none" },
                }}
                disabled={loadingBook}
              >
                {loadingBook ? (
                  <CircularProgress size={24} sx={{ color: "#fff" }} />
                ) : (
                  t("buttons.confirm")
                )}
              </Button>
            </Box>
          </Box>
        </Container>
      </div>
    </>
  );
};

export default CustomDatePicker;
