import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  FormControl,
  Select,
  MenuItem,
  IconButton,
  TextField,
  Button,
  Box,
  Popover,
  OutlinedInput,
  InputAdornment,
  FormHelperText,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useRouter, useSearchParams } from "next/navigation";
import PageHead from "@/components/layout/PageHead";
import { useDispatch, useSelector } from "react-redux";
import { fetcheHotelData } from "@/store/hotelDetails/action";
import * as Yup from "yup";
export const cruiseValidationSchema = Yup.object({
  checkIn: Yup.string()
  .required("Check-in date is required")
  .matches(
    /^\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}$/,
    "Date range must be in the format YYYY-MM-DD to YYYY-MM-DD"
  ),
 
});

const BookingForm = ({
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  setFieldValue,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const productID = searchParams.get("productId");
  const categorySlugs = searchParams.get("Categoryslug");
  const selectedSubCategoriesSlugs = searchParams.get("subCategoryslug");

  const { hotelDetails } = useSelector((state) => state.hotelDetails);

  // Date picker state
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const id = open ? "date-range-popover" : undefined;
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [tempCheckIn, setTempCheckIn] = useState(null);
  const [tempCheckOut, setTempCheckOut] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // Form state
  const [petType, setPetType] = useState("Dog");
  const [rooms, setRooms] = useState(0);
  const [members, setMembers] = useState(0);

  useEffect(() => {
    if (productID) {
      dispatch(fetcheHotelData(productID));
    }
  }, [dispatch, productID]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
    setTempCheckIn(checkIn);
    setTempCheckOut(checkOut);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setTempCheckIn(null);
    setTempCheckOut(null);
  };

  const handleApply = () => {
    setFieldValue("checkIn", tempCheckIn);
    setFieldValue("checkOut", tempCheckOut);
    handleClose();
  };

  const displayValue =
    checkIn && checkOut
      ? `${checkIn.toLocaleDateString()} - ${checkOut.toLocaleDateString()}`
      : "";

  const iconStyle = {
    border: "2px solid black",
    borderRadius: "50%",
    padding: "4px",
    color: "black",
  };

  const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "20px",
  };

  // Calendar functions (remain the same)
  const generateDays = () => {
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
      days.push({
        day: i,
        month: currentMonth,
        year: currentYear,
        currentMonth: true,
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
    if (!dayObj.currentMonth) return;

    const date = new Date(dayObj.year, dayObj.month, dayObj.day);

    if (!tempCheckIn || (tempCheckIn && tempCheckOut)) {
      setTempCheckIn(date);
      setTempCheckOut(null);
    } else if (date > tempCheckIn) {
      setTempCheckOut(date);
    } else {
      setTempCheckIn(date);
      setTempCheckOut(null);
    }
  };

  const isDateSelected = (dayObj) => {
    if (!dayObj.currentMonth) return false;
    const date = new Date(dayObj.year, dayObj.month, dayObj.day);

    if (tempCheckIn && date.getTime() === tempCheckIn.getTime()) return true;
    if (tempCheckOut && date.getTime() === tempCheckOut.getTime()) return true;
    return false;
  };

  const isDateInRange = (dayObj) => {
    if (!dayObj.currentMonth) return false;
    if (!tempCheckIn || !tempCheckOut) return false;

    const date = new Date(dayObj.year, dayObj.month, dayObj.day);
    return date > tempCheckIn && date < tempCheckOut;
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
  const isAnyRoomAvailable = hotelDetails?.data?.rooms?.some(room => room.isAvailable);

  return (
    <>
      <PageHead headTitle={"Booking"} />
      <div className="row mt-20">
        <Container>
          <div className="box-booking">
            <div className="col-12 text-center">
              <h3 className="color-brand-1">Cruise Line</h3>
            </div>
            <h6 className="text-center pt-20">Book Cruises</h6>
            {['hotels'].some(cat =>
              cat === categorySlugs || cat === selectedSubCategoriesSlugs
            ) ? (
              <div className="form_group_boking col-lg-12 col-sm-12">
                <label htmlFor="dates" className="labelfontcruise">
                  Check-in & Check-out Date
                </label>
                <TextField
                  name="checkIn"
                  fullWidth
                  onClick={handleOpen}
                  // value={displayValue}
                  value={values.checkIn}
                  placeholder="Select date range"
                  InputProps={{
                    readOnly: true,
                    endAdornment: (
                      <InputAdornment position="end">
                        <ArrowDropDownIcon sx={{ color: "#00C29B" }} />
                      </InputAdornment>
                    ),
                  }}
                  error={touched.checkIn && Boolean(errors.checkIn)}
                  helperText={touched.checkIn && errors.checkIn}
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
                        const isInRange = isDateInRange(dayObj);
                        const isCurrentMonth = dayObj.currentMonth;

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
                              backgroundColor: isSelected
                                ? "#00C29B"
                                : isInRange
                                  ? "#E8F5E9"
                                  : "transparent",
                              color: isSelected
                                ? "white"
                                : isCurrentMonth
                                  ? "black"
                                  : "#ccc",
                              "&:hover": {
                                backgroundColor: isCurrentMonth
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
                        disabled={!tempCheckIn || !tempCheckOut}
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
            ) : ['cruises_pleasure_boats'].some(cat =>
              cat === categorySlugs || cat === selectedSubCategoriesSlugs
            ) ? (
              <div className="form_group_boking col-lg-12 col-sm-12 mt-20">
                <label htmlFor="roomCategory" className="labelfontcruise">
                  Room type
                </label>
                <FormControl
                  fullWidth
                  error={touched.roomCategory && Boolean(errors.roomCategory)}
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
                >
                  <Select
                    id="roomCategory"
                    name="roomCategory"
                    value={values.roomCategory || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    displayEmpty
                    inputProps={{ "aria-label": "Room" }}
                    renderValue={(selected) => {
                      if (!selected) {
                        return <em>Room</em>;
                      }
                      return selected;
                    }}
                  >
                    <MenuItem value="" disabled>
                      <em>Room</em>
                    </MenuItem>
                    {hotelDetails?.data?.rooms?.map((room, index) => (
                      <MenuItem
                        key={`${room.roomType}-${index}`}
                        value={room.roomType}
                        disabled={!room.isAvailable}
                      >
                        <Box display="flex" flexDirection="column">
                          <Typography>
                            {room.roomType} - ₹{room.roomPrice}
                          </Typography>
                          <Typography sx={{ color: room.isAvailable ? "#00C29B" : "red", fontSize: "0.9rem" }}>
                            {room.isAvailable ? "Available" : "Not Available"} - {room.roomQuantity}
                          </Typography>
                          <Typography>
                            Total Members Allow - {room.totalMembers}
                          </Typography>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>
                    {touched.roomCategory && errors.roomCategory}
                  </FormHelperText>
                </FormControl>
              </div>
            ) : (
              <div>No matching category found</div>
            )}
            <div className="form_group_boking col-lg-12 col-sm-12 mt-20">
              <label className="labelfontcruise">Pets Type</label>
              <FormControl fullWidth>
                <Select
                  value={petType}
                  onChange={(e) => setPetType(e.target.value)}
                  input={
                    <OutlinedInput
                      sx={{
                        borderRadius: "10px",
                        height: "50px",
                        "& fieldset": {
                          borderColor: "#00C29B",
                        },
                      }}
                    />
                  }
                >
                  {hotelDetails?.data?.pet_type?.map((pet, index) => (
                    <MenuItem key={`${pet.pet_name}-${index}`} value={pet.pet_name}>
                      {pet.pet_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
            <Box sx={rowStyle}>
              <Typography sx={{ fontWeight: 500 }}>
                Select rooms
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <IconButton
                  onClick={() => setRooms(Math.max(0, rooms - 1))}
                >
                  <RemoveIcon sx={iconStyle} />
                </IconButton>
                <Typography>{rooms}</Typography>
                <IconButton onClick={() => setRooms(rooms + 1)}>
                  <AddIcon sx={iconStyle} />
                </IconButton>
              </Box>
            </Box>
            <Box sx={rowStyle}>
              <Typography sx={{ fontWeight: 500 }}>
                Select members
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <IconButton
                  onClick={() => setMembers(Math.max(0, members - 1))}
                >
                  <RemoveIcon sx={iconStyle} />
                </IconButton>
                <Typography>{members}</Typography>
                <IconButton onClick={() => setMembers(members + 1)}>
                  <AddIcon sx={iconStyle} />
                </IconButton>
              </Box>
            </Box>
          </div>
        </Container>
      </div>
    </>
  );
};

export default BookingForm;