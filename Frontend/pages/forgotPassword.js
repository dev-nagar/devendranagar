"use client";

import Link from "next/link";
import Head from "next/head";
import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import PageHead from "@/components/layout/PageHead";
import {
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
  Box,
  Typography,
  Grid,
  InputLabel,
} from "@mui/material";
import { MdEmail } from "react-icons/md";
import { sendOtpRequest } from "@/store/auth/forgotPassword/action";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import Image from "next/image";
import leftBottomImage from "../public/images/leftBottomImage.png";
const ForgotSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleSubmit = (values) => {
    setLoading(true);
    const payload = { email: values.email };

    dispatch(
      sendOtpRequest(payload, (response) => {
        setLoading(false);
        if (response.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          router.push(
            `/emailVerification?email=${encodeURIComponent(values.email)}`
          );
        } else {
          toast.error(response.message);
        }
      })
    );
  };
  const redirecrHomePage = () => {
    router.push("/reels");
  };
  const handleButtonClick = () => {
    router.push("/login");
  };
  return (
    <>
      <PageHead headTitle="Forgot Password" />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflowY: { xs: "auto", md: "hidden" },
          position: "relative",
        }}
        className="login-page"
      >
        <Box className="mobile-hide-image">
          <Box
            className="marketplace-logo"
            onClick={redirecrHomePage}
            style={{ cursor: "pointer" }}
          >
            <img
              src="/assets/Images/market-place-logo-new.png"
              alt="Logo"
              width={200}
            />
          </Box>
        </Box>

        {/* Background Images */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: { xs: "100%", md: "50%" },
            height: "auto",
            zIndex: -1,
          }}
        >
          <Image
            src={leftBottomImage}
            alt="Bottom Left Image"
            layout="responsive"
            style={{
              width: "40%",
              maxWidth: "70%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Box>
        <Box
          sx={{
            position: "absolute",
            top: 0,
            right: 0,
            textAlign: "right",
            width: { xs: "100%", md: "50%" },
            height: "auto",
            zIndex: -1,
          }}
        >
          <Image
            src={leftBottomImage}
            alt="Bottom Left Image"
            layout="responsive"
            style={{
              transform: "rotate(180deg)",
              width: "20%",
              maxWidth: "50%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Box>

        <Grid
          container
          justifyContent="center"
          alignItems="center"
          sx={{ maxWidth: 600, width: "100%", px: { xs: 1, sm: 3 } }}
        >
          <Grid item xs={12}>
            <Box
              sx={{
                borderRadius: 4,
                p: { xs: 1, sm: 4, md: 5 },
                textAlign: "center",
              }}
            >
              <Typography
                variant="h5"
                sx={{ mb: { xs: 0.5, sm: 1 }, fontWeight: 600 }}
              >
                Forgot Password
              </Typography>
              <Typography sx={{ mb: 3 }}>
                Enter the email address associated with your account
              </Typography>
              <Formik
                initialValues={{
                  email: "",
                }}
                validationSchema={ForgotSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, handleChange, handleBlur, values }) => (
                  <Form>
                    <Box sx={{ mb: { xs: 1.5, sm: 2 } }}>
                      <InputLabel
                        htmlFor="email"
                        sx={{
                          color: "black",
                          fontSize: {
                            xs: "0.9rem",
                            sm: "0.9rem",
                            md: "1.2rem",
                          },
                          textAlign: "left",
                          mb: 1,
                        }}
                      >
                        Enter Email
                      </InputLabel>
                      <TextField
                        fullWidth
                        className="forgot-textfield"
                        id="email"
                        name="email"
                        variant="outlined"
                        placeholder="Enter Email"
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
                            "& fieldset": {
                              borderColor: "#00C29B",
                              borderRadius: "10px",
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
                                <MdEmail color="#06D6A0" />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Box>
                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      disabled={loading}
                      sx={{
                        textTransform: "none",
                        fontSize: "1rem",
                        borderRadius: "10px",
                        backgroundColor: "#00C29B !important",
                        color: "#fff",
                        fontWeight: 600,
                        height: "50px",
                        mb: { xs: 1.5, sm: 2 },
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} sx={{ color: "#fff" }} />
                      ) : (
                        "Continue"
                      )}
                    </Button>

                    <Typography variant="body2" sx={{ textAlign: "center" }}>
                      Already have an account?{" "}
                      <Link
                        href="/login"
                        style={{
                          textDecoration: "underline",
                          color: "#00C29B",
                        }}
                      >
                        Login
                      </Link>
                    </Typography>
                  </Form>
                )}
              </Formik>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ForgotPassword;
