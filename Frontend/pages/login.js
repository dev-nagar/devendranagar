"use client";

import Link from "next/link";
import Head from "next/head";
import React, { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import PageHead from "@/components/layout/PageHead";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import {
  IconButton,
  InputAdornment,
  TextField,
  CircularProgress,
  Button,
  Typography,
  Box,
  Grid,
  InputLabel,
  Checkbox,
} from "@mui/material";
import Image from "next/image";
import leftBottomImage from "../public/images/leftBottomImage.png";
import { MdEmail } from "react-icons/md";
import { useDispatch } from "react-redux";
import { loginUser } from "@/store/auth/login/action";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";

const LoginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const PageLogin = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");
    const storedRememberMe = JSON.parse(localStorage.getItem("rememberMe"));

    if (storedEmail && storedPassword && storedRememberMe !== null) {
      setEmail(storedEmail);
      setPassword(storedPassword);
      setRememberMe(storedRememberMe);
    }
  }, []);

  const handleSubmit = (values) => {
    setLoading(true);
    const updatedPayload = {
      username: values.email,
      password: values.password,
    };
    try {
      dispatch(
        loginUser(updatedPayload, (response, error) => {
          setLoading(false);
          if (response.status === true && response.statusCode === 200) {
            toast.success(response.message);
            router.push("/reels");
          } else {
            setLoading(false);
            toast.error(response.message);
          }
        })
      );
    } catch (error) {
      setLoading(false);
      toast.error("An error occurred during login");
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const redirecrHomePage = () => {
    router.push("/reels");
  };
  return (
    <>
      <PageHead headTitle={"Login"} />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflowY: isMobile ? "auto" : "hidden",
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
                // bgcolor: "#ffffff",
                borderRadius: 4,
                p: { xs: 1, sm: 4, md: 5 },
                textAlign: "center",
              }}
            >
              <Typography
                variant="h5"
                sx={{ mb: { xs: 0.5, sm: 1 }, fontWeight: 600 }}
              >
                User Login
              </Typography>
              <Formik
                initialValues={{
                  email: email || "",
                  password: password || "",
                  rememberMe: false,
                }}
                validationSchema={LoginSchema}
                onSubmit={handleSubmit}
              >
                {(formik) => (
                  <form
                    onSubmit={formik.handleSubmit}
                    className="login-box-width"
                  >
                    <Box sx={{ mb: { xs: 1.5, sm: 2 } }}>
                      <InputLabel
                        htmlFor="email"
                        sx={{
                          color: "black",
                          fontSize: "0.9rem !important",
                          "@media (min-width:600px)": {
                            fontSize: "0.9rem !important",
                          },
                          "@media (min-width:900px)": {
                            fontSize: "1.2rem !important",
                          },
                          textAlign: "left",
                          mb: 1,
                        }}
                      >
                        Username or Email
                      </InputLabel>
                      <TextField
                        fullWidth
                        id="email"
                        name="email"
                        placeholder="Enter username or email"
                        variant="outlined"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.email && Boolean(formik.errors.email)
                        }
                        helperText={formik.touched.email && formik.errors.email}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton>
                                <MdEmail color="#06D6A0" />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                          },
                        }}
                      />
                    </Box>
                    <Box sx={{ mb: { xs: 1.5, sm: 2.5 } }}>
                      <InputLabel
                        htmlFor="password"
                        sx={{
                          color: "black",
                          fontSize: "0.9rem !important",
                          "@media (min-width:600px)": {
                            fontSize: "0.9rem !important",
                          },
                          "@media (min-width:900px)": {
                            fontSize: "1.2rem !important",
                          },
                          textAlign: "left",
                          mb: 1,
                        }}
                      >
                        Enter Password
                      </InputLabel>
                      <TextField
                        fullWidth
                        id="password"
                        name="password"
                        placeholder="Enter Password"
                        variant="outlined"
                        type={showPassword ? "text" : "password"}
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.password &&
                          Boolean(formik.errors.password)
                        }
                        helperText={
                          formik.touched.password && formik.errors.password
                        }
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={togglePasswordVisibility}>
                                {showPassword ? (
                                  <GoEyeClosed color="#06D6A0" size={22} />
                                ) : (
                                  <GoEye color="#06D6A0" size={22} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                          },
                        }}
                      />
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: { xs: 1.5, sm: 2 },
                      }}
                    >
                      {/* <label className="cb-container">
                        <input
                          type="checkbox"
                          name="rememberMe"
                          checked={formik.values.rememberMe}
                          onChange={formik.handleChange}
                        />
                        <span className="checkmark"></span>

                        <Typography
                          sx={{
                            color: "black",
                            marginLeft: {
                              xs: "1px",
                              sm: "5px",
                            },
                            fontSize: {
                              xs: "0.9rem !important", // mobile
                              sm: "0.9rem !important", // small screen
                              md: "1.2rem !important", // medium and up
                            },
                          }}
                        >
                          Remember me
                        </Typography>
                      </label> */}
                      <label className="" style={{ display: "flex", alignItems: "center", paddingBottom: "0px" }}>
                        <Checkbox
                          name="rememberMe"
                          checked={formik.values.rememberMe}
                          onChange={formik.handleChange}
                          sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B",
                            },
                            "& .MuiSvgIcon-root": {
                              fontSize: { xs: 25, md: 30 },
                            },
                            p: "2px",
                          }}
                        />
                        <Typography
                          sx={{
                            color: "black",
                            marginLeft: {
                              xs: "1px",
                              sm: "5px",
                            },
                            fontSize: {
                              xs: "0.9rem !important", // mobile
                              sm: "0.9rem !important", // small screen
                              md: "1.2rem !important", // medium and up
                            },
                          }}
                        >
                          Remember me
                        </Typography>
                      </label>
                      <Link
                        href="/forgotPassword"
                        style={{
                          textDecoration: "underline",
                          color: "#00C29B",
                        }}
                      >
                        Forgot password?
                      </Link>
                    </Box>

                    {/* Submit Button */}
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
                        "Login"
                      )}
                    </Button>
                    {/* Signup link */}
                    <Typography variant="body2" sx={{ textAlign: "center" }}>
                      Don’t have an account?{" "}
                      <Link
                        href="/register"
                        style={{
                          textDecoration: "underline",
                          color: "#00C29B",
                        }}
                      >
                        Sign up
                      </Link>
                    </Typography>

                    {/* Optional: Or Connecting Via */}
                    {/* Social Login Section */}
                    <Box sx={{ mt: 1 }}>
                      <Box
                        className="link-container"
                        sx={{ display: "flex", alignItems: "center", mb: { xs: 0.5, md: 1 } }}
                      >
                        <hr className="connecting-via-hr" />
                        <Typography className="connecting-via" sx={{ mx: 0.5 }}>
                          Or Connecting Via
                        </Typography>
                        <hr className="connecting-via-hr" />
                      </Box>

                      {/* Icons */}
                      <Box sx={{ textAlign: "center", mb: 0 }}>
                        <a
                          href="https://mail.google.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mr-30"
                        >
                          <img
                            src="/assets/Images/email.png"
                            alt="Email"
                            className="login-links-img w-8 h-8"
                          />
                        </a>
                        <a
                          href="https://www.facebook.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mr-4"
                        >
                          <img
                            src="/images/fb.png"
                            alt="Facebook"
                            className="login-links-img w-8 h-8 mr-30"
                          />
                        </a>
                        <a
                          href="https://www.apple.com/ios/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            src="/images/apple.png"
                            alt="Apple iOS"
                            className="login-links-img w-8 h-8"
                          />
                        </a>
                      </Box>
                      {/* Guest User Button */}
                      <Box sx={{ textAlign: "center", mt: 0.5 }}>
                        <Link
                          href="/"
                          style={{
                            textDecoration: "underline",
                            color: "#00C29B",
                          }}
                        >
                          Sign in as guest user
                        </Link>
                      </Box>

                      {/* Professional User Button */}
                      <Box sx={{ pt: { xs: 1, sm: 2 } }}>
                        <button
                          type="button"
                          className="btn borderbtn"
                          onClick={() =>
                            window.open(
                              "https://pro.pearlstreets.com/",
                              "_blank"
                            )
                          }
                        >
                          <span className="guest-user-btn font-2xl font-bold text-transparent bg-transparent hover:text-gray-800">
                            I am professional user
                          </span>
                        </button>
                      </Box>
                    </Box>
                  </form>
                )}
              </Formik>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PageLogin;
