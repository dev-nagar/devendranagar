import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Divider,
  Chip,
  Paper,
  InputAdornment,
  useMediaQuery,
  useTheme,
  Checkbox,
  IconButton,
} from "@mui/material";
import {
  Search as SearchIcon,
  LocationOn,
  CalendarToday,
  DirectionsBoat,
  ExpandMore,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import {
  fetcheCruiseDestination,
  fetcheDeparturePorts,
} from "@/store/cruiseFilterData/action";

const CruiseDatePicker = ({ open, onClose, onDateSelect, initialDate }) => {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [currentMonth, setCurrentMonth] = useState(
    initialDate
      ? new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
      : new Date(today.getFullYear(), today.getMonth(), 1)
  );

  useEffect(() => {
    if (open) {
      setSelectedDate(initialDate);
      const focusDate = initialDate || today;
      setCurrentMonth(
        new Date(focusDate.getFullYear(), focusDate.getMonth(), 1)
      );
    }
  }, [open, initialDate]);

  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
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

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    onDateSelect(date);
    onClose();
  };

  const generateCalendarDays = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    // Add empty days for alignment
    for (let i = 0; i < firstDay; i++) {
      days.push({ day: null, disabled: true });
    }

    // Add actual days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      date.setHours(0, 0, 0, 0);
      const isPast = date < today;
      days.push({
        day: i,
        date,
        isToday: date.toDateString() === today.toDateString(),
        isPast,
      });
    }

    return days;
  };

  const monthDays = generateCalendarDays(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );

  if (!open) return null;

  return (
    <Paper
      elevation={3}
      sx={{
        position: "absolute",
        top: "calc(100% + 10px)",
        left: 0,
        width: "100%",
        maxWidth: "400px",
        maxHeight: "70vh",
        overflow: "auto",
        zIndex: 1300,
        borderRadius: "8px",
        boxShadow: "0px 2px 16px rgba(0, 0, 0, 0.24)",
      }}
    >
      <Box sx={{ p: 3 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
            {selectedDate ? formatDate(selectedDate) : "Select Cruise Date"}
          </Typography>
        </Box>

        {/* Single Month Calendar */}
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <IconButton onClick={() => navigateMonth("prev")} size="small">
              <ChevronLeft />
            </IconButton>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
              {currentMonth.toLocaleString("default", { month: "long" })}{" "}
              {currentMonth.getFullYear()}
            </Typography>
            <IconButton onClick={() => navigateMonth("next")} size="small">
              <ChevronRight />
            </IconButton>
          </Box>

          <WeekdayHeaders />

          <CalendarGrid
            days={monthDays}
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
          />
        </Box>
      </Box>
    </Paper>
  );
};

const WeekdayHeaders = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", mb: 1 }}>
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
  </Box>
);

const CalendarGrid = ({ days, selectedDate, onDateSelect }) => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 1 }}>
    {days.map((dayObj, index) => (
      <DayCell
        key={`day-${index}`}
        day={dayObj.day}
        disabled={dayObj.disabled || dayObj.isPast}
        isToday={dayObj.isToday}
        selected={
          dayObj.date &&
          selectedDate &&
          dayObj.date.getTime() === selectedDate.getTime()
        }
        onClick={() => {
          if (dayObj.date && !dayObj.isPast) onDateSelect(dayObj.date);
        }}
      />
    ))}
  </Box>
);

const DayCell = ({ day, disabled, isToday, selected, onClick }) => {
  return (
    <Button
      disabled={disabled}
      onClick={onClick}
      sx={{
        minWidth: "30px",
        height: "35px",
        p: 0,
        borderRadius: "50%",
        color: disabled
          ? "text.disabled"
          : selected
            ? "white"
            : isToday
              ? "#00C29B"
              : "black",
        backgroundColor: selected ? "#00C29B" : "transparent",
        "&:hover": {
          backgroundColor: selected ? "" : "action.hover",
        },
        fontWeight: isToday ? "bold" : "normal",
        border: "none",
        "&:disabled": {
          color: "text.disabled",
          backgroundColor: "transparent",
        },
      }}
    >
      {day}
    </Button>
  );
};

