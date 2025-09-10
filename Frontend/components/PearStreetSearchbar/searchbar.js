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
  Switch,
  InputLabel,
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
  Hotel,
  Person,
  ChildCare,
} from "@mui/icons-material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

import SearchIcon from "@mui/icons-material/Search";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PeopleIcon from "@mui/icons-material/People";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import NearMeIcon from "@mui/icons-material/NearMe";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";
import FamilyRestroomIcon from "@mui/icons-material/FamilyRestroom";
import TempleHinduIcon from "@mui/icons-material/TempleHindu";
import CloseIcon from "@mui/icons-material/Close";

import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";
import { useTranslation } from "react-i18next";
import { t } from "i18next";

const SearchInputDialog = ({
  open,
  onClose,
  onSearchSelect,
  initialValue = "",
}) => {
  const { t, i18n } = useTranslation();
  const [inputValue, setInputValue] = useState(initialValue);
  const inputRef = useRef(null);

  useEffect(() => {
    setInputValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
  }, [open]);

  const handleApply = () => {
    onSearchSelect(inputValue);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleApply();
    }
  };

  if (!open) return null;
  return (
    <Paper
      elevation={3}
      sx={{
        position: "absolute",
        top: "60px",
        left: "50%",
        // width: "400px",
        width: "90%", // responsive width
        maxWidth: "450px",
        transform: "translateX(-85%)",
        zIndex: 1300,
        borderRadius: "8px",
        boxShadow: "0px 2px 16px 0px #1a1a1a3d",
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            fontWeight: "600",
            fontSize: "16px",
            fontFamily: "sans-serif",
          }}
        >
          {t("search.whatAreYouLookingFor")}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "#f5f5f5",
            borderRadius: "8px",
            px: 2,
            py: 1,
          }}
        >
          <SearchIcon color="action" />
          <InputBase
            fullWidth
            placeholder="searchDestinations"
            sx={{ ml: 1, flex: 1 }}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            inputRef={inputRef}
          />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "end", mt: 2 }}>
          <Button
            variant="contained"
            onClick={handleApply}
            disabled={!inputValue.trim()}
            sx={{
              background: "#00C29B",
              color: "#fff",
              fontSize: "14px",
              fontFamily: "sans-serif",
              height: "30px",
              textTransform: "none",
            }}
          >
            {t("buttons.search")}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

