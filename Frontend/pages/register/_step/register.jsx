import React, { useRef, useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage, useFormikContext } from "formik";
import * as Yup from "yup";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { checkUsernameRequest } from "@/store/auth/userName/action";
import { Check } from "@mui/icons-material";
import { Building, ChevronLeft } from "lucide-react";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";

import {
  Select,
  Checkbox,
  MenuItem,
  TextField,
  Button,
  IconButton,
  FormControl,
  FormHelperText,
  InputAdornment,
  FormControlLabel,
  Box,
  ListSubheader,
  CircularProgress,
} from "@mui/material";
import { FaUser } from "react-icons/fa";
import PhoneInputWithFlag from "@/components/helper/PhoneInputWithFlag";
import { useRouter } from "next/router";

const RegisterSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Lastname is required"),
  userName: Yup.string().required("Enter the username"),
  dob: Yup.date().required("Date of Birth is required"),
  gender: Yup.string().required("Gender is required"),
  term_condition: Yup.boolean()
    .oneOf([true], "You must accept the terms and conditions")
    .required("This field is required"),
  address4: Yup.string().required("Address is required"),
});

const dotStyle = {
  width: "12px",
  height: "12px",
  borderRadius: "50%",
  backgroundColor: "#00C29B",
  display: "inline-block",
};

const lineStyle = {
  flexGrow: 1,
  height: "3px",
  backgroundColor: "#00C29B",
};

