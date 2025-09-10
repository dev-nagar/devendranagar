"use client";

import Link from "next/link";
import Head from "next/head";
import React, { useState, useEffect } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import PageHead from "@/components/layout/PageHead";
import { Button, CircularProgress, IconButton, InputAdornment, TextField } from "@mui/material";
import { MdEmail } from "react-icons/md";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import { resetPassword } from "@/store/auth/resetPassword/action";
import { useDispatch } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

// Validation Schema
const ResetSchema = Yup.object({
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Password must contain at least\n" +
      "One uppercase letter\n," +
      "One lowercase letter\n," +
      "One number\n," +
      "One special character"
    ),

  confirmpassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Passwords must match")
});

const ResetPassword = () => {
  const searchparam = useSearchParams();
  const userId = searchparam.get("user_id");
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);
  const dispatch = useDispatch();
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (values) => {
    setLoading(true);
  
    const payload = {
      user_id: userId,
      new_password: values.password,
    };
    dispatch(
      resetPassword(payload, (response, error) => {
        setLoading(false);
        if (response.status === true && response.statusCode === 200) {
          toast.success(response.message);
          router.push("/login");
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConPasswordVisibility = () => {
    setShowPasswords(!showPasswords);
  };

  return (
    <>
      <PageHead headTitle={"ResetPassword"} />
      <div className="">
        <section className="banner-forgot">
          <div className="row">
            <div className="forgot-image col-md-6 mobile-hide-image">
              <div className="center-forgot-image">
                <img
                  src="/images/forgot_password.png"
                  alt="Login-amico1"
                />
              </div>
            </div>
            <div className="forgot-form-container col-md-6">
              <h2 className="color-brand-1">Reset Password</h2>
              <h4 className="color_text text-center pt-20">
                Enter new password
              </h4>
              <p className="text-center pt-10 designtext">
                Your new password must be different from previously used
                password
              </p>

              <Formik
                initialValues={{
                  password: password || "",
                  confirmpassword: confirmpassword || "",
                }}
                validationSchema={ResetSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, handleChange, handleBlur, values }) => (
                  <Form className="forgot-box-width">
                    <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <TextField
                        className="login-textfield"
                        fullWidth
                        id="password"
                        name="password"
                        placeholder="Password"
                        type={showPassword ? "text" : "password"}
                        variant="outlined"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.password && Boolean(errors.password)}
                        helperText={touched.password && errors.password}
                        sx={{
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                          },
                          "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                              borderColor: "#00C29B", // Set the default border color
                              borderRadius:"10px"
                            },
                            "&:hover fieldset": {
                              borderColor: "#00C29B", // Change border color on hover
                            },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B", // Change border color when focused
                            },
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={togglePasswordVisibility}>
                                {showPassword ? (
                                  <GoEyeClosed color="#06D6A0" size={30} />
                                ) : (
                                  <GoEye color="#06D6A0" size={30} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="confirmpassword">Confirm Password</label>
                      <TextField
                        className="login-textfield"
                        fullWidth
                        id="confirmpassword"
                        name="confirmpassword"
                        placeholder="Password"
                        type={showPasswords ? "text" : "password"}
                        variant="outlined"
                        value={values.confirmpassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.confirmpassword &&
                          Boolean(errors.confirmpassword)
                        }
                        helperText={
                          touched.confirmpassword && errors.confirmpassword
                        }
                        sx={{
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                          },
                          "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                              borderColor: "#00C29B", // Set the default border color
                              borderRadius:"10px"
                            },
                            "&:hover fieldset": {
                              borderColor: "#00C29B", // Change border color on hover
                            },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B", // Change border color when focused
                            },
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={toggleConPasswordVisibility}>
                                {showPasswords ? (
                                  <GoEyeClosed color="#06D6A0" size={30} />
                                ) : (
                                  <GoEye color="#06D6A0" size={30} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </div>
                    <Button
                      variant="contained"
                      color="primary"
                      type="submit"
                      fullWidth
                      disabled={loading}
                      // onClick={handleContinue}
                      className="btn btn-brand-lg font-md-bold mt-30"
                      style={{ padding: "0px 30px", fontSize: "20px", backgroundColor: "#00C29B !important", }}
                    >
                      {loading ? (
                        <CircularProgress size={24} sx={{ color: "#fff" }} />
                      ) : (
                        "Reset"
                      )}

                    </Button>
                    {/* <button
                      className="forgot-page-forgotBtn mt-40"
                      type="submit"
                    >
                      {loading ? (
                        <CircularProgress size={24} sx={{ color: "#fff" }} />
                      ) : (
                        "Reset"
                      )}

                    </button> */}
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ResetPassword;
