import { useEffect, useState } from "react";
import { useFormik } from "formik";
import {
  Box,
  Button,
  Radio,
  Typography,
  IconButton,
  Grid,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,

} from "@mui/material";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import CircularProgress from "@mui/material/CircularProgress";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDeliveryAddress,
  postDeliveryAddress,
  deleteDeliveryAddressRequest,
  updateDeleveryAddress,
} from "@/store/deliveryAddress/action";
import PhoneInputWithFlag from "@/components/helper/PhoneInputWithFlag";
import { toast } from "react-toastify";
import { useRouter, useSearchParams } from "next/navigation";
import { addNote } from "@/store/promoCode/action";
import { House, Keyboard } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
const initialAddressState = {
  firstName: "",
  lastName: "",
  phone: "",
  houseNo: "",
  roadName: "",
  pincode: "",
  city: "",
  state: "",
  type: "Home",
  isDefault: true,
};

const addressTypes = [i18next.t("addDeliveryAddress.home"), i18next.t("addDeliveryAddress.work")];
const validationSchema = Yup.object().shape({
  firstName: Yup.string().required(i18next.t("addDeliveryAddress.firstNameRequired")),
  lastName: Yup.string().required(i18next.t("addDeliveryAddress.lastNameRequired")),
  phone: Yup.string().required(i18next.t("addDeliveryAddress.phoneNumberRequired")),
  houseNo: Yup.string().required(i18next.t("addDeliveryAddress.houseNoRequired")),
  roadName: Yup.string().required(i18next.t("addDeliveryAddress.roadNameRequired")),
  // pincode: Yup.string().required('Pincode is required'),
  pincode: Yup.string()
    .required(i18next.t("addDeliveryAddress.pincodeRequired"))
    .matches(/^\d{6}$/, i18next.t("addDeliveryAddress.pincodeExact")),
  city: Yup.string().required(i18next.t("addDeliveryAddress.cityRequired")),
  state: Yup.string().required(i18next.t("addDeliveryAddress.stateRequired")),
});

