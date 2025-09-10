"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import Image from "next/image";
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
  CircularProgress,
  Container,
  Box,
  Typography,
} from "@mui/material";
import i18n from "i18next";
import { FaUser } from "react-icons/fa";
import PhoneInputWithFlag from "@/components/helper/PhoneInputWithFlag";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { getToken } from "@/Services/authService";
import { editUserProfile } from "@/store/auth/editUserDetails/action";
import { toast } from "react-toastify";
import { fetchUserProfile } from "@/store/auth/userProfile/action";
import HeaderUser from "./header/Header";
import SidebarUser from "./sidebarUser";
import { useTranslation } from "react-i18next";
import ArrowBackIosOutlinedIcon from "@mui/icons-material/ArrowBackIosOutlined";
const EditProfileSchema = Yup.object().shape({
  firstName: Yup.string().required(i18n.t("EditProfile.Firstnmae")),
  lastName: Yup.string().required(i18n.t("EditProfile.Lastname")),
  phone: Yup.string()
    .required(i18n.t("EditProfile.PhoneN"))
    .test(
      i18n.t("EditProfile.ValidPhone"),
      i18n.t("EditProfile.InvalidPhone"),
      (value) => {
        return value && value.replace(/\D/g, "").length >= 9;
      }
    ),
  address1: Yup.string().required(i18n.t("EditProfile.Address")),
  username: Yup.string(),
  dob: Yup.string().required(i18n.t("EditProfile.DOB")),
  email: Yup.string().required(i18n.t("EditProfile.Email")),
  gender: Yup.string().required(i18n.t("EditProfile.Gender")),
});

const dotStyle = {
  width: "21.73px",
  height: "21.73px",
  borderRadius: "50%",
  backgroundColor: "#D9D9D9",
  marginTop: "-8px",
};

const activeDotStyle = {
  ...dotStyle,
  backgroundColor: "#00C29B",
};

const lineStyle = (isActive) => ({
  width: "380px",
  height: "3px",
  backgroundColor: isActive ? "#00C29B" : "#D9D9D9",
});

