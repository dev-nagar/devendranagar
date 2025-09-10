import React, { useState } from "react";
import {
  Button,
  Box,
  Typography,
  Card,
  Checkbox,
  FormControlLabel,
  IconButton,
  Grid,
  Container,
} from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import Layout from "@/components/layout/Layout";
import { useRouter } from "next/router";

const dates = [
  { day: "Mon", date: 8, month: "Jan" },
  { day: "Tue", date: 9, month: "Jan" },
  { day: "Wed", date: 10, month: "Jan" },
  { day: "Thu", date: 11, month: "Jan" },
  { day: "Fri", date: 12, month: "Jan" },
];

const cinemas = [
  {
    name: "Inox",
    times: ["10:30 AM", "12:30 PM", "03:00 PM"],
    cancellation: false,
  },
  {
    name: "PVR",
    times: ["10:30 AM", "2:30 PM", "08:30 PM"],
    cancellation: true,
  },
  {
    name: "Cinemas - Zodiac Mall",
    times: ["12:30 PM", "03:30 PM"],
    cancellation: false,
  },
  {
    name: "Cine Square - Cinemas",
    times: ["05:30 PM", "08:30 PM", "11:00 PM"],
    cancellation: true,
  },
  {
    name: "Velocity",
    times: ["10:30 AM", "05:30 PM", "08:30 PM"],
    cancellation: true,
  },
];

const priceFilters = [
  { label: "0-200 €", value: "0-200" },
  { label: "200-300 €", value: "200-300" },
  { label: "300-400 €", value: "300-400" },
];

const MovieBooking = () => {
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const router = useRouter();

  const handleFilterChange = (event) => {
    const value = event.target.value;
    setSelectedFilters((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleDateChange = (direction) => {
    const currentIndex = dates.findIndex((d) => d.date === selectedDate.date);
    const newIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;

    if (newIndex >= 0 && newIndex < dates.length) {
      setSelectedDate(dates[newIndex]);
    }
  };

  const handleClick = () => {
    router.push("/movieBooking/seatingArrangement");
  }

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ marginTop: "70px", padding: 2 }}>
        {/* Movie Title */}
        <Typography variant="h4" textAlign="start" fontWeight="bold">
          Game Changer
        </Typography>
        <Typography
          variant="subtitle1"
          textAlign="start"
          color="gray"
          paddingLeft="50PX"
        >
          Action, Thriller
        </Typography>

        {/* Date Selection */}
        <Box display="flex" alignItems="center" justifyContent="start" my={2}>
          <IconButton
            onClick={() => handleDateChange("prev")}
            disabled={selectedDate.date === dates[0].date}
          >
            <ArrowBackIos />
          </IconButton>

          <Box display="flex" gap={1} flexWrap="wrap" justifyContent="start">
            {dates.map(({ day, date, month }) => (
              <Button
                key={date}
                onClick={() => setSelectedDate({ day, date, month })}
                sx={{
                  minWidth: 60,
                  backgroundColor:
                    selectedDate.date === date ? "#00C29B" : "white",
                  color: selectedDate.date === date ? "white" : "#00C29B",
                  border: "1px solid #00C29B",
                  borderRadius: 2,
                  "&:hover": { backgroundColor: "#00C29B", color: "white" },
                }}
              >
                <Box textAlign="center">
                  <Typography fontSize={14}>{day}</Typography>
                  <Typography fontSize={16} fontWeight="bold">
                    {date}
                  </Typography>
                  <Typography fontSize={14}>{month}</Typography>
                </Box>
              </Button>
            ))}
          </Box>

          <IconButton
            onClick={() => handleDateChange("next")}
            disabled={selectedDate.date === dates[dates.length - 1].date}
          >
            <ArrowForwardIos />
          </IconButton>
        </Box>

        {/* Main Layout */}
        <Grid container spacing={2}>
          {/* Cinema Listings */}
          <Grid
            item
            xs={12}
            md={9}
            sx={{
              border: "0.89px solid #D9D9D9",
              padding: "0px",
              paddingLeft: "0px",
              marginTop: "30px",
              "& .MuiGrid-item ": {
                paddingLeft: "0px",
              },
            }}
          >
            {cinemas.map((cinema) => (
              <Card
                key={cinema.name}
                sx={{
                  p: 2,
                  my: 2,
                  boxShadow: "none",
                  borderBottom: "0.89px solid #D9D9D9",
                }}
              >
                <Typography variant="h6" fontWeight="bold">
                  {cinema.name}
                </Typography>
                <Box
                  display="grid"
                  gridTemplateColumns="repeat(auto-fill, minmax(120px, 1fr))"
                  gap={1}
                  mt={1}
                >
                  {cinema.times.map((time) => (
                    <Button
                      key={time}
                      variant="outlined"
                      sx={{
                        borderColor: "#00C29B",
                        color: "#00C29B",
                        "&:hover": {
                          backgroundColor: "#00C29B",
                          color: "white",
                        },
                      }}
                      onClick={handleClick}
                    >
                      {time}
                    </Button>
                  ))}
                </Box>
                <Typography color="gray" fontSize={14} mt={1}>
                  {cinema.cancellation
                    ? "Cancellation Available"
                    : "Non-cancellable"}
                </Typography>
              </Card>
            ))}
          </Grid>

          {/* Filter Sidebar */}
          <Grid item xs={12} md={3}>
            <Box
              sx={{
                position: { md: "sticky" },
                top: { md: "20px" },
                backgroundColor: "white",
                boxShadow: 0,
                padding: 2,
                borderRadius: 2,
                border: "0.89px solid #D9D9D9",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                width: "203px",
              }}
            >
              <Typography fontWeight="bold" sx={{ mb: 1 }}>
                Price:
              </Typography>
              {priceFilters.map((filter) => (
                <FormControlLabel
                  key={filter.value}
                  control={
                    <Checkbox
                      checked={selectedFilters.includes(filter.value)}
                      onChange={handleFilterChange}
                      value={filter.value}
                      sx={{
                        color: "#00C29B",
                        "&.Mui-checked": {
                          color: "#00C29B",
                        },
                      }}
                    />
                  }
                  label={filter.label}
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
}

export default MovieBooking;