const DestinationPopup = ({
  open,
  onClose,
  onLocationSelect,
  searchQuery,
  setSearchQuery,
}) => {
  // const [searchQuery, setSearchQuery] = useState("");

  const recentSearches = [
    { id: 1, name: "North Goa", dates: "7 Jun – 3 Jul", guests: "2 guests" },
  ];

  const suggestedDestinations = [
    // {
    //   id: 1,
    //   name: "Nearby",
    //   description: "Find what's around you",
    //   icon: <NearMeIcon sx={{ color: "#7f7e7e" }} />
    // },
    {
      id: 2,
      name: "Jaipur, Rajasthan",
      description: "Guests interested in North Goa also looked here",
      icon: <LocationOnIcon sx={{ color: "#7f7e7e" }} />,
    },
    {
      id: 3,
      name: "New Delhi, Delhi",
      description: "Family-friendly",
      icon: <FamilyRestroomIcon sx={{ color: "#7f7e7e" }} />,
    },
    {
      id: 4,
      name: "Mumbai, Maharashtra",
      description: "Guests interested in North Goa also looked here",
      icon: <LocationOnIcon sx={{ color: "#7f7e7e" }} />,
    },
    {
      id: 5,
      name: "Pune City, Maharashtra",
      description: "For sights like Dagdusheth Halwai Ganpati Temple",
      icon: <TempleHinduIcon sx={{ color: "#7f7e7e" }} />,
    },
    {
      id: 6,
      name: "Calangute, Goa",
      description: "Popular beach destination",
      icon: <BeachAccessIcon sx={{ color: "#7f7e7e" }} />,
    },
  ];

  const handleLocationSelect = async (address) => {
    setSearchQuery(address);
    try {
      const results = await geocodeByAddress(address);
      const { lat, lng } = await getLatLng(results[0]);
      const addressComponents = results[0].address_components || [];
      const getComponent = (types) =>
        addressComponents.find((c) => types.some((t) => c.types?.includes(t)))
          ?.long_name || null;
      const postalcode = getComponent([
        "postal_code",
        "postal",
        "postal_code_prefix",
      ]);

      console.log("Extracted postal code:", getComponent);
      onLocationSelect({ address, lat, lng, postalcode });
      onClose();
    } catch (error) {
      console.error("Error fetching location data:", error);
    }
  };

  if (!open) return null;

  return (
    <Paper
      elevation={3}
      sx={{
        position: "absolute",
        top: "60px",
        left: "50%",
        width: "90%",
        maxWidth: "450px",
        maxHeight: "70vh",
        overflow: "auto",
        zIndex: 1300,
        borderRadius: "8px",
        boxShadow: "0px 2px 16px 0px #1a1a1a3d",
        transform: "translateX(-50%)",
      }}
    >
      <PlacesAutocomplete
        value={searchQuery}
        onChange={setSearchQuery}
        onSelect={handleLocationSelect}
      >
        {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
          <>
            <Box
            //  sx={{ p: 2, borderBottom: "1px solid #e0e0e0" }}
            >
              {/* <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "#f5f5f5",
                  borderRadius: "8px",
                  px: 2,
                  py: 1,
                }}
              >
                <SearchIcon color="action" />
                <InputBase
                  fullWidth
                  placeholder={t("search.searchDestinations")}
                  {...getInputProps()}
                  sx={{ ml: 1, flex: 1 }}
                />
              </Box> */}

              {suggestions.length > 0 && (
                <Box
                  sx={{
                    backgroundColor: "#fff",
                    boxShadow: "0px 3px 7px rgba(0,0,0,0.2)",
                    borderRadius: "10px",
                    mt: 1,
                    zIndex: 9999,
                    position: "relative",
                  }}
                >
                  {loading && <Box sx={{ p: 2 }}>Loading...</Box>}
                  {suggestions.map((suggestion) => {
                    const style = {
                      cursor: "pointer",
                      padding: "10px",
                      backgroundColor: suggestion.active ? "#f0f0f0" : "#fff",
                    };
                    return (
                      <Box
                        key={suggestion.placeId}
                        {...getSuggestionItemProps(suggestion, { style })}
                      >
                        {suggestion.description}
                      </Box>
                    );
                  })}
                </Box>
              )}
            </Box>
          </>
        )}
      </PlacesAutocomplete>

      <Box sx={{ px: 2, py: 1 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          {t("search.recentSearches")}
        </Typography>
        <List dense>
          {recentSearches.map((item) => (
            <ListItem
              key={item.id}
              button
              sx={{ borderRadius: "8px", cursor: "pointer" }}
              onSelect={handleLocationSelect}
              value={searchQuery}
              onChange={setSearchQuery}
              onClick={() => handleLocationSelect(item.name)}
            >
              <ListItemAvatar sx={{ color: "#7f7e7e" }}>
                <Avatar sx={{ bgcolor: "#f5f5f5", color: "#7f7e7e" }}>
                  <LocationOnIcon sx={{ color: "#7f7e7e" }} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={item.name}
                secondary={`${item.dates} · ${item.guests}`}
                primaryTypographyProps={{ fontWeight: "bold" }}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider />

      <Box sx={{ px: 2, py: 1 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          {t("search.suggestedDestinations")}
        </Typography>
        <List dense sx={{ cursor: "pointer" }}>
          {suggestedDestinations.map((item) => (
            <ListItem
              key={item.id}
              button
              sx={{ borderRadius: "8px" }}
              onSelect={handleLocationSelect}
              value={searchQuery}
              onChange={setSearchQuery}
              onClick={() => handleLocationSelect(item.name)}
            >
              <ListItemAvatar sx={{ color: "#7f7e7e" }}>
                <Avatar sx={{ bgcolor: "#f5f5f5", color: "black" }}>
                  {item.icon}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={item.name}
                secondary={item.description}
                primaryTypographyProps={{ fontWeight: "bold" }}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Paper>
  );
};

const DatePickerDialog = ({
  open,
  onClose,
  onDateSelect,
  activeField,
  setActiveField,
  initialDates,
}) => {
  const [selectedDates, setSelectedDates] = useState(initialDates);
  const [tabValue, setTabValue] = useState(0);
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(
    initialDates.checkIn || new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [nextMonth, setNextMonth] = useState(
    new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
  );
  const [flexibleOption, setFlexibleOption] = useState("week");
  const [flexibleMonth, setFlexibleMonth] = useState("December");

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

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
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

  const handleFlexibleOptionSelect = (option) => {
    setFlexibleOption(option);
  };

  const handleFlexibleMonthSelect = (month) => {
    setFlexibleMonth(month);
  };

  const applyDates = () => {
    onDateSelect(selectedDates);
    onClose();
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
    <Paper
      elevation={3}
      sx={{
        position: "absolute",
        top: "60px",
        maxWidth: "800px",
        left: "50%",
        transform: "translateX(-53%)",
        // width: "700px",
        width: "90%",
        maxWidth: "700px",
        maxHeight: "70vh",
        overflow: "auto",
        zIndex: 1300,
        borderRadius: "8px",
        boxShadow: "0px 2px 16px 0px #1a1a1a3d",
      }}
    >
      <Box sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            {selectedDates.checkIn
              ? formatDate(selectedDates.checkIn)
              : t("search.selectDate")}
            {selectedDates.checkOut &&
              ` → ${formatDate(selectedDates.checkOut)}`}
          </Typography>
          {nightsCount > 0 && (
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {nightsCount} night{nightsCount !== 1 ? "s" : ""}
            </Typography>
          )}
        </Box>
        {tabValue === 0 && (
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box sx={{ width: "48%" }}>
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
                    {currentMonth.toLocaleString("default", { month: "long" })}{" "}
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
              <Box sx={{ width: "48%" }}>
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
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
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

const GuestPickerDialog = ({
  open,
  onClose,
  onGuestSelect,
  filteredSubCategories,
}) => {
  const [guests, setGuests] = useState({
    adults: 0,
    children: 0,
    rooms: 0,
    // pets
  });
  const [pets, setPets] = useState(false);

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
    <Paper
      elevation={3}
      sx={{
        position: "absolute",
        top: "60px",
        left: "50%",
        transform: "translateX(-6%)",
        // width: "400px",
        width: "80%",
        maxWidth: "350px",
        zIndex: 1300,
        borderRadius: "8px",
        boxShadow: "0px 2px 16px 0px #1a1a1a3d",
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography
          variant="h6"
          sx={{ mb: 1, fontWeight: "bold", textAlign: "center" }}
        >
          {t("search.whoGuest")}
        </Typography>
        <List>
          <ListItem sx={{ px: 0 }}>
            <Person fontSize="medium" sx={{ marginRight: "10px" }} />
            <ListItemText
              primary={t("search.adults")}
              primaryTypographyProps={{ fontWeight: "bold" }}
            />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "10px",
                height: "32px",
              }}
            >
              <IconButton
                onClick={() => handleDecrement("adults")}
                disabled={guests.adults <= 0}
                sx={{
                  borderRight: "1px solid",
                  borderColor: "divider",
                  borderRadius: "0px",
                  height: "30px",
                }}
              >
                <Remove fontSize="small" />
              </IconButton>
              <Typography
                sx={{
                  marginLeft: "0px",
                  marginRight: "0px",
                  display: "flex",
                  alignItems: "center",
                  mx: 2,
                  minWidth: "24px",
                  textAlign: "center",
                  borderRight: "1px solid",
                  borderColor: "divider",
                  borderRadius: "0px",
                  height: "30px",
                }}
              >
                {guests.adults}
              </Typography>
              <IconButton onClick={() => handleIncrement("adults")}>
                <Add fontSize="small" />
              </IconButton>
            </Box>
          </ListItem>
          <Divider sx={{ my: 1 }} />
          <ListItem sx={{ px: 0 }}>
            <ChildCare fontSize="medium" sx={{ marginRight: "10px" }} />
            <ListItemText
              primary={t("search.children")}
              primaryTypographyProps={{ fontWeight: "bold" }}
            />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "10px",
                height: "32px",
              }}
            >
              <IconButton
                onClick={() => handleDecrement("children")}
                disabled={guests.children <= 0}
                sx={{
                  borderRight: "1px solid",
                  borderColor: "divider",
                  borderRadius: "0px",
                  height: "30px",
                }}
              >
                <Remove fontSize="small" />
              </IconButton>
              <Typography
                sx={{
                  "& .MuiTypography-root": {
                    marginLeft: "12px",
                    marginRight: "0px",
                  },
                  display: "flex",
                  alignItems: "center",
                  mx: 2,
                  minWidth: "24px",
                  textAlign: "center",
                  borderRight: "1px solid",
                  borderColor: "divider",
                  borderRadius: "0px",
                  height: "30px",
                }}
              >
                {guests.children}
              </Typography>
              <IconButton
                onClick={() => handleIncrement("children")}
                sx={{ height: "25px" }}
              >
                <Add fontSize="small" />
              </IconButton>
            </Box>
          </ListItem>

          <Divider sx={{ my: 1 }} />
          {filteredSubCategories?.length === 1 &&
            filteredSubCategories.some((item) => item.slug === "hotels") ? (
            <>
              <ListItem sx={{ px: 0 }}>
                <Hotel fontSize="medium" sx={{ marginRight: "10px" }} />
                <ListItemText
                  primary={t("search.Rooms")}
                  primaryTypographyProps={{ fontWeight: "bold" }}
                />
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "10px",
                    height: "32px",
                  }}
                >
                  <IconButton
                    onClick={() => handleDecrement("rooms")}
                    disabled={guests.rooms <= 0}
                    sx={{
                      borderRight: "1px solid",
                      borderColor: "divider",
                      borderRadius: "0px",
                      height: "30px",
                    }}
                  >
                    <Remove fontSize="small" />
                  </IconButton>
                  <Typography
                    sx={{
                      marginLeft: "12px",
                      marginRight: "0px",
                      mx: 2,
                      minWidth: "24px",
                      textAlign: "center",
                      borderRight: "1px solid",
                      borderColor: "divider",
                      borderRadius: "0px",
                      height: "30px",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {guests.rooms}
                  </Typography>
                  <IconButton onClick={() => handleIncrement("rooms")}>
                    <Add fontSize="small" />
                  </IconButton>
                </Box>
              </ListItem>
              <Divider sx={{ my: 1 }} />
            </>
          ) : (
            ""
          )}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Pets fontSize="small" sx={{ marginRight: "10px" }} />
              <Typography sx={{ fontWeight: "bold", textAlign: "" }}>
                {t("search.petTravel")}
              </Typography>
            </Box>
            <Switch
              checked={pets}
              onChange={(e) => setPets(e.target.checked)}
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": {
                  color: "#00C29B",
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: "#00C29B",
                },
              }}
            />
          </Box>
        </List>
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
          <Button
            variant="contained"
            onClick={handleApply}
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              bgcolor: "#00C29B",
              width: "100%",
            }}
          >
            {t("buttons.confirm")}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

const MobileSearchPopup = ({
  open,
  onClose,
  onOpenSection,
  activeSection,
  location,
  checkInDate,
  checkOutDate,
  guestCount,
  handleLocationClick,
  handleDateClick,
  handleGuestClick,
  handleSearch,
  formatDate,
  getGuestText,
  productSearchQuery,
}) => {
  const handleSearchAndClose = () => {
    handleSearch();
    onClose();
  };

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      TransitionComponent={Slide}
      TransitionProps={{ direction: "up" }}
      sx={{ zIndex: 2000 }}
      PaperProps={{ sx: { bgcolor: "#fff" } }}
    >
      <Box sx={{ display: "flex", alignItems: "center", p: 2 }}>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>
          {t("buttons.search")}
        </Typography>
        <Box width={40} />
      </Box>

      <Divider />

      <Box sx={{ p: 2 }}>
        {/* WHAT (Search products) */}
        <Box
          sx={{
            border:
              activeSection === "What"
                ? "2px solid #00C29B"
                : "1px solid #e0e0e0",
            borderRadius: 2,
            mb: 2,
            p: 2,
            cursor: "pointer",
          }}
          onClick={() => onOpenSection("What")}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
            {t("search.what")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {productSearchQuery || t("search.searchProducts")}
          </Typography>
        </Box>

        {/* WHERE (Location) */}
        <Box
          sx={{
            border:
              activeSection === "location"
                ? "2px solid #00C29B"
                : "1px solid #e0e0e0",
            borderRadius: 2,
            mb: 2,
            p: 2,
            cursor: "pointer",
          }}
          onClick={handleLocationClick}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
            {t("search.where")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {location.address || t("search.searchDestinations")}
          </Typography>
        </Box>

        {/* WHEN (Date) */}
        <Box
          sx={{
            border:
              activeSection === "checkIn"
                ? "2px solid #00C29B"
                : "1px solid #e0e0e0",
            borderRadius: 2,
            mb: 2,
            p: 2,
            cursor: "pointer",
          }}
          onClick={() => handleDateClick("checkIn")}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
            {t("dateTime.date")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {checkInDate && checkOutDate
              ? `${formatDate(checkInDate)} → ${formatDate(checkOutDate)}`
              : t("dateTime.addDate")}
          </Typography>
        </Box>

        {/* HOW MANY (Guests) */}
        <Box
          sx={{
            border:
              activeSection === "guests"
                ? "2px solid #00C29B"
                : "1px solid #e0e0e0",
            borderRadius: 2,
            mb: 2,
            p: 2,
            cursor: "pointer",
          }}
          // onClick={handleGuestClick}
          onClick={() => handleGuestClick("guests")}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
            {t("search.howMany")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {getGuestText() || t("search.addGuest")}
          </Typography>
        </Box>

        {/* Search Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            borderRadius: 2,
            background: "#00C29B",
            color: "#fff",
            fontWeight: "bold",
            textTransform: "none",
          }}
          onClick={handleSearchAndClose}
        >
          {t("buttons.search")}
        </Button>
      </Box>
    </Dialog>
  );
};

const MobileLocationPopup = ({
  open,
  onClose,
  onLocationSelect,
  searchQuery,
  setSearchQuery,
  recentSearches,
  suggestedDestinations,
}) => {
  // Helper to handle selection and close
  const handleSelect = async (value) => {
    setSearchQuery(value);
    // Try to get lat/lng/postalcode like desktop
    try {
      const results = await geocodeByAddress(value);
      const { lat, lng } = await getLatLng(results[0]);
      const addressComponents = results[0].address_components || [];
      const getComponent = (types) =>
        addressComponents.find((c) => types.some((t) => c.types?.includes(t)))
          ?.long_name || null;
      const postalcode = getComponent([
        "postal_code",
        "postal",
        "postal_code_prefix",
      ]);
      onLocationSelect({ address: value, lat, lng, postalcode });
    } catch (e) {
      // fallback: just address
      onLocationSelect({ address: value });
    }
    onClose();
  };

  if (!open) return null;

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      TransitionComponent={Slide}
      TransitionProps={{ direction: "up" }}
      sx={{ zIndex: 2100 }}
      PaperProps={{ sx: { bgcolor: "#fff" } }}
    >
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", p: 2 }}>
        <IconButton onClick={onClose}>
          <ChevronLeft />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>
          {t("search.whereFind")}
        </Typography>
        <Box width={40} />
      </Box>
      <Divider />

      {/* Body */}
      <Box sx={{ p: 2 }}>
        <PlacesAutocomplete
          value={searchQuery}
          onChange={setSearchQuery}
          onSelect={handleSelect}
        >
          {({
            getInputProps,
            suggestions,
            getSuggestionItemProps,
            loading,
          }) => (
            <>
              {/* Search Input */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "#f5f5f5",
                  borderRadius: "8px",
                  px: 2,
                  py: 1,
                  mb: 2,
                }}
              >
                <SearchIcon color="action" />
                <InputBase
                  fullWidth
                  placeholder={t("search.searchDestinations")}
                  {...getInputProps()}
                  sx={{ ml: 1, flex: 1 }}
                  autoFocus
                />
              </Box>

              {/* Autocomplete Suggestions */}
              {suggestions.length > 0 && (
                <Box
                  sx={{
                    backgroundColor: "#fff",
                    boxShadow: "0px 3px 7px rgba(0,0,0,0.2)",
                    borderRadius: "10px",
                    mt: 1,
                    zIndex: 9999,
                    position: "relative",
                  }}
                >
                  {loading && <Box sx={{ p: 2 }}>Loading...</Box>}
                  {suggestions.map((suggestion) => {
                    const style = {
                      cursor: "pointer",
                      padding: "10px",
                      backgroundColor: suggestion.active ? "#f0f0f0" : "#fff",
                    };
                    return (
                      <Box
                        key={suggestion.placeId}
                        {...getSuggestionItemProps(suggestion, {
                          style,
                          onClick: () => handleSelect(suggestion.description),
                        })}
                      >
                        {suggestion.description}
                      </Box>
                    );
                  })}
                </Box>
              )}
            </>
          )}
        </PlacesAutocomplete>

        {/* Recent and Suggested Lists */}
        {!searchQuery && (
          <>
            {/* Recent Searches */}
            <Box sx={{ px: 0, py: 1 }}>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ mb: 1 }}
              >
                {t("search.recentSearches")}
              </Typography>
              <List dense>
                {recentSearches.map((item) => (
                  <ListItem
                    key={item.id}
                    button
                    sx={{ borderRadius: "8px" }}
                    onClick={() => handleSelect(item.name)}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: "#f5f5f5", color: "#7f7e7e" }}>
                        <LocationOnIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={item.name}
                      secondary={`${item.dates} · ${item.guests}`}
                      primaryTypographyProps={{ fontWeight: "bold" }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>

            <Divider />

            {/* Suggested Destinations */}
            <Box sx={{ px: 0, py: 1 }}>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ mb: 1 }}
              >
                {t("search.suggestedDestinations")}
              </Typography>
              <List dense>
                {suggestedDestinations.map((item) => (
                  <ListItem
                    key={item.id}
                    button
                    sx={{ borderRadius: "8px" }}
                    onClick={() => handleSelect(item.name)}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: "#f5f5f5", color: "black" }}>
                        {item.icon}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={item.name}
                      secondary={item.description}
                      primaryTypographyProps={{ fontWeight: "bold" }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </>
        )}
      </Box>
    </Dialog>
  );
};

const MobileDatePopup = ({
  open,
  onClose,
  onDateSelect,
  checkInDate,
  checkOutDate,
}) => {
  const [selectedDates, setSelectedDates] = useState({
    checkIn: checkInDate,
    checkOut: checkOutDate,
  });
  const [activeField, setActiveField] = useState("checkIn");
  const [currentMonth, setCurrentMonth] = useState(
    checkInDate ? new Date(checkInDate) : new Date()
  );

  useEffect(() => {
    setSelectedDates({ checkIn: checkInDate, checkOut: checkOutDate });
    if (open) {
      setActiveField("checkIn");
      setCurrentMonth(checkInDate ? new Date(checkInDate) : new Date());
    }
  }, [open, checkInDate, checkOutDate]);

  const handleDateSelect = (date) => {
    if (activeField === "checkIn") {
      if (!selectedDates.checkOut || date <= selectedDates.checkOut) {
        setSelectedDates({ ...selectedDates, checkIn: date });
        setActiveField("checkOut");
        const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        if (date.getDate() > lastDay.getDate() - 7) {
          setCurrentMonth(new Date(date.getFullYear(), date.getMonth() + 1, 1));
        }
      } else {
        setSelectedDates({ checkIn: date, checkOut: null });
        setActiveField("checkOut");
      }
    } else if (activeField === "checkOut") {
      if (selectedDates.checkIn && date > selectedDates.checkIn) {
        setSelectedDates({ ...selectedDates, checkOut: date });
      } else if (!selectedDates.checkIn) {
        setSelectedDates({ checkIn: date, checkOut: null });
        setActiveField("checkOut");
      }
    }
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    if (direction === "prev") {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };

  const generateCalendarDays = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push({ day: null, disabled: true });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push({ day: i, date });
    }
    return days;
  };

  const calendarDays = generateCalendarDays(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );
  if (!open) return null;

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      TransitionComponent={Slide}
      TransitionProps={{ direction: "up" }}
      sx={{ zIndex: 2100 }}
      PaperProps={{ sx: { bgcolor: "#fff" } }}
    >
      <Box sx={{ display: "flex", alignItems: "center", p: 2 }}>
        <IconButton onClick={onClose}>
          <ChevronLeft />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>
          {activeField === "checkIn"
            ? t("search.checkinDate")
            : t("search.checkoutDate")}
        </Typography>
        <Box width={40} />
      </Box>
      <Divider />
      <Box sx={{ display: "flex", px: 2, pt: 2 }}>
        <Button
          fullWidth
          variant={activeField === "checkIn" ? "contained" : "outlined"}
          onClick={() => setActiveField("checkIn")}
          sx={{
            mr: 1,
            borderRadius: 2,
            textTransform: "none",
            bgcolor: activeField === "checkIn" ? "#00C29B" : "transparent",
            color: activeField === "checkIn" ? "white" : "black",
            border: activeField === "checkIn" ? "none" : "1px solid #00000038",
          }}
        >
          {t("search.CheckIn")}
        </Button>
        <Button
          fullWidth
          variant={activeField === "checkOut" ? "contained" : "outlined"}
          onClick={() => {
            if (selectedDates.checkIn) {
              setActiveField("checkOut");
              if (selectedDates.checkIn) {
                setCurrentMonth(new Date(selectedDates.checkIn));
              }
            }
          }}
          disabled={!selectedDates.checkIn}
          sx={{
            ml: 1,
            borderRadius: 2,
            textTransform: "none",
            bgcolor: activeField === "checkOut" ? "#00C29B" : "transparent",
            color: activeField === "checkOut" ? "white" : "black",
            border: activeField === "checkOut" ? "none" : "1px solid #00000038",
          }}
        >
          {t("search.CheckOut")}
        </Button>
      </Box>

      <Box sx={{ p: 2 }}>
        <Box>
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
              {currentMonth.toLocaleString("default", { month: "long" })}{" "}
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
            {calendarDays.map((dayObj, index) => (
              <DayCell
                key={`mobile-${index}`}
                day={dayObj.day}
                disabled={dayObj.disabled}
                selected={
                  dayObj.date &&
                  ((selectedDates.checkIn &&
                    dayObj.date.getTime() ===
                    selectedDates.checkIn?.getTime()) ||
                    (selectedDates.checkOut &&
                      dayObj.date.getTime() ===
                      selectedDates.checkOut?.getTime()))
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
                  (activeField === "checkIn" ||
                    (activeField === "checkOut" &&
                      selectedDates.checkIn &&
                      dayObj.date > selectedDates.checkIn))
                }
                onClick={() => dayObj.date && handleDateSelect(dayObj.date)}
              />
            ))}
          </Box>
        </Box>

        <Box sx={{ mt: 3, p: 2, bgcolor: "action.hover", borderRadius: 1 }}>
          <Typography variant="subtitle2">Selected dates</Typography>
          <Typography variant="body2">
            {selectedDates.checkIn
              ? selectedDates.checkIn.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })
              : t("cruiseSearch.selectDate")}
            {" to "}
            {selectedDates.checkOut
              ? selectedDates.checkOut.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })
              : t("search.checkoutDate")}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              mr: 2,
              borderRadius: 2,
              textTransform: "none",
              background: "#D9D9D93D",
              border: "none",
              color: "black",
            }}
          >
            {t("filter.cancel")}
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              onDateSelect(selectedDates);
              onClose();
            }}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              background: "#00C29B",
              border: "none",
            }}
            disabled={!selectedDates.checkIn || !selectedDates.checkOut}
          >
            {t("filter.apply")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};