const CruiseSearchingFilter = ({
  setCruiseProductServiceFilter = () => { },
}) => {
  const [selectedDestinations, setSelectedDestinations] = useState("");
  const [selectedPorts, setSelectedPorts] = useState("");
  const [activeFilter, setActiveFilter] = useState(null);
  const [cruiseDate, setCruiseDate] = useState(null);
  const [activeDialog, setActiveDialog] = useState(null);
  const searchBarRef = useRef(null);
  const dispatch = useDispatch();
  const [cruiseDestinationProduct, setCruiseDestinationProduct] = useState();
  const [cruisePortsProduct, setCruisePortsProduct] = useState();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    dispatch(
      fetcheCruiseDestination((response, error) => {
        if (response?.status === true) {
          setCruiseDestinationProduct(response?.data);
        } else {
          console.log("eerrrrr");
        }
      })
    );

    dispatch(
      fetcheDeparturePorts((response, error) => {
        if (response?.status === true) {
          setCruisePortsProduct(response?.data);
        } else {
          console.log("eerrrrr");
        }
      })
    );

    const handleClickOutside = (event) => {
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(event.target)
      ) {
        setActiveFilter(null);
        setActiveDialog(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dispatch]);

  const toggleFilter = (filterName) => {
    setActiveFilter(activeFilter === filterName ? null : filterName);
    setActiveDialog(null);
  };

  const handleFilterChange = (value, setSelected) => {
    setSelected(value);
    setActiveFilter(null);
    setSelectedPorts("");
    const filteredDataPort = cruiseDestinationProduct.filter(
      (item) => item.destination_name.toLowerCase() === value.toLowerCase()
    );
    cruisePortsProduct(filteredDataPort[0]?.ports);
  };
  const handleFilterChangePort = (value, setSelected) => {
    setSelectedPorts(value);
    setActiveFilter(null);
  };
  const SearchField = ({
    placeholder,
    secondaryText,
    filterName,
    icon,
    count = null,
    onClick,
    hideDropdownIcon = false,
  }) => (
    <Box
      sx={{
        px: 2,
        py: 1,
        cursor: "pointer",
        backgroundColor:
          activeFilter === filterName || activeDialog === filterName
            ? ""
            : "transparent",
        borderRadius: "24px",
        transition: "background-color 0.2s",
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minWidth: 0,
      }}
      onClick={onClick ? onClick : () => toggleFilter(filterName)}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <InputAdornment
          position="start"
          sx={{ mr: 1, color: "#7f7e7e", display: "none" }}
        >
          {icon}
        </InputAdornment>
        <Typography
          variant="body2"
          sx={{
            fontWeight: "bold",
            whiteSpace: "nowrap",
            flex: 1,
          }}
        >
          {placeholder}
        </Typography>
        {count && (
          <Chip
            label={count}
            size="small"
            sx={{ ml: 1, bgcolor: "transparent" }}
          />
        )}
        {!hideDropdownIcon && (
          <ExpandMore
            sx={{
              ml: 1,
              transform:
                activeFilter === filterName || activeDialog === filterName
                  ? "rotate(180deg)"
                  : "none",
              transition: "transform 0.2s",
            }}
          />
        )}
      </Box>

      <Typography
        variant="caption"
        sx={{
          color: "text.secondary",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          // ml: '32px',
          maxWidth: "200px",
          width: "150px",
          lineHeight: "12px",
        }}
      >
        {secondaryText}
      </Typography>
    </Box>
  );

  const FilterDropdown = ({ items, selected, setSelected }) => (
    <Paper
      sx={{
        position: "absolute",
        top: "calc(100% + 10px)",
        left: 0,
        right: 0,
        zIndex: 1000,
        p: 2,
        maxHeight: 300,
        overflow: "auto",
        boxShadow: 3,
      }}
    >
      {items?.map((item) => (
        <Box
          key={item.id}
          sx={{
            display: "flex",
            alignItems: "center",
            py: 1,
            borderBottom: "1px solid #eee",
            "&:last-child": { borderBottom: "none" },
            cursor: "pointer",
          }}
          onClick={() => handleFilterChange(item.destination_name, setSelected)}
        >
          <Box sx={{ ml: 1 }}>
            <Typography>{item.destination_name}</Typography>
            {item.count && (
              <Typography variant="caption" color="text.secondary">
                ({item.count})
              </Typography>
            )}
            {item.country && (
              <Typography variant="caption" color="text.secondary">
                {item.country}
              </Typography>
            )}
          </Box>
        </Box>
      ))}
    </Paper>
  );

  const PortFilterDropdown = ({ items, selected, setSelected }) => (
    <Paper
      sx={{
        position: "absolute",
        top: "calc(100% + 10px)",
        left: 0,
        right: 0,
        zIndex: 1000,
        p: 2,
        maxHeight: 300,
        overflow: "auto",
        boxShadow: 3,
      }}
    >
      {items?.map((item) => (
        <Box
          key={item.id}
          sx={{
            display: "flex",
            alignItems: "center",
            py: 1,
            borderBottom: "1px solid #eee",
            "&:last-child": { borderBottom: "none" },
            cursor: "pointer",
          }}
          onClick={() => handleFilterChangePort(item.name, setSelected)}
        >
          <Box sx={{ ml: 1 }}>
            <Typography>{item.name}</Typography>
            {item.count && (
              <Typography variant="caption" color="text.secondary">
                ({item.count})
              </Typography>
            )}
            {item.country && (
              <Typography variant="caption" color="text.secondary">
                {item.country}
              </Typography>
            )}
          </Box>
        </Box>
      ))}
    </Paper>
  );

  const onSearch = () => {
    const payload = {
      destination: selectedDestinations,
      port: selectedPorts,
      checkin_date: cruiseDate ? formatDate(cruiseDate) : null,
    };

    setCruiseProductServiceFilter(payload);
  };

  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Box ref={searchBarRef} sx={{ position: "relative", width: "100%" }}>
      <Paper
        elevation={0}
        sx={{
          p: isMobile ? 0.3 : 0.3,
          borderRadius: "20px",
          border: "1px solid #00C29B",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          gap: isMobile ? 1 : 0,
          flexWrap: isMobile ? "wrap" : "nowrap",
        }}
      >
        <SearchField
          placeholder="Destinations"
          secondaryText={selectedDestinations || "Any destination"}
          filterName="destinations"
          icon={<LocationOn />}
          count={selectedDestinations ? 1 : null}
          hideDropdownIcon={true}
        />

        <Divider
          orientation="vertical"
          flexItem
          sx={{
            borderColor: "#00C29B",
            mx: 1,
            height: "30px",
            display: isMobile ? "none" : "block",
            marginTop: "4px"
          }}
        />

        <SearchField
          placeholder="Cruise Date"
          secondaryText={cruiseDate ? formatDate(cruiseDate) : "Select date"}
          filterName="cruiseDate"
          icon={<CalendarToday />}
          onClick={() => {
            setActiveDialog("cruiseDate");
            setActiveFilter(null);
          }}
          hideDropdownIcon={true}
        />

        <Divider
          orientation="vertical"
          flexItem
          sx={{
            borderColor: "#00C29B",
            mx: 1,
            height: "30px",
            display: isMobile ? "none" : "block",
            marginTop: "4px"
          }}
        />

        <SearchField
          placeholder="Departure Ports"
          secondaryText={selectedPorts || "Any port"}
          filterName="ports"
          icon={<DirectionsBoat />}
          count={selectedPorts ? 1 : null}
          hideDropdownIcon={true}
        />
        <Divider
          orientation="vertical"
          flexItem
          sx={{
            borderColor: "#00C29B",
            mx: 1,
            height: "30px",
            display: isMobile ? "none" : "block",
            marginTop: "4px"
          }}
        />
        <Button
          variant="contained"
          style={{
            borderRadius: "20px",
            p: "10px",
            minWidth: "100px",
            textTransform: "none",
            height: "35px",
            fontWeight: "bold",
            color: "#fff",
            fontSize: "16px",
            background: "#00C29B",
            boxShadow: "none",
            marginRight: "0px",
            "&:hover": {
              background: "#3a8f6a",
            },
            alignSelf: isMobile ? "center" : "auto",
            mt: isMobile ? 2 : 0,
            width: isMobile ? "100%" : "auto",
          }}
          onClick={onSearch}
        // startIcon={<SearchIcon sx={{ color: "white" }} />}
        >
          Search
        </Button>
      </Paper>

      {activeFilter === "destinations" && (
        <FilterDropdown
          items={cruiseDestinationProduct}
          selected={selectedDestinations}
          setSelected={setSelectedDestinations}
        />
      )}

      {activeFilter === "ports" && (
        <PortFilterDropdown
          items={cruisePortsProduct}
          selected={selectedPorts}
          setSelected={setSelectedPorts}
        />
      )}

      <CruiseDatePicker
        open={activeDialog === "cruiseDate"}
        onClose={() => setActiveDialog(null)}
        onDateSelect={(date) => setCruiseDate(date)}
        initialDate={cruiseDate}
      />
    </Box>
  );
};

export default CruiseSearchingFilter;
