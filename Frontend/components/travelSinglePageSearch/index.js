import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  TextField,
  Divider,
  Button,
  InputAdornment,
  styled,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Typography,
  InputBase,
  IconButton,
  Tabs,
  Tab,
  useTheme,
  useMediaQuery,
  Dialog,
  Slide,
} from "@mui/material";
import {
  DateRange,
  CalendarToday,
  Event,
  Today,
  DateRangeOutlined,
  Add,
  Remove,
  Pets,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PeopleIcon from "@mui/icons-material/People";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslation } from "react-i18next";

const DatePickerDialogTravel = ({
  open,
  onClose,
  onDateSelect,
  activeField,
  setActiveField,
  initialDates,
}) => {
  const { t } = useTranslation();
  const [selectedDates, setSelectedDates] = useState(initialDates);
  const [tabValue, setTabValue] = useState(0);
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(
    initialDates.checkIn || new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [nextMonth, setNextMonth] = useState(
    new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
  );

  useEffect(() => {
    if (open) {
      setSelectedDates(initialDates);
      setActiveField(
        initialDates.checkIn && !initialDates.checkOut ? "checkOut" : "checkIn"
      );

      const focusDate = initialDates.checkIn || today;
      setCurrentMonth(
        new Date(focusDate.getFullYear(), focusDate.getMonth(), 1)
      );
      setNextMonth(
        new Date(focusDate.getFullYear(), focusDate.getMonth() + 1, 1)
      );
    }
  }, [open, initialDates]);

  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const handleDateSelect = (date) => {
    if (activeField === "checkIn") {
      if (!selectedDates.checkOut || date <= selectedDates.checkOut) {
        const newDates = { ...selectedDates, checkIn: date };
        setSelectedDates(newDates);
        setActiveField("checkOut");

        if (
          selectedDates.checkOut &&
          date.getTime() === selectedDates.checkOut.getTime()
        ) {
          onDateSelect(newDates);
          onClose();
        }
      } else {
        setSelectedDates({ checkIn: date, checkOut: null });
        setActiveField("checkOut");
      }
    } else if (activeField === "checkOut") {
      if (selectedDates.checkIn && date > selectedDates.checkIn) {
        const newDates = { ...selectedDates, checkOut: date };
        setSelectedDates(newDates);
        onDateSelect(newDates);
        onClose();
      } else if (!selectedDates.checkIn) {
        setSelectedDates({ checkIn: date, checkOut: null });
        setActiveField("checkOut");
      }
    }
  };

  const navigateMonth = (direction) => {
    const newCurrentMonth = new Date(currentMonth);
    const newNextMonth = new Date(nextMonth);

    if (direction === "prev") {
      newCurrentMonth.setMonth(newCurrentMonth.getMonth() - 1);
      newNextMonth.setMonth(newNextMonth.getMonth() - 1);
    } else {
      newCurrentMonth.setMonth(newCurrentMonth.getMonth() + 1);
      newNextMonth.setMonth(newNextMonth.getMonth() + 1);
    }

    setCurrentMonth(newCurrentMonth);
    setNextMonth(newNextMonth);
  };

  const nightsCount =
    selectedDates.checkIn && selectedDates.checkOut
      ? Math.round(
        (selectedDates.checkOut - selectedDates.checkIn) /
        (1000 * 60 * 60 * 24)
      )
      : 0;

  const generateCalendarDays = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push({ day: null, disabled: true });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      date.setHours(0, 0, 0, 0);
      days.push({
        day: i,
        date,
        isToday: date.toDateString() === today.toDateString(),
      });
    }

    return days;
  };

  const currentMonthDays = generateCalendarDays(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );
  const nextMonthDays = generateCalendarDays(
    nextMonth.getFullYear(),
    nextMonth.getMonth()
  );

  if (!open) return null;

  return (
    <Box sx={{ position: "relative", height: 0, zIndex: 1200 }}>
      <Paper
        elevation={3}
        sx={{
          position: "absolute",
          top: { xs: "0px", sm: "10px" },
          left: { xs: "0px", sm: "auto" },
          right: { xs: "0px", sm: "auto" },
          width: { xs: "100%", sm: "400px" },
          maxWidth: { xs: "100%", sm: "400px" },
          maxHeight: "70vh",
          overflow: "auto",
          zIndex: 1300,
          borderRadius: { xs: 0, sm: "8px" },
          boxShadow: "0px 2px 16px 0px #1a1a1a3d",
        }}
      >
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
              {selectedDates.checkIn
                ? formatDate(selectedDates.checkIn)
                : t("singleCategory.commonSearch.selectDate")}
              {selectedDates.checkOut &&
                ` → ${formatDate(selectedDates.checkOut)}`}
            </Typography>
            {nightsCount > 0 && (
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {nightsCount} {t("singleCategory.commonSearch.nights")}{nightsCount !== 1 ? "s" : ""}
              </Typography>
            )}
          </Box>
          {tabValue === 0 && (
            <Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box sx={{ width: { xs: "100%", sm: "100%" } }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 1,
                    }}
                  >
                    <IconButton onClick={() => navigateMonth("prev")}>
                      <ChevronLeft />
                    </IconButton>
                    <Typography
                      variant="subtitle1"
                      align="center"
                      sx={{ mb: 0, fontWeight: "bold" }}
                    >
                      {currentMonth.toLocaleString("default", {
                        month: "long",
                      })}{" "}
                      {currentMonth.getFullYear()}
                    </Typography>
                    <IconButton onClick={() => navigateMonth("next")}>
                      <ChevronRight />
                    </IconButton>
                  </Box>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(7, 1fr)",
                      gap: 1,
                    }}
                  >
                    {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                      <Typography
                        key={day}
                        align="center"
                        variant="caption"
                        color="text.secondary"
                      >
                        {day}
                      </Typography>
                    ))}
                    {currentMonthDays.map((dayObj, index) => (
                      <DayCell
                        key={`current-${index}`}
                        day={dayObj.day}
                        disabled={dayObj.disabled}
                        isToday={dayObj.isToday}
                        selected={
                          dayObj.date &&
                          ((selectedDates.checkIn &&
                            dayObj.date.getTime() ===
                            selectedDates.checkIn.getTime()) ||
                            (selectedDates.checkOut &&
                              dayObj.date.getTime() ===
                              selectedDates.checkOut.getTime()))
                        }
                        inRange={
                          dayObj.date &&
                          selectedDates.checkIn &&
                          selectedDates.checkOut &&
                          dayObj.date > selectedDates.checkIn &&
                          dayObj.date < selectedDates.checkOut
                        }
                        isActive={
                          dayObj.date &&
                          ((activeField === "checkIn" &&
                            (!selectedDates.checkIn ||
                              dayObj.date >= selectedDates.checkIn)) ||
                            (activeField === "checkOut" &&
                              selectedDates.checkIn &&
                              dayObj.date > selectedDates.checkIn))
                        }
                        onClick={() => {
                          console.log("Day clicked:", dayObj.date);
                          if (dayObj.date) handleDateSelect(dayObj.date);
                        }}
                      />
                    ))}
                  </Box>
                </Box>
                {/* <Box sx={{ width: { xs: "100%", sm: "48%" } }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <IconButton onClick={() => navigateMonth("prev")}>
                      <ChevronLeft />
                    </IconButton>
                    <Typography
                      variant="subtitle1"
                      align="center"
                      sx={{ mb: 2, fontWeight: "bold" }}
                    >
                      {nextMonth.toLocaleString("default", { month: "long" })}{" "}
                      {nextMonth.getFullYear()}
                    </Typography>
                    <IconButton onClick={() => navigateMonth("next")}>
                      <ChevronRight />
                    </IconButton>
                  </Box>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(7, 1fr)",
                      gap: 1,
                    }}
                  >
                    {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                      <Typography
                        key={day}
                        align="center"
                        variant="caption"
                        color="text.secondary"
                      >
                        {day}
                      </Typography>
                    ))}
                    {nextMonthDays.map((dayObj, index) => (
                      <DayCell
                        key={`next-${index}`}
                        day={dayObj.day}
                        disabled={dayObj.disabled}
                        isToday={dayObj.isToday}
                        selected={
                          dayObj.date &&
                          ((selectedDates.checkIn &&
                            dayObj.date.getTime() ===
                              selectedDates.checkIn.getTime()) ||
                            (selectedDates.checkOut &&
                              dayObj.date.getTime() ===
                                selectedDates.checkOut.getTime()))
                        }
                        inRange={
                          dayObj.date &&
                          selectedDates.checkIn &&
                          selectedDates.checkOut &&
                          dayObj.date > selectedDates.checkIn &&
                          dayObj.date < selectedDates.checkOut
                        }
                        isActive={
                          dayObj.date &&
                          ((activeField === "checkIn" &&
                            (!selectedDates.checkIn ||
                              dayObj.date >= selectedDates.checkIn)) ||
                            (activeField === "checkOut" &&
                              selectedDates.checkIn &&
                              dayObj.date > selectedDates.checkIn))
                        }
                        onClick={() =>
                          dayObj.date && handleDateSelect(dayObj.date)
                        }
                      />
                    ))}
                  </Box>
                </Box> */}
              </Box>
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

