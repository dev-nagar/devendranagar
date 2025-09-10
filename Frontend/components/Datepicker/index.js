import React, { useState } from "react";
import Calendar from "../Calendar";
import { FaCalendarAlt, FaClock, FaUsers } from "react-icons/fa"; // Use the calendar and clock icons
import {
  InputAdornment,
  IconButton,
  TextField,
  Button,
  Image,
  MenuItem,
  FormControl,
  Select,
  FormHelperText,
} from "@mui/material";
import { Discount } from "@mui/icons-material";

const CustomDatePicker = ({
  blockedDates = [],
  blockedTimes = [],
  onDateChange,
  onTimeChange,
}) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);
  const [guestDropdownOpen, setGuestDropdownOpen] = useState(false);
  const [selectedGuests, setSelected] = useState(2);
  const [selectedTime, setSelectedTime] = useState("");
  const [discount, setDiscount] = useState(null);

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setCalendarOpen(false);
    if (onDateChange) onDateChange(date);
    updateDiscount(date, selectedTime);
  };

  const discountData = [
    { date: "2024-12-15", time: "10:00", discount: 20 },
    { date: "2024-12-25", time: "18:00", discount: 30 },
  ];

  const handleTimeClick = (time) => {
    setSelectedTime(time);
    setTimeDropdownOpen(false);
    if (onTimeChange) onTimeChange(time);
    updateDiscount(selectedDate, time);
  };

  const handleGuestClick = (count) => {
    setSelectedGuests(count);
    setGuestDropdownOpen(false);
  };

  const timeSlots = {
    Breakfast: ["9:00", "9:30", "10:00", "10:30"],
    Lunch: ["11:30", "12:00", "12:30", "13:00", "13:30", "14:00"],
    Dinner: ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"],
  };

  const updateDiscount = (date, time) => {
    if (date && time) {
      const formattedDate = new Date(date).toISOString().split("T")[0];
      const foundDiscount = discountData.find(
        (item) => item.date === formattedDate && item.time === time
      );
      setDiscount(foundDiscount ? foundDiscount.discount : null);
    } else {
      setDiscount(null);
    }
  };
  const dateData = {
    "2024-12-15": "-10%",
    "2024-12-20": "-20%",
    "2024-12-29": "-20%",
    "2024-12-01": "-20%",
    "2024-12-02": "-20%",
    "2024-12-17": "-20%",
  };

  const BodyMassage = [
    {
      id: 1,
      price: "50.00$",
      name: "Full Body Massage",
      time: "Duration- 45 min",
      description: "Relax and rejuvenate with our full body massage service.",
      image: "/images/body.png",
    },
    {
      id: 1,
      price: "50.00$",
      name: "Full Body Massage",
      time: "Duration- 45 min",
      description: "Relax and rejuvenate with our full body massage service.",
      image: "/images/body.png",
    },
    {
      id: 1,
      price: "50.00$",
      name: "Full Body Massage",
      time: "Duration- 45 min",
      description: "Relax and rejuvenate with our full body massage service.",
      image: "/images/body.png",
    },
  ];

  return (
    <div className="container" style={{ position: "relative" }}>
      <h5 className="text-center">On-Site</h5>
      <p className="text-center pt-40 pb-40" style={{ fontSize: "18px" }}>
        Book on-site appointments for your beauty and relaxation needs.
      </p>
      <div className="row text-center">
        <div className="col-md-6 col-lg-6 col-sm-12">
          <div className="form_group_field col-lg-12 col-sm-12 col-md-12">
            <label htmlFor="gender" className="labelfontsizesbt">
              Service
            </label>
            <FormControl
              fullWidth
              // error={touched.gender && Boolean(errors.gender)}
              sx={{
                "& .MuiFormHelperText-root": {
                  paddingLeft: "10px",
                  marginLeft: "0px",
                  marginRight: "0px",
                },
                "& .MuiOutlinedInput-input.MuiSelect-select": {
                  textAlign: "left",
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  height: "50px",
                  "& fieldset": { borderColor: "#0000003D" },
                  "&:hover fieldset": {
                    borderColor: "#0000003D",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#0000003D",
                  },
                },
              }}
            >
              <Select
                id="service"
                name="service"
                value="" // Default value set to empty string
                displayEmpty
                inputProps={{ "aria-label": "Choose a Service" }}
                className="signup-textfield"
              >
                <MenuItem value="" disabled>
                  <em>Choose a service</em>
                </MenuItem>
                <MenuItem value="1">1</MenuItem>
                <MenuItem value="2">2</MenuItem>
                <MenuItem value="3">3</MenuItem>
              </Select>
            </FormControl>
          </div>
          <div className="col-md-12 form_group_field">
            <label>Date</label>
            <TextField
              fullWidth
              variant="outlined"
              value={selectedDate ? selectedDate.toLocaleDateString() : ""}
              placeholder="Select a date"
              onClick={() => setCalendarOpen(!calendarOpen)}
              style={{ borderRadius: "10px", border: "1px solid #0000002E" }}
              InputProps={{
                readOnly: true, // Makes the input read-only so that users can only select dates
                endAdornment: (
                  <InputAdornment position="start">
                    <IconButton
                      onClick={() => setCalendarOpen(!calendarOpen)}
                      style={{
                        color: "#00C29B",
                      }}
                    >
                      <FaCalendarAlt color="#00C29B" size={20} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {calendarOpen && (
              <div className="dropdown">
                <Calendar
                  selectedDate={selectedDate}
                  onDateClick={handleDateClick}
                  blockedDates={blockedDates.map((date) => new Date(date))}
                  sx={{
                    "& .MuiOutlinedInput-root": { border: "1px solid #ccc" },
                  }}
                  dateData={dateData}
                />
              </div>
            )}
          </div>
          <div className="col-md-12 form_group_field">
            <label>Time</label>
            <TextField
              fullWidth
              variant="outlined"
              value={selectedTime}
              placeholder="Select a time"
              onClick={() => setTimeDropdownOpen(!timeDropdownOpen)}
              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="start">
                    <IconButton
                      onClick={() => setTimeDropdownOpen(!timeDropdownOpen)}
                    >
                      <FaClock color="#00C29B" size={20} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {timeDropdownOpen && (
              <div className="dropdowntime">
                {Object.keys(timeSlots).map((meal) => (
                  <div key={meal}>
                    <h5 className="widthleft">{meal}</h5>
                    <div className="time-buttons">
                      {timeSlots[meal].map((time) => (
                        <Button
                          key={time}
                          variant={
                            selectedTime === time ? "contained" : "outlined"
                          }
                          color="success"
                          onClick={() => handleTimeClick(time)}
                          className="spacebetn"
                          style={{ marginRight: "10px", marginBottom: "10px" }}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="col-md-12 form_group_field">
            <label>Guests</label>
            <TextField
              fullWidth
              variant="outlined"
              value={selectedGuests}
              placeholder="Select guests"
              style={{
                width: "239px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              onClick={() => setGuestDropdownOpen(!guestDropdownOpen)}
              InputProps={{
                readOnly: true, // Makes the input read-only so that users can only select dates
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setGuestDropdownOpen(!guestDropdownOpen)}
                    >
                      <FaUsers color="#00C29B" size={20} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {guestDropdownOpen && (
              <div className="dropdownguest">
                {[...Array(10).keys()].map((i) => (
                  <Button
                    key={i + 1}
                    variant={
                      selectedGuests === i + 1 ? "contained" : "outlined"
                    }
                    color="success"
                    onClick={() => handleGuestClick(i + 1)}
                    style={{
                      width: "100%",
                      border: "none",
                      background: "none",
                      color: "black",
                      boxShadow: "none",
                      border: "1px solid #00000040",
                      borderRadius: "initial",
                    }}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="col-md-6 col-lg-6 col-sm-12">
          <h5 className="font-500 text-left">Service Rate and Duration</h5>

          {BodyMassage.map((massage) => (
            <div
              key={massage.id}
              className="datepicker-card row"
              style={{ marginBottom: "20px" }}
            >
              <div className="datepicker-image col-md-4">
                <img
                  src={massage.image}
                  alt={massage.name}
                  style={{
                    width: "170px",
                    height: "123px",
                    borderRadius: "12px",
                  }}
                />
              </div>
              <div className="datepicker-details col-md-8">
                <h6 className="datepicker-heading">{massage.name}</h6>
                <p className="datepicker-paragraph">{massage.description}</p>
                <p className="datepicker-description">Price: {massage.price}</p>
                <p className="datepicker-description">Time: {massage.time}</p>
              </div>
            </div>
          ))}

          <div
            className="col-xl-6 col-lg-6 col-md-6 col-sm-12"
            style={{ textAlign: "center" }}
          >
            <div className="form_group_field">
              <Button
                variant="contained"
                color="primary"
                fullWidth
                type="submit"
                className="btn btn-brand-lg font-md-bold"
                style={{
                  fontSize: "20px",
                  borderRadius: "10px",
                  fontWeight: "600",
                  fontFamily: "Montserrat",
                  width: "450px",
                  textAlign: "center",
                }}
              >
                Confirm Appointment
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .datepicker-description {
          font-size: 13px;
          font-weight: 500;
          line-height: 24.63px;
          text-align: left;
        }
        .datepicker-paragraph {
          padding-top: 6px;
          text-align: left;
          line-height: 14.63px;
          font-size: 13px;
          font-weight: 500;
        }
        .datepicker-heading {
          font-size: 14px;
          font-weight: 700;
          line-height: 18.29px;
          text-align: left;
        }
        .datepicker-details {
          border-left: none;
          width: 313px;
          height: 123px;
          padding: 10px 5px 10px 20px;
          border-radius: 0px 15px 15px 0px;
          margin: 0px 0;
        }
        .datepicker-image {
          margin-bottom: -4px;
          padding-left: 0px;
          padding-right: 0px;
        }
        .datepicker-card {
          margin-bottom: 20px;
          border: 1.5px solid #22b973;
          width: 472px;
          border-radius: 15px;
          flex-direction: row;
        }
        .VFswI {
          font-size: 12px;
          color: #fff;
          font-weight: bold;
          margin-top: 2px;
          background: black;
        }
        .spacebetn {
          margin-right: 10px !important;
          margin-bottom: 10px !important;
        }
        .widthleft {
          width: 100%;
          text-align: left;
        }
        .dropdownguest::-webkit-scrollbar {
          display: none; /* Hide scrollbar in Webkit-based browsers */
        }
        .dropdownguest {
          overflow: overlay;
          margin-top: 10px;
          width: 239px;
          height: 317px;
          position: static;
          top: 100%;
          left: 0;
          background: #d9d9d912;
          border: 1px solid #00000040;
          border-radius: 15px;
          z-index: 1000;
        }
        .dropdowntime {
          padding-left: 10px;
          width: 100%;
          height: auto;
          margin-top: 10px;
          position: static;
          top: 100%;
          left: 0;
          background: #d9d9d912;
          border: 1px solid #00000040;
          border-radius: 15px;
          padding-top: 10px;
          z-index: 1000;
        }
        .dropdown {
          text-align: center;
          display: inline;
          position: static;
          top: 100%;
          left: 0;
          width: 100%;
          border-radius: 15px;
          padding: 10px;
          z-index: 1000;
        }
        .time-picker {
          text-align: left;
        }
        .time-buttons {
          text-align: left;
          margin: 5px;
        }
        .guest-selector button {
          width: 100%;
          border-bottom: 1px solid #00000040;
        }
        label {
          font-weight: bold;
          margin-bottom: 5px;
          display: block;
          text-align: left;
        }
        .iGOywi {
          background: none;
          border: none;
          font-size: 10px;
          font-weight: bold;
          cursor: pointer;
          color: black;
        }

        label {
          width: 100%;
        }
        .rGhQx {
          border-radius: 10px;
          padding: 16px;
          width: 355px;
        }
        .borderradius {
          border: 1px solid #00000040;
          border-radius: 15px;
          padding: 20px;
        }
        .paddbtn {
          font-family: "Montserrat";
          font-size: 14px;
          line-height: 20px;
          font-weight: 400;
          text-decoration: none;
          position: relative;
          border-radius: 4px;
        }
        .textainleft {
          text-align: left;
        }
        .calendar {
          border: 1px solid #00000040;
          border-radius: 15px;
          padding: 20px;
        }
        .container {
          max-width: 1200px;
        }

        button {
          min-width: 50px;
        }
        .textainleft button {
          margin: 5px;
        }

        .calendar button {
          margin: 5px;
        }

        button.btncolor {
          background-color: #00C29B;
          border-color: #00C29B;
        }

        button.btn-outline-secondary {
          border: 1px solid #6c757d;
          background: none;
        }
      `}</style>
    </div>
  );
};

export default CustomDatePicker;