const UserProfile = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isManualEntry, setIsManualEntry] = useState(false);
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(null);
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { userProfile, loading: profileLoading } = useSelector(
    (state) => state.userProfile
  );
  const { t } = useTranslation();
  const [values, setValues] = useState({
    addressDropdown: "",
    addressLine1: "",
    city: "",
    postalCode: "",
  });

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  const handleImageChange = (event, setFieldValue) => {
    const file = event.target.files[0];
    if (file) {
      const maxSize = 2 * 1024 * 1024;

      if (file.size > maxSize) {
        alert("Image size must be 2MB or less.");
        return;
      }
      setFieldValue("profileImage", file);

      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
    }
  };

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  };

  const toggleManualEntry = () => {
    setIsManualEntry((prevState) => !prevState);
  };

  const handleFormSubmit = (values) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const formData = new FormData();

    formData.append("firstName", values.firstName);
    formData.append("lastName", values.lastName);
    formData.append("phone", values.phone);
    formData.append("username", values.username);
    formData.append("dob", values.dob);
    formData.append("email", values.email);
    formData.append("gender", values.gender);
    if (values.automatic_address && values.automatic_address.address1) {
      formData.append("address1", values.automatic_address.address1);
    }
    // Append file
    if (values.profileImage instanceof File) {
      formData.append("profileImage", values.profileImage);
    }

    dispatch(
      editUserProfile(formData, (response, error) => {
        setIsSubmitting(false);
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message || "Profile updated successfully");
          router.push("/UserProfile/User");
        } else {
          toast.error(error.message || "Failed to update User profile");
        }
      })
    );
  };

  return (
    <>
      <PageHead headTitle={"Profile"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container
          className="nagar"
          fluid
          sx={{
            marginTop: "70px !important",
            padding: "1.5rem !important",
          }}
        >
          <Formik
            enableReinitialize
            initialValues={{
              firstName: userProfile?.data?.firstName || "",
              lastName: userProfile?.data?.lastName || "",
              phone: userProfile?.data?.phone || "",
              username: userProfile?.data?.firstName || "",
              dob: userProfile?.data?.dob || "",
              email: userProfile?.data?.email || "",
              gender: userProfile?.data?.gender || "",
              profileImage: userProfile?.data?.profileImage || "",
              address1: userProfile?.data?.automatic_address?.address1 || "",
            }}
            validationSchema={EditProfileSchema}
            onSubmit={handleFormSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              setFieldValue,
              setFieldTouched,
            }) => (
              <Form>
                <div className="box-edit">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: { xs: 1, sm: 3 },
                      cursor: "pointer",
                    }}
                    onClick={() => router.back()}
                  >
                    <ArrowBackIosOutlinedIcon
                      sx={{ fontSize: { xs: "16px", sm: "18px" } }}
                    />
                    <Box
                      component="h4"
                      sx={{
                        margin: 0,
                        fontSize: { xs: "14px", sm: "18px" },
                        fontWeight: 600,
                      }}
                    >
                      {t("EditProfile.EditTitle")}
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      position: "relative",
                      textAlign: "center",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {/* Profile Image */}
                    <Box
                      sx={{
                        width: { xs: 90, sm: 110, md: 130 }, // responsive size
                        height: { xs: 90, sm: 110, md: 130 },
                        borderRadius: "50%",
                        overflow: "hidden",
                        border: "2px solid #00C29B",
                        position: "relative",
                      }}
                    >
                      <Image
                        src={
                          selectedImage ||
                          userProfile?.data?.profileImage ||
                          "/dummyImage.png"
                        }
                        alt="Profile-Image"
                        name="profileImage"
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </Box>

                    {/* Hidden File Input */}
                    <input
                      id="file-input"
                      type="file"
                      accept=".jpg,.jpeg,.png,.gif,.image"
                      onChange={(event) =>
                        handleImageChange(event, setFieldValue)
                      }
                      style={{ display: "none" }}
                    />

                    {/* Camera Icon Button */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: { xs: -6, sm: -8, md: -9 }, // responsive offset
                        left: { xs: "55%", sm: "51%", md: "51%" }, // responsive positioning
                        width: { xs: 35, sm: 40, md: 45 },
                        height: { xs: 35, sm: 40, md: 45 },
                        background: "#00C29B",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        zIndex: 2,
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      }}
                    >
                      <label
                        htmlFor="file-input"
                        style={{ cursor: "pointer", marginTop: "9px" }}
                      >
                        <Box
                          component="img"
                          src="/assets/icons/camera_white.png"
                          alt="Edit Icon"
                          sx={{
                            width: { xs: 16, sm: 18, md: 20, lg: 20 },
                            height: { xs: 16, sm: 18, md: 20, lg: 20 },
                          }}
                        />
                      </label>
                    </Box>
                  </Box>
                  <Box
                    className="row"
                    sx={{
                      paddingTop: {
                        xs: "15px", // Mobile
                        sm: "20px", // Small tablets
                        md: "30px", // Tablets
                        lg: "30px", // Desktop
                      },
                    }}
                  >
                    <div className="form_group_field col-lg-6 col-md-6 col-sm-12 mb-15">
                      <Typography
                        component="label"
                        htmlFor="firstName"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("EditProfile.name")}
                      </Typography>
                      <TextField
                        fullWidth
                        id="firstName"
                        name="firstName"
                        placeholder={t("EditProfile.Ename")}
                        variant="outlined"
                        value={values.firstName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.firstName && Boolean(errors.firstName)}
                        helperText={touched.firstName && errors.firstName}
                        sx={{
                          "& .internal-autofill-selected": {
                            backgroundColor: "white",
                          },
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                            fontSize: {
                              xs: "11px !important",
                              sm: "12px !important",
                              md: "13px !important",
                              lg: "14px !important",
                            },
                          },
                          "& .MuiOutlinedInput-root": {
                            backgroundColor: "white",
                            borderRadius: "10px",
                            height: "50px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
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
                    <div className="form_group_field col-lg-6 col-md-6 col-sm-12 mb-15">
                      <Typography
                        component="label"
                        htmlFor="lastName"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("EditProfile.Lname")}
                      </Typography>
                      <TextField
                        fullWidth
                        id="lastName"
                        name="lastName"
                        placeholder={t("EditProfile.Elastname")}
                        variant="outlined"
                        value={values.lastName}
                        onChange={handleChange}
                        error={touched.lastName && Boolean(errors.lastName)}
                        helperText={touched.lastName && errors.lastName}
                        sx={{
                          "& .internal-autofill-selected": {
                            backgroundColor: "white",
                          },
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                            fontSize: {
                              xs: "11px !important",
                              sm: "12px !important",
                              md: "13px !important",
                              lg: "14px !important",
                            },
                          },
                          "& .MuiOutlinedInput-root": {
                            backgroundColor: "white",
                            borderRadius: "10px",
                            height: "50px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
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
                    <div className="form_group_field col-lg-6 col-md-6 col-sm-12 mb-15">
                      <Typography
                        component="label"
                        htmlFor="username"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("editProfile.userName")}
                      </Typography>
                      <TextField
                        disabled
                        fullWidth
                        id="username"
                        name="username"
                        variant="outlined"
                        placeholder={t("editProfile.UserNamePlace")}
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.username && Boolean(errors.username)}
                        helperText={touched.username && errors.username}
                        className="signup-textfield"
                        sx={{
                          "& .internal-autofill-selected": {
                            backgroundColor: "white",
                          },
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                            fontSize: {
                              xs: "11px !important",
                              sm: "12px !important",
                              md: "13px !important",
                              lg: "14px !important",
                            },
                          },
                          "& .MuiOutlinedInput-root": {
                            backgroundColor: "white",
                            borderRadius: "10px",
                            height: "50px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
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
                    <div className="form_group_field col-lg-6 col-md-6 col-sm-12 mb-15">
                      <Typography
                        component="label"
                        htmlFor="dob"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("editProfile.dob")}
                      </Typography>
                      <TextField
                        placeholder={t("editProfile.dob")}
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
                          "& .internal-autofill-selected": {
                            backgroundColor: "white",
                          },
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                            fontSize: {
                              xs: "11px !important",
                              sm: "12px !important",
                              md: "13px !important",
                              lg: "14px !important",
                            },
                          },
                          "& .MuiOutlinedInput-root": {
                            backgroundColor: "white",
                            borderRadius: "10px",
                            height: "50px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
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
                    <div className="form_group_field col-lg-12 col-sm-12 mb-15">
                      <Typography
                        component="label"
                        htmlFor="address"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("editProfile.address")}
                      </Typography>
                      <TextField
                        fullWidth
                        id="address1"
                        name="address1"
                        placeholder={t("editProfile.address")}
                        variant="outlined"
                        value={values.address1}
                        onChange={handleChange}
                        error={touched.address1 && Boolean(errors.address1)}
                        helperText={touched.address1 && errors.address1}
                        sx={{
                          "& .internal-autofill-selected": {
                            backgroundColor: "white",
                          },
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                            fontSize: {
                              xs: "11px !important",
                              sm: "12px !important",
                              md: "13px !important",
                              lg: "14px !important",
                            },
                          },
                          "& .MuiOutlinedInput-root": {
                            backgroundColor: "white",
                            borderRadius: "10px",
                            height: "50px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
                            },
                          },
                        }}
                      />
                    </div>
                    <div className="form_group_field ">
                      <Typography
                        component="label"
                        htmlFor="email"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("editProfile.email")}
                      </Typography>
                      <TextField
                        className="login-textfield"
                        id="email"
                        fullWidth
                        name="email"
                        disabled
                        variant="outlined"
                        placeholder={t("editProfile.email")}
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email && Boolean(errors.email)}
                        helperText={touched.email && errors.email}
                        sx={{
                          "& .internal-autofill-selected": {
                            backgroundColor: "white",
                          },
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                            fontSize: {
                              xs: "11px !important",
                              sm: "12px !important",
                              md: "13px !important",
                              lg: "14px !important",
                            },
                          },
                          "& .MuiOutlinedInput-root": {
                            backgroundColor: "white",
                            borderRadius: "10px",
                            height: "50px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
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
                    <div className="form_group_field col-lg-6 col-md-6 col-sm-6 mb-15">
                      <Typography
                        component="label"
                        htmlFor="phone"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("editProfile.phone")}
                      </Typography>
                      <PhoneInputWithFlag
                        values={values}
                        name="phone"
                        handleChange={(name, value) => {
                          setFieldValue(name, value);
                          setFieldTouched(name, true);
                        }}
                        touched={touched}
                        errors={errors}
                        setFieldValue={setFieldValue}
                        setFieldTouched={setFieldTouched}
                        className="register-textfield"
                        sx={{
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                          },
                          "& .MuiOutlinedInput-root": {
                            background: "white",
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
                    <div className="form_group_field col-lg-6 col-md-6 col-sm-12 mb-15">
                      <Typography
                        component="label"
                        htmlFor="gender"
                        sx={{
                          fontSize: {
                            xs: "12px !important",
                            sm: "14px !important",
                            md: "14px !important",
                            lg: "16px !important",
                          },
                          fontWeight: 500,
                          display: "block",
                          mb: "-6px",
                        }}
                      >
                        {t("editProfile.gender")}
                      </Typography>
                      <FormControl
                        fullWidth
                        error={touched.gender && Boolean(errors.gender)}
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
                            background: "white",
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
                          value={values.gender || ""}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className="signup-textfield"
                          displayEmpty
                          inputProps={{ "aria-label": "Select Gender" }}
                          defaultValue={values.gender}
                          sx={{
                            fontSize: {
                              xs: "12px !important",
                              sm: "14px !important",
                              md: "14px !important",
                              lg: "16px !important",
                            },
                          }}
                        >
                          <MenuItem
                            value=""
                            disabled
                            sx={{
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
                            }}
                          >
                            <em> {t("editProfile.selectGender")}</em>
                          </MenuItem>
                          <MenuItem
                            value="male"
                            sx={{
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
                            }}
                          >
                            {t("editProfile.male")}
                          </MenuItem>
                          <MenuItem
                            value="female"
                            sx={{
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
                            }}
                          >
                            {t("editProfile.female")}
                          </MenuItem>
                          <MenuItem
                            value="other"
                            sx={{
                              fontSize: {
                                xs: "12px !important",
                                sm: "14px !important",
                                md: "14px !important",
                                lg: "16px !important",
                              },
                            }}
                          >
                            {t("editProfile.other")}
                          </MenuItem>
                        </Select>
                        <FormHelperText>
                          {touched.gender && errors.gender}
                        </FormHelperText>
                      </FormControl>
                    </div>
                  </Box>
                  <Box
                    sx={{
                      textAlign: "center",
                      mt: { xs: 1, sm: 2, md: 2 }, // responsive margin-top
                    }}
                  >
                    <Button
                      variant="contained"
                      fullWidth
                      type="submit"
                      sx={{
                        fontSize: {
                          xs: "14px", // Mobile
                          sm: "16px", // Tablet
                          md: "18px", // Desktop
                        },
                        borderRadius: "10px",
                        fontWeight: 600,
                        backgroundColor: "#00C29B",
                        maxWidth: {
                          xs: "140px", // Mobile
                          sm: "160px", // Tablet
                          md: "180px", // Desktop
                        },
                        boxShadow: "none",
                        "&:hover": {
                          boxShadow: "none",
                          //backgroundColor: "#00B089", // optional: slightly darker on hover
                        },
                      }}
                    >
                      {t("buttons.update")}
                    </Button>
                  </Box>
                </div>
              </Form>
            )}
          </Formik>
        </Container>
      </div>
      {/* </section>
        </div>
      </Layout> */}
    </>
  );
};
const textFieldStyle = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: "white",
    borderRadius: "10px",
    height: "50px",
    "& fieldset": { borderColor: "#00000038" },
    "&:hover fieldset": { borderColor: "#00000038" },
    "&.Mui-focused fieldset": { borderColor: "#00000038" },
  },
  "& .MuiFormHelperText-root": {
    marginLeft: "0px",
    marginRight: "0px",
  },
};
export default UserProfile;