const DayCell = ({
  day,
  disabled,
  selected,
  inRange,
  isActive,
  isToday,
  onClick,
}) => {
  if (disabled || !day) {
    return <Box sx={{ height: 40 }} />;
  }

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      sx={{
        minWidth: 40,
        height: 40,
        p: 0,
        borderRadius: "50%",
        backgroundColor: selected
          ? "#00C29B"
          : inRange
            ? "#D9D9D9D9"
            : isActive
              ? "#fff"
              : "transparent",
        color: selected ? "white" : isToday ? "#00C29B" : "inherit",
        "&:hover": {
          backgroundColor: selected ? "#00C29B" : "#F5F5F5",
        },
        position: "relative",
      }}
    >
      {day}
    </Button>
  );
};

const GuestPickerDialogTravel = ({ open, onClose, onGuestSelect }) => {
  const { t } = useTranslation();
  const [guests, setGuests] = useState({
    adults: 0,
    children: 0,
    rooms: 0,
  });

  const handleIncrement = (type) => {
    setGuests((prev) => ({
      ...prev,
      [type]: prev[type] + 1,
    }));
  };

  const handleDecrement = (type) => {
    if (guests[type] > 0) {
      setGuests((prev) => ({
        ...prev,
        [type]: prev[type] - 1,
      }));
    }
  };

  const handleApply = () => {
    onGuestSelect(guests);
    onClose();
  };
  if (!open) return null;
  return (
    <Box sx={{ position: "relative", height: 0, zIndex: 1200 }}>
      <Paper
        elevation={3}
        sx={{
          position: "absolute",
          top: { xs: "0px", sm: "0px", lg: "10px", md: "10px" },
          left: { xs: "0px", sm: "0px", lg: "690px", md: "690px" },
          maxWidth: { xs: "310px", sm: "400px", lg: "800px", md: "800px" },
          width: { xs: "310px", sm: "400px", lg: "700px", md: "700px" },
          maxHeight: "70vh",
          zIndex: 1300,
          borderRadius: "8px",
          boxShadow: "0px 2px 16px 0px #1a1a1a3d",
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
            {t("singleCategory.commonSearch.who")}
          </Typography>
          <List>
            <ListItem sx={{ px: 0 }}>
              <ListItemText
                primary={t("singleCategory.adults")}
                primaryTypographyProps={{ fontWeight: "bold" }}
              />
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <IconButton
                  onClick={() => handleDecrement("adults")}
                  disabled={guests.adults <= 0}
                  sx={{ border: "1px solid", borderColor: "divider" }}
                >
                  <Remove fontSize="small" />
                </IconButton>
                <Typography
                  sx={{ mx: 2, minWidth: "24px", textAlign: "center" }}
                >
                  {guests.adults}
                </Typography>
                <IconButton
                  onClick={() => handleIncrement("adults")}
                  sx={{ border: "1px solid", borderColor: "divider" }}
                >
                  <Add fontSize="small" />
                </IconButton>
              </Box>
            </ListItem>

            <Divider sx={{ my: 1 }} />

            <ListItem sx={{ px: 0 }}>
              <ListItemText
                primary={t("singleCategory.commonSearch.children")}
                primaryTypographyProps={{ fontWeight: "bold" }}
              />
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <IconButton
                  onClick={() => handleDecrement("children")}
                  disabled={guests.children <= 0}
                  sx={{ border: "1px solid", borderColor: "divider" }}
                >
                  <Remove fontSize="small" />
                </IconButton>
                <Typography
                  sx={{ mx: 2, minWidth: "24px", textAlign: "center" }}
                >
                  {guests.children}
                </Typography>
                <IconButton
                  onClick={() => handleIncrement("children")}
                  sx={{ border: "1px solid", borderColor: "divider" }}
                >
                  <Add fontSize="small" />
                </IconButton>
              </Box>
            </ListItem>

            <Divider sx={{ my: 1 }} />
            <ListItem sx={{ px: 0 }}>
              <ListItemText
                primary={t("singleCategory.commonSearch.rooms")}
                primaryTypographyProps={{ fontWeight: "bold" }}
              />
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <IconButton
                  onClick={() => handleDecrement("rooms")}
                  disabled={guests.rooms <= 0}
                  sx={{ border: "1px solid", borderColor: "divider" }}
                >
                  <Remove fontSize="small" />
                </IconButton>
                <Typography
                  sx={{ mx: 2, minWidth: "24px", textAlign: "center" }}
                >
                  {guests.rooms}
                </Typography>
                <IconButton
                  onClick={() => handleIncrement("rooms")}
                  sx={{ border: "1px solid", borderColor: "divider" }}
                >
                  <Add fontSize="small" />
                </IconButton>
              </Box>
            </ListItem>
          </List>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Button
              variant="contained"
              onClick={handleApply}
              sx={{
                borderRadius: "8px",
                textTransform: "none",
                bgcolor: "#00C29B",
              }}
            >
              {t("singleCategory.commonSearch.done")}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

const TravelSinglePageSearch = ({ setHeaderFilter, bedCount }) => {
  const { t } = useTranslation();
  const [activeDialog, setActiveDialog] = useState(null);
  const [activeField, setActiveField] = useState("checkIn");
  //   const [checkInDate, setCheckInDate] = useState(null);
  //   const [checkOutDate, setCheckOutDate] = useState(null);
  // const [dateRange, setDateRange] = useState({
  //     checkIn: null,
  //     checkOut: null
  // });
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const [dateRange, setDateRange] = useState({
    checkIn: new Date(),
    checkOut: tomorrow,
  });

  const [guestCount, setGuestCount] = useState({
    adults: 0,
    children: 0,
    rooms: 0,
  });

  const searchBarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(event.target)
      ) {
        setActiveDialog(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const toggleDialog = (dialogName, field = null) => {
    // if (isMobile) {
    //     setMobilePopupOpen(true);
    //     setMobileSection(field || dialogName);
    //     return;
    // }
    if (field) setActiveField(field);
    setActiveDialog(activeDialog === dialogName ? null : dialogName);
  };

  const handleDateSelect = (dates) => {
    setDateRange(dates);
    // setCheckInDate(dates.checkIn);
    // setCheckOutDate(dates.checkOut);
  };

  const handleGuestSelect = (guests) => {
    setGuestCount(guests);
    setActiveDialog(null);
  };

  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const getGuestText = () => {
    let text = `${guestCount.adults} ${guestCount.adults === 1 ? "guest" : "Select guest"
      }`;
    if (guestCount.children > 0) {
      text += `, ${guestCount.children} ${guestCount.children === 1 ? "child" : "children"
        }`;
    }
    if (guestCount.rooms > 0) {
      text += `, ${guestCount.rooms} ${guestCount.rooms === 1 ? "room" : "rooms"
        }`;
    }
    return text;
  };
  const handleSearch = () => {
    const formatDateForAPI = (date) => {
      if (!date) return null;
      return date.toISOString().split("T")[0];
    };
    const hotel = {
      arrival: formatDateForAPI(dateRange.checkIn),
      departure: formatDateForAPI(dateRange.checkOut),
      adults: guestCount.adults,
      children: guestCount.children,
      rooms: guestCount.rooms,
      bed_count: bedCount,
    };
    setHeaderFilter(hotel);
  };

  const SearchField = ({
    placeholder,
    secondaryText,
    flex,
    dialogName,
    fieldName,
    startIcon,
    onClick,
  }) => (
    <Box
      sx={{
        flex,
        px: 2,
        py: 1,
        cursor: "pointer",
        backgroundColor:
          activeDialog === dialogName && activeField === fieldName
            ? ""
            : "transparent",
        borderRadius: "24px",
        transition: "background-color 0.2s",
      }}
      onClick={onClick || (() => toggleDialog(dialogName, fieldName))}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {startIcon && startIcon}
        <Box>
          <Box sx={{ fontWeight: "bold", fontSize: "0.875rem" }}>
            {placeholder}
          </Box>
          <Box sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
            {secondaryText}
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box ref={searchBarRef}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" }, // Responsive layout
          alignItems: { xs: "stretch", sm: "center" },
          bgcolor: "background.paper",
          borderRadius: "20px",
          p: 0.5,
          paddingRight: "5px",
          width: "100%",
          marginTop: "0px",
          border: "1px solid #00C29B",
          position: "relative",
          gap: { xs: 1, sm: 0 },
          "& .MuiInputAdornment-root": {
            display: "none",
          },
          height: { xs: "auto", sm: "50px" },
        }}
      >
        <SearchField
          placeholder={t("singleCategory.commonSearch.arrivalDeparture")}
          secondaryText={
            <Box
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                maxWidth: { xs: "100%", sm: "300px" },
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              {dateRange.checkIn && dateRange.checkOut ? (
                <>
                  <span>{formatDate(dateRange.checkIn)}</span>
                  <span style={{ color: "#666" }}>→</span>
                  <span>{formatDate(dateRange.checkOut)}</span>
                </>
              ) : dateRange.checkIn ? (
                <>
                  <span>{formatDate(dateRange.checkIn)}</span>
                  <span style={{ color: "#666" }}>→</span>
                  <span style={{ color: "#999" }}>{t("singleCategory.commonSearch.selectCheckout")}</span>
                </>
              ) : (
                t("singleCategory.commonSearch.selectDate")
              )}
            </Box>
          }
          flex={1}
          dialogName="date"
          fieldName="dateRange"
          startIcon={<CalendarTodayIcon sx={{ color: "#7f7e7e" }} />}
        />

        {/* Divider hidden on mobile */}
        <VerticalDivider
          orientation="vertical"
          flexItem
          sx={{
            color: "#00C29B",
            background: "#00C29B",
            display: { xs: "none", sm: "block" },
          }}
        />

        <SearchField
          placeholder={t("singleCategory.commonSearch.howMany")}
          secondaryText={
            <Box
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                maxWidth: { xs: "100%", sm: "300px" },
              }}
            >
              {getGuestText() || t("singleCategory.commonSearch.addGuest")}
            </Box>
          }
          flex={1}
          dialogName="who"
          fieldName="guests"
          startIcon={<PeopleIcon sx={{ color: "#7f7e7e" }} />}
        />

        {/* Divider hidden on mobile */}
        <VerticalDivider
          orientation="vertical"
          flexItem
          sx={{
            color: "#00C29B",
            background: "#00C29B",
            display: { xs: "none", sm: "block" },
          }}
        />

        <Button
          variant="contained"
          color="primary"
          sx={{
            borderRadius: "20px",
            p: "10px",
            maxWidth: { xs: "100%", sm: "200px" },
            width: { xs: "100%", sm: "100px" },
            marginLeft: { xs: 0, sm: "5px" },
            textTransform: "none",
            height: { xs: "45px", sm: "37px" },
            fontWeight: "bold",
            color: "#fff",
            background: "#00C29B",
            "& .MuiButton-startIcon": {
              marginLeft: "0px",
              marginRight: "0px",
            },
            boxShadow: "none",
          }}
          onClick={handleSearch}
        >
           {t("singleCategory.commonSearch.search")}
        </Button>
      </Box>

      {/* Dialogs */}
      <DatePickerDialogTravel
        open={activeDialog === "date"}
        onClose={() => setActiveDialog(null)}
        onDateSelect={handleDateSelect}
        activeField={activeField}
        setActiveField={setActiveField}
        initialDates={dateRange}
      />
      <GuestPickerDialogTravel
        open={activeDialog === "who"}
        onClose={() => setActiveDialog(null)}
        onGuestSelect={handleGuestSelect}
      />
    </Box>
  );
};

const VerticalDivider = styled(Divider)(({ theme }) => ({
  height: "32px",
  margin: "8px 0",
  alignSelf: "center",
  backgroundColor: theme.palette.divider,
}));

export default TravelSinglePageSearch;