const DeliveryAddress = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const dispatch = useDispatch();
  const router = useRouter();
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const { deliveryAddress, loading } = useSelector(
    (state) => state.deliveryAddress
  );
  const searchparam = useSearchParams();
  const companyID = searchparam.get("companyId");
  const categoryID = searchparam.get("categoryId");
  const orderNumber = searchparam.get("orderType");
  const [location, setLocation] = useState({ lat: null, lon: null });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (err) => {
        setError(`Error: ${err.message}`);
      }
    );
  }, []);

  useEffect(() => {
    if (deliveryAddress?.data?.length > 0 && !selectedAddressId) {
      const defaultAddress = deliveryAddress.data.find(
        (addr) => addr.isDefault
      );
      setSelectedAddressId(
        defaultAddress ? defaultAddress.id : deliveryAddress.data[0].id
      );
    }
  }, [deliveryAddress]);

  useEffect(() => {
    dispatch(fetchDeliveryAddress());
  }, [dispatch]);

  const formik = useFormik({
    initialValues: initialAddressState,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const payload = {
        first_name: values.firstName,
        last_name: values.lastName,
        phone_number: values.phone,
        house_building: values.houseNo,
        road_area_colony: values.roadName,
        pincode: values.pincode,
        city: values.city,
        state: values.state,
        address_type: values.type,
        phone_code: "+91",
        lat: location.lat,
        lang: location.lon,
      };

      if (isEditing && currentId) {
        // Update existing address
        dispatch(
          updateDeleveryAddress(currentId, payload, (response, error) => {
            console.log("response update api frontend", response);
            if (response?.statusCode === 200) {
              toast.success(response?.message);

              setOpen(false);
              formik.resetForm();
              setIsEditing(false);
              setCurrentId(null);
            } else {
              toast.error("Failed to update address.");
            }
          })
        );
      } else {
        // Create new address
        dispatch(postDeliveryAddress(payload));
        setOpen(false);
        formik.resetForm();
      }
      dispatch(fetchDeliveryAddress());
    },
  });

  const handleRadioChange = (addressId) => {
    setSelectedAddressId(addressId);
  };

  const handleAddClick = () => {
    formik.resetForm();
    setIsEditing(false);
    setOpen(true);
  };
  // const handleSubmit = (values) => {
  //   payload:values;
  //   dispatch(postDeliveryAddress());
  // };

  const handleEditClick = (address) => {
    formik.setValues({
      firstName: address.first_name,
      lastName: address.last_name,
      phone: address.phone_code
        ? `${address.phone_code}${address.phone_number}`
        : address.phone_number,
      countryCode: address.phone_code
        ? address.phone_code.replace("+", "").toLowerCase()
        : "fr",
      houseNo: address.house_building,
      roadName: address.road_area_colony,
      pincode: address.pincode,
      city: address.city,
      state: address.state,
      type: address.address_type,
      isDefault: address.id === selectedAddressId,
    });
    setCurrentId(address.id);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDeleteAddress = (id) => {
    dispatch(
      deleteDeliveryAddressRequest(id, (response, error) => {
        console.log("response delete api", response);
        if (response?.statusCode === 200) {
          toast.success(response?.message);
          dispatch(fetchDeliveryAddress());
        }
      })
    );
  };

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  const handleCartOrder = () => {
    if (!selectedAddressId) {
      toast.error("Please select an address");
      return;
    }
    const selectedAddress = deliveryAddress.data.find(
      (addr) => addr.id === selectedAddressId
    );
    if (!selectedAddress) {
      toast.error("Selected address not found");
      return;
    }
    const payload = {
      address_id: selectedAddress.id,
      company_id: companyID,
      order_type_key: orderNumber,
    };
    console.log("Selected address payload:", payload);
    try {
      dispatch(
        addNote(payload, (response, error) => {
          if (response.status === true && response.statusCode === 200) {
            toast.success(response.message);
            router.push(
              `/orderYourWay/orderDetail?companyId=${encodeURIComponent(
                companyID
              )}&categoryId=${encodeURIComponent(categoryID)}`
            );
          } else {
            toast.error(response?.message || "Failed to add note");
          }
        })
      );
    } catch (error) {
      toast.error("An error occurred while adding note");
    }

    // if (selectedAddress) {
    //   router.push(`/orderYourWay/orderDetail?address_id=${encodeURIComponent(payload)}`);
    // }
    // else {
    //   console.error("Unknown order type:", cartOrderType);
    // }
  };

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const renderAddressCard = (address) => (
    console.log("dddddddddddddddd", address),

    <Grid item xs={12} sm={6} md={4} key={address.id}>
      <Box
        sx={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          p: "8px 12px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          minHeight: "112px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-start", width: "100%" }}>
          <Radio
            checked={address.id === selectedAddressId}
            onChange={() => handleRadioChange(address.id)}
            sx={{
              color: "#00c29b",
              "&.Mui-checked": { color: "#00c29b" },
              mt: "2px",
            }}
          />
          <Box sx={{ ml: 1, }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, }}>
              {address.address_type_icon?.toLowerCase() === "home" ? (
                <House style={{ width: 18, height: 18, marginRight: "5px" }} />
              ) : (
                <Keyboard style={{ width: 18, height: 18 }} />
              )}
              {capitalizeFirstLetter(address.address_type)}
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ lineHeight: 1.4 }}
            >
              {`${address.house_building} ${address.road_area_colony}`}
              <br />
              {`${address.pincode}, ${address.city},${address.state}`}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "row", ml: 1 }}>
          <IconButton
            size="small"
            onClick={() => handleEditClick(address)}
            sx={{ p: 0.5 }}
          >
            <EditIcon fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            onClick={() => handleDeleteAddress(address.id)}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Grid>
  );

  return (
    <div style={{ display: "flex" }}>
      <HeaderUser />
      <SidebarUser />
      <Container fluid className="container-main">
        <Typography variant="h6" component="h6" sx={{ fontWeight: "bold", textAlign: "center", marginBottom: { xs: "5px", sm: "20px" }, paddingTop: "10px" }}>
          {t("addDeliveryAddress.deliveryAddress")}
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: { xs: "center", sm: "end" },
            alignItems: "center",
            mb: 1,
          }}
        >
          {/* <Typography variant="h7" component="h7" sx={{ fontSize: "16px" }}>
            Select delivery address
          </Typography> */}
          <Button
            onClick={handleAddClick}
            startIcon={
              <AddIcon sx={{ color: "#00C29B", fontSize: 20, mr: "4px" }} />
            }
            sx={{
              color: "#00C29B",
              bgcolor: "white",
              border: "1px solid #ccc",
              pr: "20px",
              textTransform: "none"
            }}
          >
            {t("addDeliveryAddress.title")}
          </Button>
        </Box>
        <>
          {loading ? (
            <div className="text-center">
              <CircularProgress size={50} sx={{ color: "#00C29B" }} />
            </div>
          ) : (
            <>
              <Typography variant="h7" component="h7" sx={{ fontSize: "16px", marginBottom: "" }}>
                {t("addDeliveryAddress.selectDeliveryAddress")}
              </Typography>
              <Grid container spacing={1} sx={{ marginTop: "0px" }}>
                {deliveryAddress?.data.map(renderAddressCard)}
              </Grid>
              {orderNumber ? (
                <div
                  className=""
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "50px",
                    marginBottom: "20px",
                  }}
                >
                  <Button
                    variant="contained"
                    className="place-order-btn"
                    sx={{
                      color: "black",
                      background: "#00C29B",
                      boxShadow: "none",
                      width: "100%",
                      maxWidth: 250,
                      height: 40,
                      color: "white",
                      textTransform: "none",
                      borderRadius: "10px",
                      fontSize: "16px"
                    }}
                    onClick={() => handleCartOrder()}
                  >
                    {t("buttons.continue")}
                  </Button>
                </div>
              ) : (
                ""
              )}

              <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>
                  <Typography variant="h6">
                    {isEditing ? t("addDeliveryAddress.edit") : t("addDeliveryAddress.add")} {t("addDeliveryAddress.deliveryAddress")}
                  </Typography>
                  <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{
                      position: "absolute",
                      right: 8,
                      top: 8,
                      color: (theme) => theme.palette.grey[500],
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                  <Box
                    component="form"
                    onSubmit={formik.handleSubmit}
                    sx={{ mt: 1 }}
                  >
                    <Box display="flex" alignItems="center ">
                      <MyLocationIcon sx={{ color: "#00C29B" }} />
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        sx={{ ml: 1 }}
                      >
                        {t("addDeliveryAddress.useCurrentLocation")}
                      </Typography>
                    </Box>

                    <Typography variant="subtitle2" sx={{ mb: 3, mt: 2 }}>
                      {isEditing ? t("addDeliveryAddress.edit") : t("addDeliveryAddress.add")} {t("addDeliveryAddress.deliveryAddress")}
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {t("addDeliveryAddress.firstName")}
                      </Typography>
                      <TextField
                        fullWidth
                        name="firstName"
                        placeholder={t("addDeliveryAddress.enterFirstName")}
                        value={formik.values.firstName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.firstName &&
                          Boolean(formik.errors.firstName)
                        }
                        helperText={
                          formik.touched.firstName && formik.errors.firstName
                        }
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            height: "40px",
                            "& fieldset": {
                              borderColor: "grey.400",
                              borderRadius: "10px",
                            },
                            "&:hover fieldset, &.Mui-focused fieldset": {
                              borderColor: "grey.400",
                            },
                          },
                          "& .MuiOutlinedInput-input": { padding: "10px 14px" },
                        }}
                      />
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {t("addDeliveryAddress.lastName")}
                      </Typography>
                      <TextField
                        fullWidth
                        name="lastName"
                        placeholder={t("addDeliveryAddress.enterLastName")}
                        value={formik.values.lastName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.lastName &&
                          Boolean(formik.errors.lastName)
                        }
                        helperText={
                          formik.touched.lastName && formik.errors.lastName
                        }
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            height: "40px",
                            "& fieldset": {
                              borderColor: "grey.400",
                              borderRadius: "10px",
                            },
                            "&:hover fieldset, &.Mui-focused fieldset": {
                              borderColor: "grey.400",
                            },
                          },
                          "& .MuiOutlinedInput-input": { padding: "10px 14px" },
                        }}
                      />
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {t("addDeliveryAddress.phoneNumber")}
                      </Typography>
                      <PhoneInputWithFlag
                        values={formik.values}
                        handleChange={(field, value) =>
                          formik.setFieldValue(field, value)
                        }
                        touched={formik.touched}
                        errors={formik.errors}
                        setFieldValue={formik.setFieldValue}
                        setFieldTouched={formik.setFieldTouched}
                        sx={{
                          inputStyle: {
                            width: "100%",
                            borderRadius: "10px",
                            border:
                              formik.touched.phone && formik.errors.phone
                                ? "1px solid #d32f2f"
                                : "0.89px solid #00C29B",
                          },
                          buttonStyle: {
                            backgroundColor: "#fff",
                            borderRight: "1px solid #0000008A",
                          },
                          height: "40px"
                        }}
                      />
                      {/* <TextField
                  fullWidth
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.phone && Boolean(formik.errors.phone)}
                  helperText={formik.touched.phone && formik.errors.phone}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: '40px',
                      '& fieldset': { borderColor: 'grey.400', borderRadius: '10px' },
                      '&:hover fieldset, &.Mui-focused fieldset': { borderColor: 'grey.400' },
                    },
                    '& .MuiOutlinedInput-input': { padding: '10px 14px' },
                  }}
                /> */}
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {t("addDeliveryAddress.houseNo")}
                      </Typography>
                      <TextField
                        fullWidth
                        name="houseNo"
                        placeholder={t("addDeliveryAddress.enterHouseNo")}
                        value={formik.values.houseNo}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.houseNo &&
                          Boolean(formik.errors.houseNo)
                        }
                        helperText={
                          formik.touched.houseNo && formik.errors.houseNo
                        }
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            height: "40px",
                            "& fieldset": {
                              borderColor: "grey.400",
                              borderRadius: "10px",
                            },
                            "&:hover fieldset, &.Mui-focused fieldset": {
                              borderColor: "grey.400",
                            },
                          },
                          "& .MuiOutlinedInput-input": { padding: "10px 14px" },
                        }}
                      />
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {t("addDeliveryAddress.roadName")}
                      </Typography>
                      <TextField
                        fullWidth
                        name="roadName"
                        placeholder={t("addDeliveryAddress.enterRoadName")}
                        value={formik.values.roadName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.roadName &&
                          Boolean(formik.errors.roadName)
                        }
                        helperText={
                          formik.touched.roadName && formik.errors.roadName
                        }
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            height: "40px",
                            "& fieldset": {
                              borderColor: "grey.400",
                              borderRadius: "10px",
                            },
                            "&:hover fieldset, &.Mui-focused fieldset": {
                              borderColor: "grey.400",
                            },
                          },
                          "& .MuiOutlinedInput-input": { padding: "10px 14px" },
                        }}
                      />
                    </Box>

                    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          {t("addDeliveryAddress.pincode")}
                        </Typography>
                        <TextField
                          fullWidth
                          name="pincode"
                          placeholder={t("addDeliveryAddress.pincode")}
                          value={formik.values.pincode}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.pincode &&
                            Boolean(formik.errors.pincode)
                          }
                          helperText={
                            formik.touched.pincode && formik.errors.pincode
                          }
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              height: "40px",
                              "& fieldset": {
                                borderColor: "grey.400",
                                borderRadius: "10px",
                              },
                              "&:hover fieldset, &.Mui-focused fieldset": {
                                borderColor: "grey.400",
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              padding: "10px 14px",
                            },
                          }}
                        />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          {t("addDeliveryAddress.city")}
                        </Typography>
                        <TextField
                          fullWidth
                          name="city"
                          placeholder={t("addDeliveryAddress.city")}
                          value={formik.values.city}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.city && Boolean(formik.errors.city)
                          }
                          helperText={formik.touched.city && formik.errors.city}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              height: "40px",
                              "& fieldset": {
                                borderColor: "grey.400",
                                borderRadius: "10px",
                              },
                              "&:hover fieldset, &.Mui-focused fieldset": {
                                borderColor: "grey.400",
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              padding: "10px 14px",
                            },
                          }}
                        />
                      </Box>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {t("addDeliveryAddress.state")}
                      </Typography>
                      <TextField
                        fullWidth
                        name="state"
                        placeholder={t("addDeliveryAddress.enterState")}
                        value={formik.values.state}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.state && Boolean(formik.errors.state)
                        }
                        helperText={formik.touched.state && formik.errors.state}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            height: "40px",
                            "& fieldset": {
                              borderColor: "grey.400",
                              borderRadius: "10px",
                            },
                            "&:hover fieldset, &.Mui-focused fieldset": {
                              borderColor: "grey.400",
                            },
                          },
                          "& .MuiOutlinedInput-input": { padding: "10px 14px" },
                        }}
                      />
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {t("addDeliveryAddress.typeOfAddress")}
                      </Typography>
                      {/* {console.log("addressTypes", addressTypes)}
                        {console.log("formik.values.type", formik.values.type)} */}
                      <Box sx={{ display: "flex", gap: 2 }}>
                        {addressTypes.map((type) => (
                          <Button
                            key={type}
                            // value={formik.values.type}
                            variant={
                              formik.values.type === type
                                ? "contained"
                                : "outlined"
                            }
                            onClick={() => formik.setFieldValue("type", type)}
                            sx={{
                              backgroundColor:
                                formik.values.type === type ? "#00c29b" : "",
                              color:
                                formik.values.type === type ? "white" : "black",
                              borderColor: "grey.400",
                              borderRadius: "10px",
                              "&:hover": {
                                borderColor: "grey.400",
                                backgroundColor:
                                  formik.values.type === type
                                    ? "#00c29b"
                                    : "white",
                              },
                              textTransform: "none",
                              width: "100px",
                              gap: "5px"
                            }}
                          >
                            {type.toLowerCase() === "home" ? <House style={{ width: "24px", height: "24px" }} /> : <Keyboard style={{ width: "20px", height: "20px" }} />}
                            {type}
                          </Button>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </DialogContent>
                <DialogActions>
                  <Button sx={{
                    color: "white", bgcolor: "#BDBDBD",
                    borderRadius: "10px", textTransform: "none", width: "50%"
                  }} onClick={handleClose}>
                    {t("buttons.cancel")}
                  </Button>
                  <Button
                    onClick={formik.handleSubmit}
                    variant="contained"
                    sx={{
                      bgcolor: "#00c29b",
                      color: "white",
                      borderRadius: "10px", textTransform: "none", width: "50%"
                    }}
                  >
                    {isEditing ? t("storeAndMediaSection.form.update") : t("buttons.submit")}
                  </Button>
                </DialogActions>
              </Dialog>
            </>
          )}
        </>
      </Container>
    </div>
  );
};

export default DeliveryAddress;