const Register = ({
  onNext,
  onBack,
  step,
  onFormDataChange,
  data,
  onSubmit,
  onCountrySelect,
  isSubmitting,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, response, error } = useSelector((state) => {
    return state.userName;
  });
  const [loadings, setLoading] = useState(false);
  const [geoError, setGeoError] = useState("");
  const [countries, setCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [username, setUsername] = useState("");
  const [localError, setLocalError] = useState(null);
  const [localResponse, setLocalResponse] = useState(null);
  const [showManualFields, setShowManualFields] = useState(false);

  const handleSelect = async (value, formikHelpers) => {
    const { setFieldValue } = formikHelpers;
    setLoading(true);
    try {
      const results = await geocodeByAddress(value);
      const { lat, lng } = await getLatLng(results[0]);
      const addressComponents = results[0].address_components;

      const city =
        addressComponents.find((comp) => comp.types.includes("locality"))
          ?.long_name || "";
      const area =
        addressComponents.find((comp) => comp.types.includes("sublocality"))
          ?.long_name || "";
      const country =
        addressComponents.find((comp) => comp.types.includes("country"))
          ?.long_name || "";
      const postalCode =
        addressComponents.find((comp) => comp.types.includes("postal_code"))
          ?.long_name || "";

      // Update Formik fields
      setFieldValue("address4", value);
      setFieldValue("address2", area);
      setFieldValue("city", city);
      setFieldValue("postalCode", postalCode);
      setFieldValue("country", country);
      setFieldValue("lat", lat);
      setFieldValue("lang", lng);

      setGeoError("");
    } catch (error) {
      setGeoError("Could not fetch address details.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (values, { setSubmitting }) => {
    try {
      const formData = {
        ...values,
      };

      onFormDataChange(formData);

      onSubmit();
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get(
          "https://api.pealrstreet.com/api/v1/admin/country-list/"
        );

        if (Array.isArray(response.data)) {
          setCountries(response.data);
        } else if (response.data && Array.isArray(response.data.data)) {
          setCountries(response.data.data);
        } else {
        }
      } catch (error) {}
    };

    fetchCountries();
  }, []);

  const handleCountrySearch = (value) => {
    setSearchQuery(value);
  };
  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const handleUsernameChange = (username) => {
    setLocalResponse(null);
    setLocalError(null);
    const payload = {
      username: username,
    };
    setUsername(username);
    if (username) {
      dispatch(checkUsernameRequest(payload));
    }
  };
  useEffect(() => {
    if (error) {
      setLocalError(error);
    }
    if (response) {
      setLocalResponse(response);
    }
  }, [error, response]);

  const handleButtonClick = () => {
    router.push("/login");
  };
  const redirecrHomePage = () => {
    router.push("/reels");
  };

  return (
    <>
      <Layout>
        <PageHead headTitle={"Register"} />
        <div className="row">
          <section className="banner-register">
            <div className="mobile-hide-image">
              <div
                onClick={redirecrHomePage}
                className="marketplace-logo-signup"
              >
                <img
                  src="/assets/Images/market-place-logo-new.png"
                  alt="Logo"
                  width={200}
                />
              </div>
              <div className="bottom-left-image-signup">
                <img
                  src="images/Vector2.png"
                  alt="Vector2"
                  style={{ marginBottom: "-5px", maxWidth: "50%" }}
                />
              </div>
              <div className="top-right-image">
                <img
                  src="images/Vector2.png"
                  alt="Vector2"
                  style={{
                    maxWidth: "30%",
                    transform: "rotate(180deg)",
                  }}
                />
              </div>
            </div>

            <div className="col-lg-6 register-form-container">
              <Formik
                initialValues={{
                  firstName: data.firstName || "",
                  lastName: data.lastName || "",
                  phone: data.phone || "",
                  userName: "",
                  address1: data.address1 || "",
                  address2: data.address2 || "",
                  address4: data.address4 || "",
                  city: data.city || "",
                  postalCode: data.postalCode || "",
                  gender: data.gender || "",
                  dob: data.dob || "",
                  country: data.country || "",
                  country1: data.country1 || "",
                  term_condition: data.term_condition || false,
                  marketing_Reference: data.marketing_Reference || false,
                }}
                validationSchema={RegisterSchema}
                onSubmit={handleSubmit}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  setFieldValue,
                  isSubmitting: formikSubmitting,
                }) => {
                  const submitting = isSubmitting || formikSubmitting;
                  return (
                    <Form>
                      <div
                        style={{
                          position: "relative",
                          marginBottom: "20px",
                          height: "40px",
                        }}
                      >
                        <ChevronLeft
                          style={{
                            position: "absolute",
                            left: 0,
                            top: "50%",
                            transform: "translateY(-50%)",
                            cursor: "pointer",
                            zIndex: 1,
                          }}
                          onClick={handleButtonClick}
                        />
                        <h3
                          className="color-brand-1"
                          style={{
                            textAlign: "center",
                            margin: 0,
                            position: "absolute",
                            width: "100%",
                            left: 0,
                            top: "50%",
                            transform: "translateY(-50%)",
                            zIndex: 0,
                          }}
                        >
                          Sign up
                        </h3>
                      </div>
                      <div className="stepper-container">
                        <div className="stepper">
                          <span style={dotStyle}></span>
                          <div style={lineStyle}></div>
                          <span style={dotStyle}></span>
                        </div>
                        <div className="stepper-labels">
                          <p>Authentication</p>
                          <p>Personal Details</p>
                        </div>
                      </div>
                      <div className="row custom-form-design">
                        <div
                          className="col-md-12 col-sm-12 col-xl-12 col-lg-12 text-center register-paddlr"
                          style={{
                            display: "flex",
                            flexWrap: "Wrap",
                            justifyContent: "center",
                            alignItems: "center",
                            textAlign: "center",
                          }}
                        >
                          <div className="register-page-width">
                            <div
                              className={` col-lg-12 col-sm-12 ${
                                touched.gender && errors.gender
                                  ? "mb-7"
                                  : "mb-15"
                              }`}
                            >
                              <label
                                htmlFor="gender"
                                className="labelfontsizesbt"
                              >
                                Gender
                              </label>
                              <FormControl
                                fullWidth
                                error={touched.gender && Boolean(errors.gender)}
                                sx={{
                                  "& .MuiSelect-icon": {
                                    right: "22px",
                                  },
                                  "& .MuiFormHelperText-root": {
                                    marginLeft: "0px",
                                    marginRight: "0px",
                                  },
                                  "& .MuiOutlinedInput-input.MuiSelect-select":
                                    {
                                      textAlign: "left",
                                    },
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    height: "50px",
                                    "& fieldset": { borderColor: "#00C29B" },
                                    "&:hover fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                  },
                                }}
                              >
                                <Select
                                  id="gender"
                                  name="gender"
                                  value={values.gender}
                                  onChange={handleChange}
                                  className="signup-textfield"
                                  onBlur={handleBlur}
                                  displayEmpty
                                  inputProps={{
                                    "aria-label": "Select Gender",
                                  }}
                                >
                                  <MenuItem value="" disabled>
                                    <em>Select Gender</em>
                                  </MenuItem>
                                  <MenuItem value="Male">Male</MenuItem>
                                  <MenuItem value="Female">Female</MenuItem>
                                  <MenuItem value="Other">Other</MenuItem>
                                </Select>
                                <FormHelperText>
                                  {touched.gender && errors.gender}
                                </FormHelperText>
                              </FormControl>
                            </div>
                            <div
                              className={` col-lg-12 col-sm-12 ${
                                touched.firstName && errors.firstName
                                  ? "mb-7"
                                  : "mb-15"
                              }`}
                            >
                              <label
                                htmlFor="firstName"
                                className="labelfontsizesbt"
                              >
                                First Name
                              </label>
                              <TextField
                                fullWidth
                                id="firstName"
                                name="firstName"
                                placeholder="Enter first name"
                                variant="outlined"
                                value={values.firstName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={
                                  touched.firstName && Boolean(errors.firstName)
                                }
                                helperText={
                                  touched.firstName && errors.firstName
                                }
                                sx={{
                                  "& .internal-autofill-selected": {
                                    backgroundColor: "white",
                                  },
                                  "& .MuiFormHelperText-root": {
                                    marginLeft: "0px",
                                    marginRight: "0px",
                                    marginTop: "0px",
                                  },
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    height: "50px",
                                    "& fieldset": { borderColor: "#00C29B" },
                                    "&:hover fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                  },
                                }}
                                InputProps={{
                                  endAdornment: (
                                    <InputAdornment position="end">
                                      <IconButton>
                                        <FaUser color="#06D6A0" />
                                      </IconButton>
                                    </InputAdornment>
                                  ),
                                }}
                              />
                            </div>
                            <div
                              className={` col-lg-12 col-sm-12 ${
                                touched.lastName && errors.lastName
                                  ? "mb-7"
                                  : "mb-15"
                              }`}
                            >
                              <label
                                htmlFor="lastName"
                                className="labelfontsizesbt"
                              >
                                Last Name
                              </label>
                              <TextField
                                fullWidth
                                id="lastName"
                                name="lastName"
                                placeholder="Enter last name"
                                variant="outlined"
                                value={values.lastName}
                                onChange={handleChange}
                                error={
                                  touched.lastName && Boolean(errors.lastName)
                                }
                                helperText={touched.lastName && errors.lastName}
                                sx={{
                                  "& .MuiFormHelperText-root": {
                                    marginLeft: "0px",
                                    marginRight: "0px",
                                  },
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    height: "50px",
                                    "& fieldset": { borderColor: "#00C29B" },
                                    "&:hover fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                  },
                                }}
                                InputProps={{
                                  endAdornment: (
                                    <InputAdornment position="end">
                                      <IconButton>
                                        <FaUser color="#06D6A0" />
                                      </IconButton>
                                    </InputAdornment>
                                  ),
                                }}
                              />
                            </div>
                            <div
                              className={` col-lg-12 col-sm-12 ${
                                touched.userName &&
                                errors.userName &&
                                loading &&
                                localResponse &&
                                localError
                                  ? "mb-7"
                                  : touched.userName && errors.userName
                                  ? "mb-7"
                                  : loading
                                  ? "mb-6"
                                  : localResponse
                                  ? "mb-8"
                                  : localError
                                  ? "mb-7"
                                  : "mb-15"
                              }`}
                            >
                              <label
                                htmlFor="userName"
                                className="labelfontsizesbt"
                              >
                                Username
                              </label>
                              <TextField
                                fullWidth
                                id="userName"
                                name="userName"
                                variant="outlined"
                                placeholder="Enter username"
                                value={values.userName}
                                onChange={(e) => {
                                  handleChange(e);
                                  setUsername(e.target.value);
                                  handleUsernameChange(values.userName);
                                }}
                                onBlur={(e) => {
                                  handleBlur(e);
                                  // handleUsernameChange(values.userName);
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    // handleUsernameChange(values.userName);
                                  }
                                }}
                                error={
                                  touched.userName && Boolean(errors.userName)
                                }
                                helperText={touched.userName && errors.userName}
                                className="signup-textfield"
                                sx={{
                                  "& .MuiFormHelperText-root": {
                                    marginLeft: "0px",
                                    marginRight: "0px",
                                  },
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    height: "50px",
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
                                InputProps={{
                                  endAdornment: (
                                    <InputAdornment position="end">
                                      <IconButton>
                                        <FaUser color="#06D6A0" />
                                      </IconButton>
                                    </InputAdornment>
                                  ),
                                }}
                              />
                              <div>
                                <p
                                  style={{
                                    color: "#00C29B",
                                    fontWeight: "600",
                                    textAlign: "start",
                                    display: "flex",
                                    marginBottom: "0rem !important",
                                  }}
                                >
                                  {/* {loading && <p>Loading...</p>} */}
                                  {localResponse && (
                                    <p
                                      style={{
                                        marginBottom: "0rem !important",
                                      }}
                                    >
                                      <IconButton
                                        style={{
                                          color: "#00C29B",
                                          size: "37px",
                                          height: "33px",
                                          width: "20px",
                                          paddingRight: "13px",
                                        }}
                                      >
                                        <Check color="#00C29B" />
                                      </IconButton>
                                      {localResponse}
                                    </p>
                                  )}
                                  {localError && (
                                    <p style={{ color: "#d32f2f" }}>
                                      {localError}
                                    </p>
                                  )}
                                </p>
                              </div>
                            </div>
                            <div
                              className={` col-lg-12 col-sm-12 ${
                                touched.dob && errors.dob ? "mb-7" : "mb-15"
                              }`}
                            >
                              <label
                                htmlFor="password"
                                className="labelfontsizesbt"
                              >
                                DOB
                              </label>
                              <TextField
                                placeholder="DOB"
                                fullWidth
                                id="dob"
                                name="dob"
                                variant="outlined"
                                type="date"
                                value={values.dob}
                                onChange={handleChange}
                                error={touched.dob && Boolean(errors.dob)}
                                helperText={touched.dob && errors.dob}
                                className="signup-textfield"
                                sx={{
                                  "& .input:-internal-autofill-selected": {
                                    backgroundColor: "white",
                                  },
                                  "& .MuiFormHelperText-root": {
                                    marginLeft: "0px",
                                    marginRight: "0px",
                                  },
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    height: "50px",
                                    "& fieldset": { borderColor: "#00C29B" },
                                    "&:hover fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                  },
                                }}
                                InputProps={{
                                  endAdornment: (
                                    <InputAdornment position="end"></InputAdornment>
                                  ),
                                }}
                              />
                            </div>
                            <div
                              className={` col-lg-12 col-sm-12 ${
                                touched.phone && errors.phone ? "mb-7" : "mb-10"
                              }`}
                            >
                              <label
                                htmlFor="phone"
                                className="labelfontsizesbt"
                              >
                                Phone
                              </label>
                              <PhoneInputWithFlag
                                values={values}
                                handleChange={handleChange}
                                touched={touched}
                                errors={errors}
                                className="register-textfield"
                                sx={{
                                  "& .MuiFormHelperText-root": {
                                    marginLeft: "0px",
                                    marginRight: "0px",
                                    color: "#d32f2f",
                                  },
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    height: "50px",
                                    "& fieldset": { borderColor: "#00C29B" },
                                    "&:hover fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                  },
                                }}
                              />
                            </div>

                            <div
                              className={` col-lg-12 col-sm-12 ${
                                touched.address4 && errors.address4
                                  ? "mb-0"
                                  : "mb-0"
                              }`}
                            >
                              <label
                                htmlFor="country"
                                className="labelfontsizesbt"
                              >
                                Address
                              </label>
                              <FormControl
                                fullWidth
                                error={
                                  touched.country1 && Boolean(errors.country1)
                                }
                                sx={{
                                  "& .MuiSelect-icon": {
                                    right: "22px",
                                  },
                                  "& .MuiFormHelperText-root": {
                                    marginLeft: "0px",
                                    marginRight: "0px",
                                    color: "#d32f2f",
                                    borderBottom: "0.89px solid #00C29B",
                                  },
                                  "& .MuiOutlinedInput-input.MuiSelect-select":
                                    {
                                      textAlign: "left",
                                      marginLeft: "0px",
                                      marginRight: "0px",
                                    },
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: "10px",
                                    borderBottomLeftRadius: "0px",
                                    borderBottomRightRadius: "0px",
                                    height: "50px",
                                    "& fieldset": { borderColor: "#00C29B" },
                                    "&:hover fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                    "&.Mui-focused fieldset": {
                                      borderColor: "#00C29B",
                                    },
                                  },
                                }}
                              >
                                <Select
                                  id="country1"
                                  name="country1"
                                  value={values.country1}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  displayEmpty
                                  renderValue={(selected) => {
                                    if (!selected) {
                                      return (
                                        <em style={{ color: "#979595" }}>
                                          Select Country
                                        </em>
                                      );
                                    }
                                    const selectedCountry = countries.find(
                                      (country) => country.name === selected
                                    );
                                    return (
                                      <span>
                                        {selectedCountry?.emoji}{" "}
                                        {selectedCountry?.name}
                                      </span>
                                    );
                                  }}
                                  MenuProps={{
                                    PaperProps: {
                                      sx: {
                                        maxHeight: 200,
                                        overflowY: "auto",
                                        borderRadius: "4px",
                                      },
                                    },
                                  }}
                                >
                                  <ListSubheader disableSticky>
                                    <TextField
                                      size="small"
                                      placeholder="Search country"
                                      value={searchQuery}
                                      onChange={(e) =>
                                        handleCountrySearch(e.target.value)
                                      }
                                      inputProps={{
                                        onFocus: (e) => e.stopPropagation(),
                                      }}
                                      fullWidth
                                    />
                                  </ListSubheader>
                                  <MenuItem value="" disabled>
                                    <em style={{ color: "#979595" }}>
                                      Select country
                                    </em>
                                  </MenuItem>
                                  {filteredCountries.length > 0 ? (
                                    filteredCountries.map((country) => (
                                      <MenuItem
                                        key={country.code}
                                        value={country.name}
                                      >
                                        {country.emoji}{" "}
                                        <span className="pl-10">
                                          {country.name}
                                        </span>
                                      </MenuItem>
                                    ))
                                  ) : (
                                    <MenuItem disabled>
                                      <em>No country found</em>
                                    </MenuItem>
                                  )}
                                </Select>

                                {touched.country1 && errors.country1 && (
                                  <FormHelperText>
                                    {errors.country1}
                                  </FormHelperText>
                                )}
                              </FormControl>
                            </div>
                            <div className="form_group_field col-lg-12 col-sm-12 mb-0 mt-0">
                              <PlacesAutocomplete
                                value={values.address4}
                                onChange={(value) => {
                                  setFieldValue("address4", value);
                                  handleSelect(value, { setFieldValue });
                                }}
                                onSelect={(value) =>
                                  handleSelect(value, { setFieldValue })
                                }
                              >
                                {({
                                  getInputProps,
                                  suggestions,
                                  getSuggestionItemProps,
                                  loadings,
                                }) => (
                                  <div>
                                    <TextField
                                      fullWidth
                                      id="address4"
                                      name="address4"
                                      placeholder="Enter Address..."
                                      variant="outlined"
                                      {...getInputProps({
                                        onBlur: handleBlur,
                                      })}
                                      error={
                                        (!values.showManualFields &&
                                          touched.address4 &&
                                          Boolean(errors.address4)) ||
                                        Boolean(geoError)
                                      }
                                      helperText={
                                        !values.showManualFields &&
                                        ((touched.address4 &&
                                          errors.address4) ||
                                          (geoError && (
                                            <span style={{ color: "red" }}>
                                              {geoError}
                                            </span>
                                          )))
                                      }
                                      sx={{
                                        "& .MuiOutlinedInput-root": {
                                          borderRadius: showManualFields
                                            ? "10px 10px 0px 0px"
                                            : "10px",
                                          borderTopLeftRadius: "0px",
                                          borderTopRightRadius: "0px",

                                          height: "50px",
                                          "& fieldset": {
                                            borderColor: "#00C29B",
                                            border: "0.89px solid #00C29B",
                                            borderTop: "none",
                                            borderBottom:
                                              "0.89px solid #00C29B",
                                          },
                                          "&:hover fieldset": {
                                            borderColor: "#00C29B",
                                          },
                                          "&.Mui-focused fieldset": {
                                            borderColor: "#00C29B",
                                          },
                                        },
                                      }}
                                      InputProps={{
                                        endAdornment: (
                                          <InputAdornment position="end">
                                            <IconButton disabled={loading}>
                                              {loading ? (
                                                <CircularProgress
                                                  size={24}
                                                  color="inherit"
                                                />
                                              ) : (
                                                <Building color="#06D6A0" />
                                              )}
                                            </IconButton>
                                          </InputAdornment>
                                        ),
                                      }}
                                    />

                                    {/* Address suggestions dropdown */}
                                    <div
                                      className="autocomplete-dropdown-container"
                                      style={{
                                        boxShadow: "0px 3px 7px 0px #00000040",
                                        textAlign: "left",
                                        borderRadius: "10px",
                                      }}
                                    >
                                      {loadings && <div>Loading...</div>}
                                      {suggestions.map((suggestion) => {
                                        const style = suggestion.active
                                          ? {
                                              backgroundColor: "#fafafa",
                                              cursor: "pointer",
                                              padding: "10px",
                                              borderBottom: "1px solid #ccc",
                                            }
                                          : {
                                              cursor: "pointer",
                                              padding: "10px",
                                              borderBottom: "1px solid #eee",
                                            };

                                        return (
                                          <div
                                            {...getSuggestionItemProps(
                                              suggestion,
                                              { style }
                                            )}
                                            key={suggestion.placeId}
                                          >
                                            <span>
                                              {suggestion.description}
                                            </span>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </PlacesAutocomplete>
                            </div>
                            {!showManualFields && (
                              <p
                                style={{
                                  color: "#00C29B",
                                  fontSize: "14px",
                                  fontWeight: "500",
                                  textAlign: "left",
                                  paddingTop: "10px",
                                  paddingBottom: "10px",
                                  cursor: "pointer",
                                }}
                                // onClick={() => setShowManualFields(true)}
                                onClick={() => {
                                  setShowManualFields(true);
                                  setFieldValue("country1", "");
                                  setFieldValue("address4", "");
                                  setErrors({
                                    ...errors,
                                    country1: undefined,
                                    address4: undefined,
                                  });
                                  // setFieldValue('showManualFields', true);
                                }}
                              >
                                Enter the address manually
                              </p>
                            )}
                            {showManualFields && (
                              <div className=" form_group_field">
                                <div className="register-address-box form_group_field">
                                  <div className="form_group_field col-lg-12 col-sm-12 mb-0">
                                    <TextField
                                      fullWidth
                                      id="address2"
                                      name="address2"
                                      placeholder="Address line #2"
                                      variant="outlined"
                                      value={values.address2}
                                      onChange={handleChange}
                                      error={
                                        touched.address2 &&
                                        Boolean(errors.address2)
                                      }
                                      helperText={
                                        touched.address2 && errors.address2
                                      }
                                      sx={{
                                        "& .MuiOutlinedInput-root": {
                                          borderRadius: "0px",
                                          height: "50px",
                                          borderTopLeftRadius: "0px",
                                          borderTopRightRadius: "0px",
                                          "& fieldset": {
                                            borderColor: "#00C29B",
                                            border: "none",
                                            // borderTop: "none",
                                            borderBottom:
                                              "0.89px solid #00C29B",
                                            borderTop: "none",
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
                                  </div>
                                  <div className="form_group_field col-lg-12 col-sm-12 mb-0">
                                    <div className="row pb-0">
                                      <div className="col-md-6 col-6 pr-0">
                                        <TextField
                                          fullWidth
                                          id="postalCode"
                                          name="postalCode"
                                          placeholder="Code Postal"
                                          variant="outlined"
                                          value={values.postalCode}
                                          onChange={handleChange}
                                          error={
                                            touched.postalCode &&
                                            Boolean(errors.postalCode)
                                          }
                                          helperText={
                                            touched.postalCode &&
                                            errors.postalCode
                                          }
                                          sx={{
                                            "& .MuiOutlinedInput-root": {
                                              borderRadius: "0px",
                                              height: "50px",
                                              "& fieldset": {
                                                borderColor: "#00C29B",
                                                border: "none",
                                                borderRight:
                                                  "0.89px solid #00C29B",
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
                                      </div>
                                      <div className="col-md-6 col-6 pl-0">
                                        <TextField
                                          fullWidth
                                          id="city"
                                          name="city"
                                          placeholder="City"
                                          variant="outlined"
                                          value={values.city}
                                          onChange={handleChange}
                                          error={
                                            touched.city && Boolean(errors.city)
                                          }
                                          helperText={
                                            touched.city && errors.city
                                          }
                                          sx={{
                                            "& .MuiOutlinedInput-root": {
                                              borderRadius: "0px",
                                              height: "50px",
                                              "& fieldset": {
                                                borderColor: "#00C29B",
                                                border: "none",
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
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div
                        className=" col-lg-12"
                        style={{
                          textAlign: "left",
                          paddingLeft: "10px",
                        }}
                      >
                        <FormControlLabel
                          style={{
                            color: "#00C29B",
                            fontFamily: "Montserrat",
                            paddingBottom: "0px",
                          }}
                          control={
                            <Field
                              as={Checkbox}
                              name="marketing_Reference"
                              color="#00C29B"
                              checked={values.marketing_Reference}
                              style={{ color: "#00C29B" }}
                            />
                          }
                          label="My marketing preferences"
                        />
                      </div>
                      <div
                        className=" col-lg-12 pb-30"
                        style={{ textAlign: "left", paddingLeft: "10px" }}
                      >
                        <FormControlLabel
                          style={{
                            color: "#00C29B",
                            fontFamily: "Montserrat",
                            paddingBottom: "0px",
                            height: "25px",
                          }}
                          control={
                            <Field
                              as={Checkbox}
                              name="term_condition"
                              color="#00C29B"
                              checked={values.term_condition}
                              style={{ color: "#00C29B" }}
                            />
                          }
                          label="General terms of use & General terms of sale "
                        />
                        {touched.term_condition && errors.term_condition && (
                          <div
                            style={{
                              color: "#d32f2f",
                              fontWeight: "400",
                              fontSize: "0.75rem",
                              marginTop: "",
                              paddingLeft: "28px",
                            }}
                          >
                            {errors.term_condition}
                          </div>
                        )}
                      </div>
                      <div
                        className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mt-10 d-flex"
                        style={{
                          textAlign: "center",
                          justifyContent: "center",
                          flexWrap: "wrap",
                          gap: "30px",
                        }}
                      >
                        <div className="form_group_field">
                          <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            type="submit"
                            className="font-md-bold"
                            style={{
                              fontSize: "20px",
                              borderRadius: "10px",
                              fontWeight: "600",
                              fontFamily: "Montserrat",
                              width: "200px",
                              backgroundColor: "black",
                              padding: "10px 43px",
                              textTransform: "none",
                              maxWidth: "350px",
                            }}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <CircularProgress size={24} color="white" />
                            ) : (
                              "Submit"
                            )}
                          </Button>
                        </div>
                      </div>
                    </Form>
                  );
                }}
              </Formik>
              <div style={{paddingTop:'0px'}} className="register-btn-login">
                Already have an account ?
                <p
                  style={{ color: "#00C29B", cursor: "pointer" }}
                  onClick={handleButtonClick}
                >
                  Login
                </p>
              </div>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

export default Register;
