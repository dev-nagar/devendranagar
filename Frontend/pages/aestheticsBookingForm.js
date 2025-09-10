import React, { useState, useEffect } from "react";
import * as Yup from "yup";
import { Formik, Form, Field } from "formik";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Popover,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Grid,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import { useRouter, useSearchParams } from "next/navigation";
import PageHead from "@/components/layout/PageHead";
import HeaderUser from "./header/Header";
import SidebarUser from "./sidebarUser";
import UserFooter from "./footer/Footer";
import { useDispatch, useSelector } from "react-redux";
import { fetchAestheticsData } from "@/store/hotelDetails/action";
import { Timer } from "lucide-react";

const AestheticsBookingForm = ({ }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const productID = searchParams.get("productId");
  const Categoryslug = searchParams.get("Categoryslug");
  const subCategoryslug = searchParams.get("subCategoryslug");
  const { hotelDetails } = useSelector((state) => state.hotelDetails);

  // Date picker state
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const id = open ? "date-popover" : undefined;
  const [checkIn, setCheckIn] = useState(null);
  const [tempCheckIn, setTempCheckIn] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedTime, setSelectedTime] = useState("");
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);


  // Calculate total price using promotional_price from API
  const calculateTotalPrice = (members) => {
    if (!members || members <= 0) return 0;
    const pricePerMember = hotelDetails?.data?.promotional_price || 49.5;
    return members * pricePerMember;
  };

  useEffect(() => {
    if (productID) {
      dispatch(fetchAestheticsData(productID));
    }
  }, [dispatch, productID]);

  // Generate time slots when date is selected
  useEffect(() => {
    if (checkIn) {
      const slots = generateTimeSlots();
      setAvailableTimeSlots(slots);

      // Reset selected time if not available in new slots
      if (selectedTime && !slots.includes(selectedTime)) {
        setSelectedTime("");
      }
    } else {
      setAvailableTimeSlots([]);
      setSelectedTime("");
    }
    // if (checkIn) {
    //   generateTimeSlots();
    // } else {
    //   setAvailableTimeSlots([]);
    //   setSelectedTime("");
    // }
  }, [checkIn]);

  const generateTimeSlots = () => {
    // if (!checkIn || !hotelDetails?.data) return;1
    if (!checkIn) return [];

    const now = new Date();
    const isToday = checkIn.toDateString() === now.toDateString();
    const duration = 1; // Assuming 1 hour duration from your API
    const openingHour = 9; // 9 AM
    const closingHour = 21; // 9 PM

    const slots = [];
    let currentHour = openingHour;

    while (currentHour + duration <= closingHour) {
      const timeString = `${currentHour}:00 ${currentHour < 12 ? 'AM' : 'PM'}`;

      // If it's today, only show future time slots
      if (!isToday || currentHour > now.getHours()) {
        slots.push(timeString);
      }
      currentHour += duration;
    }

    return slots;

    // const duration = hotelDetails.data.duration || "1 hr";
    // const durationHours = parseInt(duration) || 1;

    // // Business hours (you can get these from API if available)
    // const openingHour = 9; // 9 AM
    // const closingHour = 21; // 9 PM

    // // Get current date and time
    // const now = new Date();
    // const isToday = checkIn.toDateString() === now.toDateString();

    // const slots = [];
    // let currentHour = openingHour;

    // while (currentHour + durationHours <= closingHour) {
    //   // If it's today, only show future time slots
    //   if (!isToday || currentHour > now.getHours()) {
    //     const timeString = `${currentHour}:00 ${currentHour < 12 ? 'AM' : 'PM'}`;
    //     slots.push(timeString);
    //   }
    //   currentHour += durationHours;
    // }

    // setAvailableTimeSlots(slots);
  };

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
    setTempCheckIn(checkIn);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setTempCheckIn(null);
  };

  const handleApply = () => {
    setCheckIn(tempCheckIn);
    handleClose();
  };

  const displayValue = checkIn ? checkIn.toLocaleDateString() : "";

  // Calendar functions
  // const generateDays = () => {
  //   const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  //   const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  //   const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

  //   const days = [];

  //   for (let i = firstDay - 1; i >= 0; i--) {
  //     days.push({
  //       day: daysInPrevMonth - i,
  //       month: currentMonth - 1,
  //       year: currentMonth === 0 ? currentYear - 1 : currentYear,
  //       currentMonth: false,
  //     });
  //   }

  //   for (let i = 1; i <= daysInMonth; i++) {
  //     days.push({
  //       day: i,
  //       month: currentMonth,
  //       year: currentYear,
  //       currentMonth: true,
  //     });
  //   }

  //   const totalCells = Math.ceil(days.length / 7) * 7;
  //   for (let i = days.length; i < totalCells; i++) {
  //     days.push({
  //       day: i - daysInMonth - firstDay + 1,
  //       month: currentMonth + 1,
  //       year: currentMonth === 11 ? currentYear + 1 : currentYear,
  //       currentMonth: false,
  //     });
  //   }
  //   return days;
  // };


  const generateDays = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to compare dates only

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    const days = [];

    // Previous month's days
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        day: daysInPrevMonth - i,
        month: currentMonth - 1,
        year: currentMonth === 0 ? currentYear - 1 : currentYear,
        currentMonth: false,
      });
    }

    // Current month's days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentYear, currentMonth, i);
      const isPastDate = date < today;

      days.push({
        day: i,
        month: currentMonth,
        year: currentYear,
        currentMonth: true,
        isPastDate,
      });
    }

    // Next month's days to fill the grid
    const totalCells = Math.ceil(days.length / 7) * 7;
    for (let i = days.length; i < totalCells; i++) {
      days.push({
        day: i - daysInMonth - firstDay + 1,
        month: currentMonth + 1,
        year: currentMonth === 11 ? currentYear + 1 : currentYear,
        currentMonth: false,
      });
    }

    return days;
  };

  const handleDateClick = (dayObj) => {
    if (!dayObj.currentMonth || dayObj.isPastDate) return;
    const date = new Date(dayObj.year, dayObj.month, dayObj.day);
    setTempCheckIn(date);
    // if (!dayObj.currentMonth || dayObj.isPastDate) return;
    // const date = new Date(dayObj.year, dayObj.month, dayObj.day);
    // setTempCheckIn(date);
  };

  const isDateSelected = (dayObj) => {
    if (!dayObj.currentMonth || !tempCheckIn) return false;
    const date = new Date(dayObj.year, dayObj.month, dayObj.day);
    return date.getTime() === tempCheckIn.getTime();
  };

  const isDateDisabled = (dayObj) => {
    if (!dayObj.currentMonth) return true;
    return dayObj.isPastDate;
  };

  const changeMonth = (increment) => {
    if (increment) {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    } else {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    }
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <PageHead headTitle={"Booking"} />
          <div className="row mt-20">
            <Container>
              <Formik
                initialValues={{
                  members: "",
                  totalPrice: "",
                  timeSlot: "",
                }}
                validationSchema={Yup.object({
                  members: Yup.number()
                    .min(1, "Please select at least one member")
                    .required("Number of members is required"),
                  timeSlot: checkIn ? Yup.string().required("Please select a time slot") : Yup.string(),
                })}
                onSubmit={(values) => {
                  const formData = {
                    checkIn,
                    members: parseInt(values.members, 10) || 0,
                    totalPrice: calculateTotalPrice(parseInt(values.members, 10)),
                    timeSlot: values.timeSlot,
                  };
                  console.log(formData);
                  router.push(`/orderYourWay/customerDetail?Categoryslug=${encodeURIComponent(Categoryslug)}&subCategoryslug=${encodeURIComponent(subCategoryslug)}&productID=${encodeURIComponent(productID)}`);
                }}
              >
                {({ values, setFieldValue, errors, touched }) => (
                  <Form>
                    <div className="box-boking">
                      <div className="col-12 text-center">
                        <h3 className="color-brand-1">Booking</h3>
                      </div>
                      <h6 className="text-center pt-20">Book Your Appointment</h6>

                      {/* Select Date */}
                      <div className="form_group_boking col-lg-12 col-sm-12">
                        <label htmlFor="dates" className="labelfontcruise">
                          Select Date
                        </label>
                        <TextField
                          fullWidth
                          onClick={handleOpen}
                          value={displayValue}
                          placeholder="Select date"
                          InputProps={{
                            readOnly: true,
                            endAdornment: (
                              <InputAdornment position="end">
                                <ArrowDropDownIcon sx={{ color: "#00C29B" }} />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "10px",
                              height: "50px",
                              "& fieldset": { borderColor: "#00C29B" },
                              "&:hover fieldset": { borderColor: "#00C29B" },
                              "&.Mui-focused fieldset": {
                                borderColor: "#00C29B",
                              },
                            },
                          }}
                        />
                        <Popover
                          id={id}
                          open={open}
                          anchorEl={anchorEl}
                          onClose={handleClose}
                          anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "left",
                          }}
                          transformOrigin={{
                            vertical: "top",
                            horizontal: "left",
                          }}
                          sx={{
                            "& .MuiPopover-paper": {
                              borderRadius: "12px",
                              padding: "16px",
                            },
                          }}
                        >
                          <Box sx={{ p: 2 }}>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                              }}
                            >
                              <IconButton onClick={() => changeMonth(false)}>
                                <RemoveIcon />
                              </IconButton>
                              <Typography variant="h6">
                                {monthNames[currentMonth]} {currentYear}
                              </Typography>
                              <IconButton onClick={() => changeMonth(true)}>
                                <AddIcon />
                              </IconButton>
                            </Box>

                            <Box
                              sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(7, 1fr)",
                                gap: "8px",
                                textAlign: "center",
                                mb: 1,
                              }}
                            >
                              {dayNames.map((day) => (
                                <Typography key={day} variant="caption">
                                  {day}
                                </Typography>
                              ))}
                            </Box>

                            <Box
                              sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(7, 1fr)",
                                gap: "8px",
                              }}
                            >
                              {generateDays().map((dayObj, index) => {
                                const isSelected = isDateSelected(dayObj);
                                const isCurrentMonth = dayObj.currentMonth;
                                const isDisabled = isDateDisabled(dayObj);

                                return (
                                  <Box
                                    key={`${dayObj.day}-${dayObj.month}-${dayObj.year}`}
                                    onClick={() => handleDateClick(dayObj)}
                                    sx={{
                                      height: "32px",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      borderRadius: "50%",
                                      cursor: isCurrentMonth ? "pointer" : "default",
                                      backgroundColor: isSelected ? "#00C29B" : "transparent",
                                      color: isSelected
                                        ? "white"
                                        : isCurrentMonth
                                          ? "black"
                                          : "#ccc",
                                      "&:hover": {
                                        backgroundColor: isCurrentMonth && !isDisabled
                                          ? isSelected
                                            ? "#00C29B"
                                            : "#f5f5f5"
                                          : "transparent",
                                      },
                                    }}
                                  >
                                    {dayObj.day}
                                  </Box>
                                );
                              })}
                            </Box>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                                mt: 2,
                                gap: 2,
                              }}
                            >
                              <Button
                                variant="outlined"
                                onClick={handleClose}
                                sx={{
                                  textTransform: "none",
                                  borderRadius: "8px",
                                }}
                              >
                                Cancel
                              </Button>
                              <Button
                                variant="contained"
                                onClick={handleApply}
                                // onClick={() => {
                                //   setCheckIn(tempCheckIn);
                                //   setAnchorEl(null);
                                // }}
                                disabled={!tempCheckIn}
                                sx={{
                                  textTransform: "none",
                                  borderRadius: "8px",
                                  backgroundColor: "#00C29B",
                                  "&:hover": {
                                    backgroundColor: "#3a8e6a",
                                  },
                                }}
                              >
                                Apply
                              </Button>
                            </Box>
                          </Box>
                        </Popover>
                      </div>

                      {/* Time Slot Selection (only shown when date is selected) */}
                      {checkIn && (
                        <div className="form_group_boking mt-10">
                          <Typography variant="subtitle1" sx={{ mb: 0, fontWeight: '500', display: "flex", alignItems: "center" }}><Timer color="#00C29B" /> Time</Typography>
                          <Grid container spacing={2} justifyContent="left" sx={{ mt: 0 }}>
                            {availableTimeSlots.map((time, index) => (
                              <Grid item key={index}>
                                <Button
                                  variant={selectedTime === time ? "contained" : "outlined"}
                                  color={selectedTime === time ? "success" : "primary"}
                                  onClick={() => {
                                    setSelectedTime(time);
                                    setFieldValue("timeSlot", time);
                                  }}
                                  sx={{
                                    border: "1px solid #00C29B",
                                    background: selectedTime === time ? "#00C29B" : "#FFFFFF",
                                    color: selectedTime === time ? "#FFFFFF" : "#00C29B",
                                    borderRadius: "8px",
                                    height: "35px",
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    lineHeight: "100%",
                                    letterSpacing: "0%",
                                    "&:hover": {
                                      backgroundColor: selectedTime === time ? "#3a8e6a" : "#f5f5f5",
                                      border: "1px solid #3a8e6a",
                                    },
                                  }}
                                >
                                  {time}
                                </Button>
                              </Grid>
                            ))}
                          </Grid>
                          {touched.timeSlot && errors.timeSlot && (
                            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                              {errors.timeSlot}
                            </Typography>
                          )}
                        </div>
                      )}

                      {/* Number of Members */}
                      <div className="form_group_boking col-lg-12 col-sm-12">
                        <label htmlFor="members" className="labelfontcruise">
                          Number of Members
                        </label>
                        <Field
                          name="members"
                          as={TextField}
                          type="number"
                          fullWidth
                          placeholder="Enter number of members"
                          onChange={(e) => {
                            const value = e.target.value;
                            setFieldValue("members", value);
                            setFieldValue(
                              "totalPrice",
                              calculateTotalPrice(parseInt(value, 10) || 0).toFixed(2)
                            );
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "10px",
                              height: "50px",
                              "& fieldset": { borderColor: "#00C29B" },
                              "&:hover fieldset": { borderColor: "#00C29B" },
                              "&.Mui-focused fieldset": {
                                borderColor: "#00C29B",
                              },
                            },
                          }}
                          error={touched.members && errors.members}
                          helperText={touched.members && errors.members}
                        />
                      </div>

                      {/* Total Price */}
                      <div className="form_group_boking col-lg-12 col-sm-12">
                        <label htmlFor="totalPrice" className="labelfontcruise">
                          Total Price
                        </label>
                        <Field
                          name="totalPrice"
                          as={TextField}
                          fullWidth
                          value={calculateTotalPrice(parseInt(values.members, 10) || 0).toFixed(2)}
                          InputProps={{
                            readOnly: true,
                            startAdornment: (
                              <InputAdornment position="start">₹</InputAdornment>
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "10px",
                              height: "50px",
                              "& fieldset": { borderColor: "#00C29B" },
                              "&:hover fieldset": { borderColor: "#00C29B" },
                              "&.Mui-focused fieldset": {
                                borderColor: "#00C29B",
                              },
                            },
                          }}
                        />
                      </div>

                      {/* Submit */}
                      <div className="form_group_boking mt-30">
                        <Button
                          type="submit"
                          variant="contained"
                          fullWidth
                          className="btn btn-brand-lg font-md-bold"
                          sx={{
                            fontSize: "18px",
                            borderRadius: "10px",
                            fontWeight: "600",
                            fontFamily: "Montserrat",
                            mt: 2,
                            backgroundColor: "#00C29B",
                            "&:hover": {
                              backgroundColor: "#3a8e6a",
                            },
                            "&:disabled": {
                              backgroundColor: "#cccccc",
                            },
                          }}
                          disabled={!checkIn || !values.members || parseInt(values.members, 10) <= 0}
                        >
                          Continue
                        </Button>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </Container>
          </div>
        </Container >
      </div >
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default AestheticsBookingForm;