const MobileWhatPopup = ({ open, onClose, initialValue, onSearchSelect }) => {
  const [searchValue, setSearchValue] = useState(initialValue || "");

  useEffect(() => {
    setSearchValue(initialValue || "");
  }, [initialValue]);

  const handleSearchClick = () => {
    onSearchSelect(searchValue);
    onClose();
  };

  if (!open) return null;

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      sx={{
        zIndex: 2100,
        "& .MuiDialog-container": {
          backgroundColor: "#fff",
        },
      }}
      PaperProps={{
        sx: {
          bgcolor: "#fff",
          boxShadow: "none",
          borderRadius: 0,
          margin: 0,
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          height: "56px",
          px: 2,
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <IconButton onClick={onClose} sx={{ color: "#000" }}>
          <ChevronLeftIcon />
        </IconButton>

        <Typography
          variant="subtitle1"
          sx={{
            flex: 1,
            textAlign: "center",
            fontWeight: 600,
            ml: "-40px",
          }}
        >
          {t("search.whatAreYouLookingFor")}
        </Typography>

        <Box width="40px" />
      </Box>
      <Box sx={{ p: 2 }}>
        <TextField
          fullWidth
          placeholder={t("search.searchName")}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#757575" }} />
              </InputAdornment>
            ),
            sx: {
              borderRadius: "50px",
              backgroundColor: "#f5f5f5",
              "& fieldset": { border: "none" },
            },
          }}
        />
        <Box sx={{ mt: 2, textAlign: "right" }}>
          <Button
            variant="contained"
            size="small"
            sx={{
              borderRadius: "20px",
              textTransform: "none",
              fontWeight: 500,
              backgroundColor: "#00C29B",
              px: 3,
              "&:hover": {
                backgroundColor: "#3b9e6d",
              },
            }}
            onClick={handleSearchClick}
          >
            {t("share.search")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

const MobileGuestPopup = ({ open, onClose, guestCount, onGuestSelect }) => {
  const [localGuests, setLocalGuests] = useState(guestCount);

  const handleChange = (field, value) => {
    setLocalGuests({ ...localGuests, [field]: value });
  };

  const handleApply = () => {
    onGuestSelect(localGuests);
    onClose();
  };

  useEffect(() => {
    setLocalGuests(guestCount);
  }, [open, guestCount]);

  if (!open) return null;

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      TransitionComponent={Slide}
      TransitionProps={{ direction: "up" }}
    >
      <Box sx={{ display: "flex", alignItems: "center", p: 2 }}>
        <IconButton onClick={onClose}>
          <ChevronLeft />
        </IconButton>
        <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>
          {t("dateTime.guests")}
        </Typography>
        <Box width={40} />
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        {[t("search.adults"), t("search.children"), t("search.Rooms")].map((type) => (
          <Box
            key={type}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography sx={{ textTransform: "capitalize" }}>{type}</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <IconButton
                onClick={() =>
                  handleChange(type, Math.max(0, localGuests[type] - 1))
                }
                disabled={localGuests[type] <= 0}
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  width: 36,
                  height: 36,
                }}
              >
                <Remove fontSize="small" />
              </IconButton>
              <Typography sx={{ minWidth: 24, textAlign: "center" }}>
                {localGuests[type]}
              </Typography>
              <IconButton
                onClick={() => handleChange(type, localGuests[type] + 1)}
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  width: 36,
                  height: 36,
                }}
              >
                <Add fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        ))}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
          <Button
            onClick={onClose}
            sx={{
              mr: 2,
              background: "#D9D9D9",
              color: "black",
              fontSize: "13px",
              textTransform: "none",
            }}
          >
            {t("buttons.cancel")}
          </Button>
          <Button
            variant="contained"
            onClick={handleApply}
            sx={{ background: "#00C29B", fontSize: "13px" }}
          >
            {t("buttons.apply")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

const PearlSearchBar = ({
  selectedSubCategories,
  setHeaderFilter = () => { },
  filteredSubCategories,
  activeCategory
}) => {
  // const [searchWhatQuery, setSearchWhatQuery] = useState("");
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [activeDialog, setActiveDialog] = useState(null);
  const [activeField, setActiveField] = useState("checkIn");
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [locationSearchQuery, setLocationSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState({
    checkIn: null,
    checkOut: null,
  });
  const [guestCount, setGuestCount] = useState({
    adults: 0,
    children: 0,
    rooms: 0,
  });
  const [location, setLocation] = useState({
    address: "",
    lat: null,
    lng: null,
    postalcode: null,
  });
  const searchBarRef = useRef(null);
  const [mobilePopupOpen, setMobilePopupOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");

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
    if (isMobile) {
      setMobilePopupOpen(true);
      setMobileSection(field || dialogName);
      return;
    }
    if (field) setActiveField(field);
    setActiveDialog(activeDialog === dialogName ? null : dialogName);
  };

  const handleDateSelect = (dates) => {
    setDateRange(dates);
    setCheckInDate(dates.checkIn);
    setCheckOutDate(dates.checkOut);
  };

  const handleGuestSelect = (guests) => {
    setGuestCount(guests);
    setActiveDialog(null);
  };

  const handleLocationSelect = (locationData) => {
    setLocation(locationData);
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
    let text = `${guestCount.adults} ${guestCount.adults === 1 ? "guest" : t("search.SelGuests")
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

    let payload = null;

    switch (activeCategory.slug) {
      case "travel":
        payload = {
          // hotel: {
          checkin_date: formatDateForAPI(dateRange.checkIn),
          checkout_date: formatDateForAPI(dateRange.checkOut),
          adults: guestCount.adults,
          children: guestCount.children,
          rooms: guestCount.rooms,
          address: location.address,
          latitude: location.lat,
          longitude: location.lng,
          postal_code: location.postalcode,
          productName: productSearchQuery,
        };
        // };
        break;

      case "relaxation":
      case "aesthetics":
        payload = {
          //astAndRelx: {
          title: productSearchQuery,
          address: location.address,
          postal_code: location.postalcode,
          latitude: location.lat,
          longitude: location.lng,
          //},
        };
        break;

      case "art_and_culture":
        payload = {
          //artCulture: {
          title: productSearchQuery,
          address: location.address,
          postal_code: location.postalcode,
          latitude: location.lat,
          longitude: location.lng,
          startDate: "",
          //},
        };
        break;

      case "music":
        payload = {
          //music: {
          title: productSearchQuery,
          address: location.address,
          postal_code: location.postalcode,
          latitude: location.lat,
          longitude: location.lng,
          startDate: "",
          // },
        };
        break;

      case "experiences":
        payload = {
          //experienceBooking: {
          title: productSearchQuery,
          address: location.address,
          postal_code: location.postalcode,
          latitude: location.lat,
          longitude: location.lng,
          startDate: "",
          //},
        };
        break;

      case "food_drink":
        payload = {
          //foodanddrink: {
          title: productSearchQuery,
          address: location.address,
          postal_code: location.postalcode,
          latitude: location.lat,
          longitude: location.lng,
          //},
        };
        break;

      case "product_purchase":
        payload = {
          //productpurchase: {
          title: productSearchQuery,
          address: location.address,
          postal_code: location.postalcode,
          latitude: location.lat,
          longitude: location.lng,
          //},
        };
        break;

      default:
        console.warn("No matching category for payload");
        break;
    }

    if (payload) {
      console.log("Sending payload to API:", payload);
      setHeaderFilter(payload);
    }
  };

  const handleSearchWhat = (event) => {
    const value = event.target.value;
    console.log("Searching for:", value);
    setProductSearchQuery(value);
  };

  const SearchField = ({
    placeholder,
    secondaryText,
    flex,
    dialogName,
    fieldName,
    startIcon,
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
        // "&:hover": {
        //   backgroundColor: "#f5f5f5"
        // }
      }}
      onClick={() => toggleDialog(dialogName, fieldName)}
    >
      <Box>
        <InputAdornment
          position="start"
          sx={{
            mr: 0,
            paddingRight: "0px",
            alignItems: "center",
            marginLeft: "0px",
            marginRight: "0px",
          }}
        >
          {startIcon}
        </InputAdornment>
        <Box sx={{ fontWeight: "bold", fontSize: "0.875rem" }}>
          {placeholder}
        </Box>
        <Box sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
          {secondaryText}
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box ref={searchBarRef}>
      {!isMobile && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "background.paper",
            borderRadius: "20px",
            p: 0.5,
            paddingRight: "5px",
            width: "100%",
            marginTop: "0px",
            border: "1px solid #00C29B",
            position: "relative",
            "& .MuiInputAdornment-root ": {
              display: "none",
            },
            height: "50px",
          }}
        >
          <TextField
            id="search-field-product"
            type="search"
            placeholder={t("search.searchProducts")}
            variant="outlined"
            size="small"
            label={t("search.what")}
            value={productSearchQuery}
            onChange={handleSearchWhat}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {/* <SearchIcon /> */}
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  border: "none",
                },
                "&:hover fieldset": {
                  border: "none",
                },
                "&.Mui-focused fieldset": {
                  border: "none",
                },
                fontSize: "13px",
                paddingBottom: "0px",
                paddingLeft: "3px",
                paddingRight: "3px",
                color: "gray",
                marginBottom: "-5px",
              },
              "& .MuiInputBase-input": {
                fontSize: "13px",
                paddingBottom: "0px",
                paddingLeft: "11px",
                paddingRight: "5px",
                color: "gray",
                marginBottom: "-5px",
              },
              "& .MuiInputLabel-root": {
                fontSize: "16px !important",
                fontWeight: "bold !important",
                color: "#000",
                marginTop: "13px",
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#000 !important",
              },
              "& .MuiOutlinedInput-root.Mui-focused .MuiInputBase-input": {
                color: "#000 !important",
              },
              "& .MuiInputBase-input::placeholder": {
                fontSize: "12px",
                color: "#000",
              },
              "& .MuiInputBase-input[type='search']::-webkit-search-cancel-button":
              {
                WebkitAppearance: "none",
                cursor: "pointer",
                height: "12px",
                width: "12px",
                backgroundImage:
                  'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="%23000"><line x1="1" y1="1" x2="13" y2="13" stroke="%23000" stroke-width="2"/><line x1="13" y1="1" x2="1" y2="13" stroke="%23000" stroke-width="2"/></svg>\')',
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              },
              "& .MuiInputBase-input[type='search']::-webkit-search-cancel-button":
              {
                WebkitAppearance: "none",
                cursor: "pointer",
                height: "12px",
                width: "12px",
                backgroundImage:
                  'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="%23000"><line x1="1" y1="1" x2="13" y2="13" stroke="%23000" stroke-width="2"/><line x1="13" y1="1" x2="1" y2="13" stroke="%23000" stroke-width="2"/></svg>\')',
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              },
              maxWidth: { md: "150px", sm: "120px", md: "120px", lg: "150px" },
              width: { md: "90px", sm: "120px", md: "120px", lg: "150px" },
            }}
          />

          {/* <SearchField
            placeholder="what Nagar"
            secondaryText={
              <Box
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  maxWidth: { md: "150px", lg: "150px", sm: "150px" },
                  width: { md: "90px", lg: "120px", sm: "90px" },
                }}
              >
                {productSearchQuery || ("Search products")}
              </Box>
            }
            flex={1}
            dialogName="What"
            fieldName="search"
            startIcon={<SearchIcon sx={{ color: "#7f7e7e" }} />}
          /> */}
          <VerticalDivider
            orientation="vertical"
            flexItem
            sx={{ color: "#00C29B", background: "#00C29B" }}
          />
          {/* <SearchField
            placeholder="where"
            secondaryText={
              <Box
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  maxWidth: { md: "150px", lg: "150px", sm: "150px" },
                  width: { md: "90px", lg: "120px", sm: "90px" },
                }}
              >
                {location.address || (t("search.searchDestinations"))}
                {location.address || ("Search destinations")}
                {locationSearchQuery || "Search destinations"}
              </Box>
            }
            flex={2}
            dialogName="where"
            fieldName="location"
            startIcon={<LocationOnIcon sx={{ color: "#7f7e7e" }} />}
            value={locationSearchQuery}
            onChange={(e) => setLocationSearchQuery(e.target.value)}
          /> */}
          {/* <SearchField
            placeholder="where"
            secondaryText={
              <Box sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: { md: "150px", lg: "150px", sm: "150px" }, width: { md: "90px", lg: "120px", sm: "90px" } }}>
                {locationSearchQuery || "Search destinations"}
              </Box>
            }
            flex={2}
            dialogName="where"
            fieldName="location"
            startIcon={<LocationOnIcon sx={{ color: "#7f7e7e" }} />}
            value={locationSearchQuery}
            onChange={(e) => setLocationSearchQuery(e.target.value)}
          /> */}

          <TextField
            id="search-field-location"
            type="search"
            placeholder={t("search.searchDestinations")}
            variant="outlined"
            size="small"
            // fullWidth
            label={t("search.where")}
            value={locationSearchQuery}
            // onChange={handleSearchWhat}
            onChange={(e) => setLocationSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  border: "none",
                },
                "&:hover fieldset": {
                  border: "none",
                },
                "&.Mui-focused fieldset": {
                  border: "none",
                },
                fontSize: "13px",
                paddingBottom: "0px",
                paddingLeft: "11px",
                paddingRight: "5px",
                color: "gray",
                marginBottom: "-5px",
              },
              "& .MuiInputBase-input": {
                fontSize: "13px",
                paddingBottom: "0px",
                paddingLeft: "5px",
                paddingRight: "5px",
                color: "gray",
                marginBottom: "-5px",
              },
              "& .MuiInputLabel-root": {
                fontSize: "16px !important",

                fontWeight: "bold !important",
                color: "#000",
                marginTop: "13px",
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#000 !important",
              },
              "& .MuiOutlinedInput-root.Mui-focused .MuiInputBase-input": {
                color: "#000 !important",
              },
              "& .MuiInputBase-input::placeholder": {
                fontSize: "12px",
                color: "#000",
              },
              "& .MuiInputBase-input[type='search']::-webkit-search-cancel-button":
              {
                WebkitAppearance: "none",
                cursor: "pointer",
                height: "12px",
                width: "12px",
                backgroundImage:
                  'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="%23000"><line x1="1" y1="1" x2="13" y2="13" stroke="%23000" stroke-width="2"/><line x1="13" y1="1" x2="1" y2="13" stroke="%23000" stroke-width="2"/></svg>\')',
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
              },
              maxWidth: { md: "150px", sm: "120px", md: "120px", lg: "150px" },
              width: { md: "90px", sm: "120px", md: "120px", lg: "150px" },
            }}
            onClick={() => toggleDialog("where", "location")}
          />
          {/* <SearchField
            placeholder="where"
            secondaryText={
              <Box
                onClick={() => setActiveDialog("where")} 
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  maxWidth: { md: "150px", lg: "150px", sm: "150px" },
                  width: { md: "90px", lg: "120px", sm: "90px" },
                  cursor: "text", 
                  color: locationSearchQuery ? "inherit" : "gray", 
                }}
              >
                {locationSearchQuery || "Search destinations"}
              </Box>
            }
            flex={2}
            dialogName="where"
            fieldName="location"
            startIcon={<LocationOnIcon sx={{ color: "#7f7e7e" }} />}
            value={locationSearchQuery}
            onChange={(e) => setLocationSearchQuery(e.target.value)}
          /> */}

          <VerticalDivider
            orientation="vertical"
            flexItem
            sx={{ color: "#00C29B", background: "#00C29B" }}
          />

          <SearchField
            // placeholder={t("search.when")}
            placeholder={t("search.when")}
            secondaryText={
              <Box
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  maxWidth: { md: "150px", lg: "150px", sm: "150px" },
                  width: { md: "90px", lg: "120px", sm: "90px" },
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
                    <span style={{ color: "#999" }}>Select check-out</span>
                  </>
                ) : (
                  t("search.selectDates")
                )}
              </Box>
            }
            flex={1}
            dialogName="date"
            fieldName="dateRange"
            onClick={() => {
              setActiveDialog("date");
              setActiveField(dateRange.checkIn ? "checkOut" : "checkIn");
            }}
          />
          <VerticalDivider
            orientation="vertical"
            flexItem
            sx={{ color: "#00C29B", background: "#00C29B" }}
          />
          <SearchField
            // placeholder={t("search.howMany")}
            placeholder={t("search.howMany")}
            secondaryText={
              <Box
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  maxWidth: { md: "150px", lg: "150px", sm: "150px" },
                  width: { md: "90px", lg: "120px", sm: "90px" },
                }}
              >
                {getGuestText() || "Add Adult"}
              </Box>
            }
            flex={1}
            dialogName="who"
            fieldName="guests"
            startIcon={<PeopleIcon sx={{ color: "#7f7e7e" }} />}
          />
          <VerticalDivider
            orientation="vertical"
            flexItem
            sx={{ color: "#00C29B", background: "#00C29B" }}
          />
          <Button
            variant="contained"
            color="primary"
            sx={{
              borderRadius: "20px",
              p: "8px",
              maxWidth: { md: "150px", lg: "150px", sm: "150px" },
              width: { md: "85px", lg: "85px", sm: "85px" },
              marginLeft: "5px",
              textTransform: "none",
              height: { md: "30px", lg: "30px", sm: "25px" },
              fontWeight: "bold",
              color: "#fff",
              background: "#00C29B",
              "& .MuiButton-startIcon": {
                marginLeft: "0px",
                marginRight: "0px",
              },
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none", 
              }
            }}
            onClick={handleSearch}
          // startIcon={<SearchIcon color="black" />}
          >
            {/* {t("buttons.search")} */}
           {t("buttons.search")}
            {/* <SearchIcon color="black" sx={{ ml: 1, width: "20px" }} /> */}
          </Button>
        </Box>
      )}

      {isMobile && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            // bgcolor: "background.paper",
            borderRadius: "32px",
            p: 0.5,
            // width: {xs:"100%",sm:"100px"},
            border: "1px solid #00000038",
            paddingRight: "8px",
            paddingLeft: "15px",
            position: "relative",
            minHeight: "33px",
            // height: "30px",
            maxWidth: "100%",
            justifyContent: "start",
            width: { xs: "160px", sm: "100%" },
            gap: "5px",
          }}
          onClick={() => {
            setMobilePopupOpen(true);
            setMobileSection(null);
          }}
        >
          <SearchIcon
            sx={{ color: "#7f7e7e", fontSize: { xs: "20px", sm: "25px" } }}
          />
           {t("buttons.search")}
        </Box>
      )}

      <DestinationPopup
        open={activeDialog === "where"}
        onClose={() => setActiveDialog(null)}
        onLocationSelect={handleLocationSelect}
        searchQuery={locationSearchQuery}
        setSearchQuery={setLocationSearchQuery}
      />
      <DatePickerDialog
        open={activeDialog === "date"}
        onClose={() => setActiveDialog(null)}
        onDateSelect={handleDateSelect}
        activeField={activeField}
        setActiveField={setActiveField}
        initialDates={dateRange}
      />
      <GuestPickerDialog
        open={activeDialog === "who"}
        onClose={() => setActiveDialog(null)}
        onGuestSelect={handleGuestSelect}
        filteredSubCategories={filteredSubCategories}
      />
      <SearchInputDialog
        open={activeDialog === "What"}
        onClose={() => setActiveDialog(null)}
        onSearchSelect={setProductSearchQuery}
        initialValue={productSearchQuery}
      />
      <MobileSearchPopup
        open={mobilePopupOpen && !mobileSection}
        onClose={() => setMobilePopupOpen(false)}
        onOpenSection={setMobileSection}
        activeSection={mobileSection}
        location={location}
        checkInDate={checkInDate}
        checkOutDate={checkOutDate}
        guestCount={guestCount}
        handleLocationClick={() => setMobileSection("location")}
        handleDateClick={(field) => {
          setActiveField(field);
          setMobileSection("dates");
        }}
        handleGuestClick={() => setMobileSection("guests")}
        handleSearch={handleSearch}
        formatDate={formatDate}
        getGuestText={getGuestText}
        productSearchQuery={productSearchQuery}
      />

      <MobileLocationPopup
        open={mobilePopupOpen && mobileSection === "location"}
        onClose={() => setMobileSection(null)}
        onLocationSelect={handleLocationSelect}
        searchQuery={mobileSearchQuery}
        setSearchQuery={setMobileSearchQuery}
        recentSearches={[
          {
            id: 1,
            name: "North Goa",
            dates: "7 Jun – 3 Jul",
            guests: "2 guests",
          },
        ]}
        suggestedDestinations={[
          {
            id: 1,
            name: "Nearby",
            description: "Find what's around you",
            icon: <NearMeIcon sx={{ color: "#7f7e7e" }} />,
          },
          {
            id: 2,
            name: "Jaipur, Rajasthan",
            description: "Guests interested in North Goa also looked here",
            icon: <LocationOnIcon sx={{ color: "#7f7e7e" }} />,
          },
          {
            id: 3,
            name: "New Delhi, Delhi",
            description: "Family-friendly",
            icon: <FamilyRestroomIcon sx={{ color: "#7f7e7e" }} />,
          },
          {
            id: 4,
            name: "Mumbai, Maharashtra",
            description: "Guests interested in North Goa also looked here",
            icon: <LocationOnIcon sx={{ color: "#7f7e7e" }} />,
          },
          {
            id: 5,
            name: "Pune City, Maharashtra",
            description: "For sights like Dagdusheth Halwai Ganpati Temple",
            icon: <TempleHinduIcon sx={{ color: "#7f7e7e" }} />,
          },
          {
            id: 6,
            name: "Calangute, Goa",
            description: "Popular beach destination",
            icon: <BeachAccessIcon sx={{ color: "#7f7e7e" }} />,
          },
        ]}
      />
      <MobileDatePopup
        open={mobilePopupOpen && mobileSection === "dates"}
        onClose={() => setMobileSection(null)}
        onOpenSection={setMobileSection}
        onDateSelect={(dates) => {
          setCheckInDate(dates.checkIn);
          setCheckOutDate(dates.checkOut);
          setMobileSection(null);
        }}
        checkInDate={checkInDate}
        checkOutDate={checkOutDate}
        activeField={activeField}
        setActiveField={setActiveField}
      />
      <MobileGuestPopup
        open={mobilePopupOpen && mobileSection === "guests"}
        onClose={() => setMobileSection(null)}
        guestCount={guestCount}
        onGuestSelect={(guests) => {
          setGuestCount(guests);
          setMobileSection(null);
        }}
      />
      <MobileWhatPopup
        open={mobilePopupOpen && mobileSection === "What"}
        onClose={() => setMobileSection(null)}
        initialValue={productSearchQuery}
        onSearchSelect={(query) => {
          setProductSearchQuery(query);
          setMobileSection(null);
        }}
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

export default PearlSearchBar;
