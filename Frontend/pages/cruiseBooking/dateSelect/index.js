import React, { useState } from "react";
import { Grid, Button, Typography, Box, Container } from "@mui/material";
import Layout from "@/components/layout/Layout";
import { FaChevronRight } from "react-icons/fa";

const DateTimeSelection = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showAllDates, setShowAllDates] = useState(false); // State to toggle the date list

  const dates = [
    "Mon 06 Jan",
    "Tue 07 Jan",
    "Wed 08 Jan",
    "Thur 06 Jan",
    "Mon 06 Jan",
    "Mon 06 Jan",
    "Mon 06 Jan",
    "Mon 06 Jan",
    "Wed 08 Jan",
    "Mon 10 Jan", // Added more dates
    "Tue 11 Jan", // Added more dates
    "Wed 12 Jan", // Added more dates
  ];

  const times = [
    "10:30 AM",
    "12:30 PM",
    "01:30 PM",
    "02:30 PM",
    "03:30 PM",
    "04:30 PM",
    "05:30 PM",
    "06:30 PM",
    "01:30 PM",
    "02:30 PM",
    "03:30 PM",
    "06:30 PM",
  ];

  const displayedDates = showAllDates ? dates : dates.slice(0, 9); // Show only the first 5 dates if not "see all"

  return (
    <>
      <Layout>
        <Container maxWidth="md" sx={{ mt: 15, textAlign: "center" }}>
          <Typography variant="h4" gutterBottom>
            Flying Rabbi Trampoline Park
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            30 Jan 2024, 9pm
          </Typography>
          <Box
            sx={{
              textAlign: "center",
              maxWidth: "100%",
              margin: "auto",
              mt: 5,
              p: 3,
              borderRadius: 2,
              boxShadow: "none",
              backgroundColor: "#D9D9D930",
            }}
          >
            <Typography variant="h5" fontWeight="" textAlign={"left"}>
              Select Date
            </Typography>
            <Grid container spacing={2} justifyContent="left" sx={{ mt: 2 }}>
              {displayedDates.map((date, index) => (
                <Grid item key={index}>
                  <Button
                    variant={selectedDate === date ? "contained" : "outlined"}
                    color="black"
                    onClick={() => setSelectedDate(date)}
                    sx={{
                      border: "1px solid #00C29B",
                      background: "#FFFFFF",
                      borderRadius: "8px",
                      height: "45px",
                      fontWeight: "500",
                      fontSize: "16px",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                    }}
                  >
                    {date}
                  </Button>
                </Grid>
              ))}
              {dates.length > 9 && (
                <Button
                  onClick={() => setShowAllDates(!showAllDates)}
                  sx={{
                    mt: 2, textTransform: "none", color: " #FF0D0D",
                    fontWeight: "500",
                    fontSize: "18px",
                    lineHeight: "100%",
                    paddingLeft: "20px",
                  }}
                >
                  {showAllDates ? (
                    <>
                      See less
                    </>
                  ) : (
                    <>
                      See all dates <FaChevronRight style={{ marginLeft: "5px", color: "#FF0D0D", fontSize: "16px" }} />
                    </>
                  )}

                  {/* {showAllDates ? "See less" : "See all dates"} <FaChevronRight icon="fa-duotone fa-thin fa-chevron-right" /> */}
                </Button>
              )}

            </Grid>

            {/* Show "See all dates" button if there are more than 5 dates */}

            <Typography variant="h5" fontWeight="" sx={{ mt: 3 }} textAlign={"left"}>
              Select Time
            </Typography>
            <Grid container spacing={2} justifyContent="left" sx={{ mt: 2 }}>
              {times.map((time, index) => (
                <Grid item key={index}>
                  <Button
                    variant={selectedTime === time ? "contained" : "outlined"}
                    color="black"
                    onClick={() => setSelectedTime(time)}
                    sx={{
                      border: "1px solid #00C29B",
                      background: "#FFFFFF",
                      borderRadius: "8px",
                      height: "45px",
                      fontWeight: "500",
                      fontSize: "16px",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                    }}
                  >
                    {time}
                  </Button>
                </Grid>
              ))}
            </Grid>

            <div
              className="col-xl-12 col-lg-12 col-md-12 col-sm-12"
              style={{ textAlign: "center" }}
            >
              <div className="form_group_field">
                <Button
                  variant="contained"
                  fullWidth
                  type="submit"
                  className="btn btn-brand-lg font-md-bold"
                  sx={{
                    fontSize: "18px !important",
                    borderRadius: "10px",
                    fontWeight: "600",
                    width: "300px !important",
                    mt: 8,
                    height: "40px !important",
                    lineHeight: "0px !important",
                  }}
                >
                  Proceed
                </Button>
              </div>
            </div>
          </Box>
        </Container>
      </Layout>
    </>
  );
};

export default DateTimeSelection;
