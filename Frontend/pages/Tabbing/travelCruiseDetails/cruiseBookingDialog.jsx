import React, { useState, useEffect } from "react";
import { Container, Typography, FormControl, Select, MenuItem, IconButton, Button, Box, FormHelperText, Dialog, DialogTitle, DialogContent, DialogActions, OutlinedInput, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import CloseIcon from "@mui/icons-material/Close";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetcheCruiseData } from "@/store/hotelDetails/action";
import * as Yup from "yup";

export const cruiseBookingSchema = Yup.object({
  roomCategory: Yup.string().required("Room type is required"),
  customerName: Yup.string()
    .required("Customer name is required")
    .matches(/^[a-zA-Z\s]+$/, "Name must contain only letters and spaces")
    .min(2, "Name must be at least 2 characters"),
  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(/^\d{10}$/, "Phone number must be exactly 10 digits"),
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email address"),
});

const CruiseBookDialog = ({
  open,
  onClose,
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  categorySlugs,
  selectedSubCategoriesSlugs,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const productID = searchParams.get("productId");

  const { hotelDetails } = useSelector((state) => state.hotelDetails);

  // Form state
  const [petType, setPetType] = useState("");
  const [rooms, setRooms] = useState(1);
  const [members, setMembers] = useState(1);

  // Get selected room details
  const selectedRoom = hotelDetails?.data?.rooms?.find(
    (room) => room.roomType === values.roomCategory
  );
  const roomPrice = selectedRoom?.roomPrice || 0;
  const totalRoomPrice = roomPrice * rooms;
  const roomQuantity = selectedRoom?.roomQuantity || 1;
  const totalMembers = selectedRoom?.totalMembers || 1;

  useEffect(() => {
    if (productID) {
      dispatch(fetcheCruiseData(productID));
    }
  }, [dispatch, productID]);

  // Reset rooms and members when roomCategory changes
  useEffect(() => {
    setRooms(1);
    setMembers(1);
  }, [values.roomCategory]);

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

  const handleFormSubmit = (e) => {
    const payload = {
      userOrders: {
        hotelDetails,
      },
      customerDetails: {
        name: values.customerName,
        email: values.email,
        phone: values.phoneNumber,
        specialRequests: "",
      },
      bookingDetails: {
        guests: members,
        rooms: rooms,
        roomCategory: values.roomCategory,
        petType: petType,
        totalAmount: totalRoomPrice,
      },
    };
     localStorage.setItem("orderDetailStore", JSON.stringify(payload));
    router.push({
      pathname: '/orderYourWay/orderDetail',
      query: {
        productId: encodeURIComponent(productID),
        categorySlugs: encodeURIComponent(categorySlugs),
        selectedSubCategoriesSlugs: encodeURIComponent(selectedSubCategoriesSlugs),
      },
   });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "12px",
          padding: "10px",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          sx={{
            width: "100%",
            fontSize: { xs: "16px", sm: "20px", md: "24px" },
            color: "black",
          }}
        >
          Book Cruise
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Container>
          <div className="box-booking-container">
            {/* Room Type */}
            <div className="form_group_booking col-lg-12 col-sm-12 mt-20">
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
                    "&.Mui-focused fieldset": { borderColor: "#00C29B" },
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
                      return <em>Room Type</em>;
                    }
                    return selected;
                  }}
                >
                  <MenuItem value="" disabled>
                    <em>Room Type</em>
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
                        <Typography
                          sx={{
                            color: room.isAvailable ? "#00C29B" : "red",
                            fontSize: "0.9rem",
                          }}
                        >
                          {room.isAvailable ? "Available" : "Not Available"} -{" "}
                          {room.roomQuantity}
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

            {/* Pet Type */}
            <div className="form_group_booking col-lg-12 col-sm-12 mt-20">
              <label className="labelfontcruise">Pet Type</label>
              <FormControl fullWidth>
                <Select
                  id="petType"
                  name="petType"
                  value={petType}
                  onChange={(e) => setPetType(e.target.value)}
                  input={
                    <OutlinedInput
                      sx={{
                        borderRadius: "10px",
                        height: "50px",
                        "& fieldset": { borderColor: "#00C29B" },
                      }}
                    />
                  }
                  displayEmpty
                  renderValue={(selected) => {
                    if (!selected) {
                      return <em>Pets</em>;
                    }
                    return selected;
                  }}
                >
                  <MenuItem value="" disabled>
                    <em>Pets</em>
                  </MenuItem>
                  {hotelDetails?.data?.pet_type?.map((pet, index) => (
                    <MenuItem
                      key={`${pet.pet_name}-${index}`}
                      value={pet.pet_name}
                    >
                      {pet.pet_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>

            {/* Select Rooms */}
            <Box sx={rowStyle}>
              <Box>
                <Typography sx={{ fontWeight: 500 }}>Select rooms</Typography>
                {values.roomCategory && (
                  <Typography sx={{ fontSize: "0.9rem", color: "#00C29B" }}>
                    Total Price: ₹{totalRoomPrice} | Max Rooms: {roomQuantity}
                  </Typography>
                )}
              </Box>
              <Box display="flex" alignItems="center" gap={2}>
                <IconButton
                  onClick={() => setRooms(Math.max(0, rooms - 1))}
                  disabled={rooms <= 0}
                >
                  <RemoveIcon sx={iconStyle} />
                </IconButton>
                <Typography>{rooms}</Typography>
                <IconButton
                  onClick={() => setRooms(Math.min(roomQuantity, rooms + 1))}
                  disabled={rooms >= roomQuantity || !values.roomCategory}
                >
                  <AddIcon sx={iconStyle} />
                </IconButton>
              </Box>
            </Box>
            {values.roomCategory && rooms > roomQuantity && (
              <FormHelperText error>
                Cannot select more than {roomQuantity} rooms
              </FormHelperText>
            )}

            {/* Select Members */}
            <Box sx={rowStyle}>
              <Box>
                <Typography sx={{ fontWeight: 500 }}>Select members</Typography>
                {values.roomCategory && (
                  <Typography sx={{ fontSize: "0.9rem", color: "#00C29B" }}>
                    Max Members: {totalMembers}
                  </Typography>
                )}
              </Box>
              <Box display="flex" alignItems="center" gap={2}>
                <IconButton
                  onClick={() => setMembers(Math.max(0, members - 1))}
                  disabled={members <= 0}
                >
                  <RemoveIcon sx={iconStyle} />
                </IconButton>
                <Typography>{members}</Typography>
                <IconButton
                  onClick={() => setMembers(Math.min(totalMembers, members + 1))}
                  disabled={members >= totalMembers || !values.roomCategory}
                >
                  <AddIcon sx={iconStyle} />
                </IconButton>
              </Box>
            </Box>
            {values.roomCategory && members > totalMembers && (
              <FormHelperText error>
                Cannot select more than {totalMembers} members
              </FormHelperText>
            )}

            {/* Customer Name */}
            <div className="form_group_booking col-lg-12 col-sm-12 mt-20">
              <label htmlFor="customerName" className="labelfontcruise">
                Customer Name
              </label>
              <TextField
                id="customerName"
                name="customerName"
                fullWidth
                placeholder="Enter your name"
                value={values.customerName || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.customerName && Boolean(errors.customerName)}
                helperText={touched.customerName && errors.customerName}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    height: "50px",
                    "& fieldset": { borderColor: "#00C29B" },
                    "&:hover fieldset": { borderColor: "#00C29B" },
                    "&.Mui-focused fieldset": { borderColor: "#00C29B" },
                  },
                }}
              />
            </div>

            {/* Phone Number */}
            <div className="form_group_booking col-lg-12 col-sm-12 mt-20">
              <label htmlFor="phoneNumber" className="labelfontcruise">
                Phone Number
              </label>
              <TextField
                id="phoneNumber"
                name="phoneNumber"
                fullWidth
                placeholder="Enter your phone number"
                value={values.phoneNumber || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.phoneNumber && Boolean(errors.phoneNumber)}
                helperText={touched.phoneNumber && errors.phoneNumber}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    height: "50px",
                    "& fieldset": { borderColor: "#00C29B" },
                    "&:hover fieldset": { borderColor: "#00C29B" },
                    "&.Mui-focused fieldset": { borderColor: "#00C29B" },
                  },
                }}
              />
            </div>

            {/* Email */}
            <div className="form_group_booking col-lg-12 col-sm-12 mt-20">
              <label htmlFor="email" className="labelfontcruise">
                Email
              </label>
              <TextField
                id="email"
                name="email"
                fullWidth
                placeholder="Enter your email"
                value={values.email || ""}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    height: "50px",
                    "& fieldset": { borderColor: "#00C29B" },
                    "&:hover fieldset": { borderColor: "#00C29B" },
                    "&.Mui-focused fieldset": { borderColor: "#00C29B" },
                  },
                }}
              />
            </div>
          </div>
        </Container>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            borderColor: "red",
            color: "red",
            "&:hover": {
              borderColor: "darkred",
              color: "darkred",
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleFormSubmit}
          variant="contained"
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            backgroundColor: "#00C29B",
            "&:hover": {
              backgroundColor: "#3a8e6a",
            },
          }}
        >
          Book Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CruiseBookDialog;
