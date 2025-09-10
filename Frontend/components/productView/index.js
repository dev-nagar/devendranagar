import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetcheHotelData, fetchAestheticsData, fetchRelaxationData, fetchArtCultureData, fetchMusicData, fetchAmusementData, fetchSportsData } from "@/store/hotelDetails/action";
import {
  Box,
  Typography,
  Button,
  Container,
  Stack,
  Grid,
  Fade,
  useTheme,
  useMediaQuery,
  TextField,
  CircularProgress,
} from "@mui/material";
import {
  LocationOn,
  CalendarMonth,
  AccessTime,
  Check,
} from "@mui/icons-material";
import Image from "next/image";
import BookingForm, { cruiseValidationSchema } from "@/pages/cruiseBookingForm";
// import { useFormik } from "formik";
import { Formik } from "formik";
import * as Yup from "yup";

const ProductViewPage = () => {
  const searchParams = useSearchParams();
  const productID = searchParams.get("productId");
  const dispatch = useDispatch();
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const categorySlugs = searchParams.get("Categoryslug");
  const selectedSubCategoriesSlugs = searchParams.get("subCategoryslug");
  const { hotelDetails } = useSelector((state) => state.hotelDetails);
  const [shouldFetchData, setShouldFetchData] = useState(false);

  // Define which sections to hide based on categorySlugs
  const hideSections = ["aesthetics", "relaxation", "art_and_culture", "music"].includes(categorySlugs);
  // Define which categories hide the Date & Time section
  const hideDateTime = ["aesthetics", "relaxation", "art_and_culture"].includes(categorySlugs);

  useEffect(() => {
    setShouldFetchData(true);
  }, [productID, categorySlugs]);


  useEffect(() => {
    if (shouldFetchData) {
      if (!productID) {
        console.log("No product ID provided, skipping data fetch.");
      } else if (categorySlugs === "aesthetics") {
        dispatch(fetchAestheticsData(productID));
      } else if (categorySlugs === "relaxation") {
        dispatch(fetchRelaxationData(productID));
      } else if (categorySlugs === "art_and_culture") {
        dispatch(fetchArtCultureData(productID));
      } else if (categorySlugs === "music") {
        dispatch(fetchMusicData(productID));
      } else if (categorySlugs === "experiences" && selectedSubCategoriesSlugs === "amusement_parks") {
        dispatch(fetchAmusementData(productID));
      } else if (categorySlugs === "experiences" && selectedSubCategoriesSlugs === "sport") {
        dispatch(fetchSportsData(productID));
      }
      else {
        dispatch(fetcheHotelData(productID));
      }
    }
  }, [shouldFetchData, dispatch, productID, categorySlugs]);

  if (!hotelDetails?.data) {
    return <CircularProgress size={24} sx={{ color: "#fff" }} />;
  }

  const cruise = hotelDetails.data;
  const pageTitle = categorySlugs === "aesthetics" ? "Aesthetics" :
    categorySlugs === "relaxation" ? "Relaxation" :
      categorySlugs === "art_and_culture" ? "Art & Culture" :
        categorySlugs === "music" ? "Music" : "Cruise";

  const handleBooking = () => {
    if (categorySlugs === "aesthetics" || categorySlugs === "relaxation" || categorySlugs === "art_and_culture") {
      router.push(`/aestheticsBookingForm?productId=${encodeURIComponent(productID)}&Categoryslug=${encodeURIComponent(categorySlugs)}&subCategoryslug=${encodeURIComponent(selectedSubCategoriesSlugs)}`);
    } else if (categorySlugs === "music") {
      router.push(`/musicTicket?productId=${encodeURIComponent(productID)}&Categoryslug=${encodeURIComponent(categorySlugs)}&subCategoryslug=${encodeURIComponent(selectedSubCategoriesSlugs)}`);
    }
    else {
      router.push(`/cruiseBookingForm?productId=${encodeURIComponent(productID)}&Categoryslug=${encodeURIComponent(categorySlugs)}&subCategoryslug=${encodeURIComponent(selectedSubCategoriesSlugs)}`);
    }
  }

  const handleNext = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === cruise.gallery_images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? cruise.gallery_images.length - 1 : prevIndex - 1
    );
  };


  // const formik = useFormik({
  //   initialValues: {
  //     bookingDate: "",
  //     bookingTime: "",
  //     numberOfGuests: 1,
  //     specialRequests: "",
  //     customerName: "",
  //     contactNo: "",
  //     email: "",
  //   },
  //   // validationSchema: Yup.object({
  //   //   bookingDate: Yup.date()
  //   //     .required("Booking date is required")
  //   //     .min(new Date(), "Date cannot be in the past"),
  //   //   bookingTime: Yup.string()
  //   //     .required("Booking time is required"),
  //   //   numberOfGuests: Yup.number()
  //   //     .required("Number of guests is required")
  //   //     .min(1, "Must be at least 1 guest")
  //   //     .max(20, "Maximum 20 guests allowed"),
  //   //   customerName: Yup.string()
  //   //     .required("Customer name is required")
  //   //     .max(50, "Must be 50 characters or less"),
  //   //   contactNo: Yup.string()
  //   //     .matches(/^[0-9]+$/, "Only numbers are allowed")
  //   //     .min(10, "Must be at least 10 digits")
  //   //     .max(15, "Must be 15 digits or less")
  //   //     .required("Contact number is required"),
  //   //   email: Yup.string()
  //   //     .email("Invalid email address")
  //   //     .required("Email is required"),
  //   // }),
  //   onSubmit: (values) => {
  //     console.log("Form submitted:", values);

  //     const payload = {
  //       productDetails: {
  //         id: productID,
  //         name: cruise.product_name,
  //         category: categorySlugs,
  //         subCategory: selectedSubCategoriesSlugs,
  //         price: cruise.price, // assuming cruise has a price field
  //         date: values.bookingDate,
  //         time: values.bookingTime,
  //         duration: cruise.duration,
  //         location: {
  //           start: cruise?.start_address?.address1,
  //           end: cruise?.end_address?.address1
  //         }
  //       },
  //       customerDetails: {
  //         name: values.customerName,
  //         email: values.email,
  //         phone: values.contactNo,
  //         specialRequests: values.specialRequests
  //       },
  //       bookingDetails: {
  //         guests: values.numberOfGuests,
  //         totalAmount: values.numberOfGuests * (cruise.price || 0) // calculate total
  //       }
  //     };
  //     router.push({
  //       pathname: '/orderYourWay/orderDetail',
  //       query: {
  //         productId: encodeURIComponent(productID),
  //         Categoryslug: encodeURIComponent(categorySlugs),
  //         subCategoryslug: encodeURIComponent(selectedSubCategoriesSlugs)
  //       },
  //     }, {
  //       state: payload // pass the payload as state
  //     });
  //   },
  // });
  const bookingValidationSchema = Yup.object().shape({
    customerName: Yup.string()
      .required("Customer name is required")
      .min(2, "Must be at least 2 characters")
      .max(50, "Must be at most 50 characters"),
    contactNo: Yup.string()
      .required("Contact number is required")
      .matches(/^[0-9]{10}$/, "Must be a valid 10-digit number"),
    email: Yup.string()
      .required("Email is required")
      .email("Invalid email address"),
    // roomCategory: Yup.string().required("Room category is required"),
    // checkIn: Yup.date().required("Check-in date is required"),
    // checkOut: Yup.date()
    //   .required("Check-out date is required")
    //   .min(Yup.ref('checkIn'), "Check-out must be after check-in"),
    // rooms: Yup.number()
    //   .required("Number of rooms is required")
    //   .min(0, "Cannot be negative")
    //   .integer("Must be a whole number"),
    // members: Yup.number()
    //   .required("Number of members is required")
    //   .min(1, "At least 1 member required")
    //   .integer("Must be a whole number"),
    // petType: Yup.string().required("Pet type is required"),
  });

   const getValidationSchema = (categorySlugs,selectedSubCategoriesSlugs) => {
      if (selectedSubCategoriesSlugs === "hotels") {
        return cruiseValidationSchema;
      }
  }
  // const handleSubmit = (values) => {
  //   const payload = {
  //     productDetails: {
  //       id: productID,
  //       name: cruise.product_name,
  //       category: categorySlugs,
  //       subCategory: selectedSubCategoriesSlugs,
  //       price: cruise.price,
  //       date: values.bookingDate,
  //       time: values.bookingTime,
  //       duration: cruise.duration,
  //       location: {
  //         start: cruise?.start_address?.address1,
  //         end: cruise?.end_address?.address1
  //       }
  //     },
  //     customerDetails: {
  //       name: values.customerName,
  //       email: values.email,
  //       phone: values.contactNo,
  //       specialRequests: values.specialRequests
  //     },
  //   };
  //   localStorage.setItem("orderData", JSON.stringify(payload));
  //   router.push({
  //     pathname: '/orderYourWay/orderDetail',
  //     query: {
  //       productId: encodeURIComponent(productID),
  //       Categoryslug: encodeURIComponent(categorySlugs),
  //       subCategoryslug: encodeURIComponent(selectedSubCategoriesSlugs),
  //     },
  //   });
  // }
  const handleSubmit = (values) => {
    const payload = {
      userOrders: {
        hotelDetails
        // id: productID,
        // name: cruise.product_name,
        // category: categorySlugs,
        // subCategory: selectedSubCategoriesSlugs,
        // price: cruise.price,
        // date: values.bookingDate,
        // time: values.bookingTime,
        // duration: cruise.duration,
        // location: {
        //   start: cruise?.start_address?.address1,
        //   end: cruise?.end_address?.address1
        // }
      },
      customerDetails: {
        name: values.customerName,
        email: values.email,
        phone: values.contactNo,
        specialRequests: values.specialRequests
      },
      bookingDetails: {
        guests: values.numberOfGuests,
        totalAmount: values.numberOfGuests * (cruise.price || 0)
      }
    };
    // const orderId = `TEMP-${Math.floor(Math.random() * 10000)}`;
    localStorage.setItem("orderId", JSON.stringify(payload));
    router.push({
      pathname: '/orderYourWay/orderDetail',
      query: {
        productId: encodeURIComponent(productID),
        Categoryslug: encodeURIComponent(categorySlugs),
        subCategoryslug: encodeURIComponent(selectedSubCategoriesSlugs),
        // orderId: orderId
      }
    });
  }

  return (
    <>
      <Box sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 3,
        maxWidth: "100%",
        mx: "auto",
        px: 2,
      }}>
        <Box sx={{
          flex: 1,
          minWidth: 0,
        }}>
          <Typography variant="h2" sx={{ fontSize: "1.5rem", fontWeight: "bold", mb: 2, textAlign: "center" }}>
            {pageTitle}
          </Typography>
          <Typography variant="h3" sx={{ fontSize: "1.4rem", fontWeight: "bold", mb: 2, textAlign: "center" }}>
            {cruise.product_name}
          </Typography>
          <Container maxWidth="md" sx={{ py: 2, width: "100%", marginLeft: 0, justifyContent: "flex-start", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            {cruise.gallery_images?.length > 0 && (
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: "393px",
                  overflow: "hidden",
                  borderRadius: 3,
                }}
              >
                <Button
                  onClick={handlePrev}
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: -1,
                    zIndex: 999,
                    minWidth: 0,
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(255,255,255,0.7)",
                    boxShadow: 2,
                    "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                    border: "2px solid #eee",
                  }}
                >
                  <svg width="24" height="24" fill="none"><path d="M15 18l-6-6 6-6" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Button>
                <Button
                  onClick={handleNext}
                  sx={{
                    position: "absolute",
                    top: "50%",
                    right: -1,
                    zIndex: 2,
                    minWidth: 0,
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(255,255,255,0.7)",
                    boxShadow: 2,
                    "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                    border: "2px solid #eee",
                  }}
                >
                  <svg width="24" height="24" fill="none"><path d="M9 6l6 6-6 6" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Button>
                {cruise.gallery_images.map((img, i) => (
                  <Fade key={i} in={i === currentImageIndex} timeout={500}>
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                      }}
                    >
                      <Image
                        src={img}
                        alt={cruise.product_name || "/assets/Images/dummy-image.png"}
                        layout="fill"
                        objectFit="cover"
                        style={{ borderRadius: "20px" }}
                      />
                    </Box>
                  </Fade>
                ))}
              </Box>
            )}
            <Box p={3} bgcolor="white" borderRadius={2}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                {cruise.product_name}
              </Typography>
              {!hideDateTime && (
                <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                  <CalendarMonth fontSize="small" />
                  <Typography fontSize={16}>
                    {cruise.availabilityDate}
                  </Typography>
                  <Typography fontSize={16} fontWeight={500}> | </Typography>
                  <AccessTime fontSize="small" />
                  <Typography fontSize={16}>
                    {cruise.availabilityTime}
                  </Typography>
                </Stack>
              )}
              <Stack direction="row" spacing={1} alignItems="center" style={{ marginBottom: '10px' }}>
                <Typography fontSize={16} fontWeight={500}>
                  {cruise?.start_address?.address1} - {cruise?.end_address?.address1}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocationOn fontSize="small" />
                <Typography fontSize={16} fontWeight={500}>
                  {cruise?.start_address?.state} - {cruise?.end_address?.state}
                </Typography>
                <Typography fontSize={16} fontWeight={500}>
                  |
                </Typography>
                <Typography fontSize={16} fontWeight={500} sx={{ color: "primary.main", cursor: "pointer" }}>
                  Show map
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                <AccessTime fontSize="small" />
                <Typography fontSize={16} fontWeight={500}>Duration</Typography>
                <Typography fontSize={16} fontWeight={500}> | </Typography>
                <Typography fontSize={16}>{cruise.duration}</Typography>
              </Stack>
              {!hideSections && (
                <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                  <CalendarMonth fontSize="small" />
                  <Typography fontSize={16}>
                    {cruise.availabilityDate} → {cruise.preparationDate}
                  </Typography>
                </Stack>
              )}
              {!hideSections && (
                <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                  <AccessTime fontSize="small" />
                  <Typography fontSize={16}>
                    {cruise.availabilityTime} – {cruise.preparationTime}
                  </Typography>
                </Stack>
              )}
              {!hideSections && <Typography mt={2}>{cruise.description}</Typography>}
              {!hideSections && (
                <Box mt={3}>
                  <Typography fontWeight={600} mb={1}>Most Popular Facilities</Typography>
                  <Grid container spacing={2}>
                    {cruise.facility?.map((facility, idx) => (
                      <Grid item xs={12} sm={6} key={facility.id}>
                        <Stack direction="row" alignItems="center">
                          <Check fontSize="small" sx={{ color: "green" }} />
                          <Typography ml={1}>{facility.name}</Typography>
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
              <Box mt={3}>
                <Typography fontWeight={600} mb={1}>
                  About the {cruise.product_name}
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" alignItems="center">
                      <Typography ml={1}>{cruise.description}</Typography>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Container>
        </Box>
        <Box sx={{
          flex: 1,
          minWidth: 0,
          position: { md: "relative" },
          top: 16,
          alignSelf: "flex-start",
        }}>
          <Box>
            <Formik
              initialValues={{
                bookingDate: "",
                bookingTime: "",
                numberOfGuests: 1,
                specialRequests: "",
                customerName: "",
                contactNo: "",
                email: "",
              }}
              validationSchema={getValidationSchema(categorySlugs, selectedSubCategoriesSlugs)}
              onSubmit={handleSubmit}
            >
              {({
                values,
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue,
                errors,
                touched,
              }) => {
                return (
                  <form onSubmit={handleSubmit}>
                    <BookingForm
                      values={values}
                      handleChange={handleChange}
                      handleBlur={handleBlur}
                      // handleSubmit={handleSubmit}
                      setFieldValue={setFieldValue}
                      errors={errors}
                      touched={touched}
                    />
                    <Typography variant="h6" fontWeight={600} mt={3} mb={2} sx={{ textAlign: "center" }}>
                      Customer Details
                    </Typography>
                    <TextField
                      variant="outlined"
                      placeholder="Customer Name"
                      name="customerName"
                      fullWidth
                      margin="normal"
                      value={values.customerName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.customerName && Boolean(errors.customerName)}
                      helperText={touched.customerName && errors.customerName}
                      sx={{
                        "& .MuiFormHelperText-root": {
                          marginLeft: "0px",
                          marginRight: "0px",
                        },
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "10px",
                          "& fieldset": {
                            borderColor: "#00C29B",
                          },
                          "&:hover fieldset": {
                            borderColor: "#00C29B",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#00C29B",
                          },
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      id="contactNo"
                      name="contactNo"
                      placeholder="Contact Number"
                      variant="outlined"
                      value={values.contactNo}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.contactNo && Boolean(errors.contactNo)}
                      helperText={touched.contactNo && errors.contactNo}
                      sx={{
                        "& .MuiFormHelperText-root": {
                          marginLeft: "0px",
                          marginRight: "0px",
                        },
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "10px",
                          "& fieldset": {
                            borderColor: "#00C29B",
                          },
                          "&:hover fieldset": {
                            borderColor: "#00C29B",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#00C29B",
                          },
                        },
                      }}
                    />
                    <TextField
                      placeholder="Email"
                      variant="outlined"
                      name="email"
                      type="email"
                      fullWidth
                      margin="normal"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.email && Boolean(errors.email)}
                      helperText={touched.email && errors.email}
                      sx={{
                        "& .MuiFormHelperText-root": {
                          marginLeft: "0px",
                          marginRight: "0px",
                        },
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "10px",
                          "& fieldset": {
                            borderColor: "#00C29B",
                          },
                          "&:hover fieldset": {
                            borderColor: "#00C29B",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#00C29B",
                          },
                        },
                      }}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        mt: 3,
                        bgcolor: "#00C29B",
                        "&:hover": { bgcolor: "#3a8f6a" },
                        py: 1.5,
                        fontSize: "1rem",
                        textTransform: "none"
                      }}
                    >
                      Confirm Booking
                    </Button>
                  </form>
                );
              }}
            </Formik>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default ProductViewPage;