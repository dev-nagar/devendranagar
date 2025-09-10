import Link from "next/link";
import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "../layout/Layout";
import PageHead from "../layout/PageHead";
import {
  Select,
  MenuItem,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  FormControl,
  FormHelperText,
  Typography,
  Box,
  Grid,
  InputLabel,
} from "@mui/material";

import { FaUser } from "react-icons/fa";
import PhoneInputWithFlag from "@/components/helper/PhoneInputWithFlag";

const RegisterSchema = Yup.object({
  firstName: Yup.string().required("firstname is required"),
  lastName: Yup.string().required("lastname is required"),
  dob: Yup.string().required("dob is required"),
  gender: Yup.string().required("gender is required"),
  phone: Yup.string().required("phone nomber is required"),
  email: Yup.string().email("Invalid email format").required("Required"),
  username: Yup.string().required("username is required"),
  password: Yup.string().required("password is required"),
  rePassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords do not match")
    .required("repassword is required"),
  address: Yup.string().required("address is required"),
  identity_card: Yup.mixed().required("Identity card is required"), // Updated to handle file validation

  terms: Yup.boolean().oneOf(
    [true],
    "You must accept the terms and conditions"
  ),
});

// Styles for step indicator
const stepStyle = {
  width: "100px",
  padding: "10px",
  textAlign: "center",
  borderRadius: "5px",
  backgroundColor: "#e0e0e0",
};

const activeStepStyle = {
  ...stepStyle,
  backgroundColor: "#4caf50",
  color: "white",
};

// Styles for connector bar between steps
const barStyle = (isActive) => ({
  width: "100px",
  height: "5px",
  backgroundColor: isActive ? "#4caf50" : "#e0e0e0",
  margin: "0 5px",
});

const PageRegister = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return <Register />;
      case 2:
        return <OtpVerification />;
      case 3:
        return <SignUp />;
      default:
        return null;
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const handleFileChange = (event, setFieldValue) => {
    const file = event.target.files[0];

    if (file) {
      setUploadedFileName(file.name);
      setFieldValue("identity_card", file); // Manually set file in Formik
    }
  };

  return (
    <>
      <Layout>
        <PageHead headTitle={"Register"} />
        <section className="section">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 photoalignbackgd">
                <div style={{ textAlign: "center" }}>
                  <img
                    src="assets/imgs/page/register/signup.png"
                    alt="signup"
                  />
                </div>
              </div>
              <div className="col-lg-6 shadwbxpadd">
                <Formik
                  initialValues={{
                    firstName: "",
                    lastName: "",
                    dob: "",
                    gender: "",
                    phone: "",
                    email: "",
                    username: "",
                    password: "",
                    rePassword: "",
                    address: "",
                    identity_card: null, // Set initial as null
                    terms: false,
                  }}
                  validationSchema={RegisterSchema}
                  onSubmit={(values) => {
                  }}
                >
                  {({
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    values,
                    setFieldValue,
                  }) => (
                    <Form>
                      <div className="box-register">
                        <div className="col-md-12 col-lg-12 col-xl-12 col-sm-6 text-center">
                          <h2 className="color-brand-1 mb-15">Sign up</h2>
                        </div>
                        <br />
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            marginBottom: "20px",
                          }}
                        >
                          <div style={step === 1 ? activeStepStyle : stepStyle}>
                            Step 1
                          </div>
                          <div style={barStyle(step >= 2)} />
                          <div style={step === 2 ? activeStepStyle : stepStyle}>
                            Step 2
                          </div>
                          <div style={barStyle(step === 3)} />
                          <div style={step === 3 ? activeStepStyle : stepStyle}>
                            Step 3
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-lg-12 col-sm-6">
                            <Field
                              as={TextField}
                              fullWidth
                              id="firstName"
                              name="firstName"
                              label=" Enter Firstname"
                              variant="outlined"
                              value={values.firstName}
                              onChange={handleChange}
                              error={
                                touched.firstName && Boolean(errors.firstName)
                              }
                              helperText={touched.firstName && errors.firstName}
                              className="form-control password-input mb-25"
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
                          <div className="col-lg-12 col-sm-6">
                            <Field
                              as={TextField}
                              fullWidth
                              id="lastName"
                              name="lastName"
                              label=" Enter Lastname"
                              variant="outlined"
                              value={values.lastName}
                              onChange={handleChange}
                              error={
                                touched.lastName && Boolean(errors.lastName)
                              }
                              helperText={touched.lastName && errors.lastName}
                              className="form-control password-input mb-25"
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
                          <div className="col-lg-12 col-sm-6 mb-25">
                            <Field name="address">
                              {({ field }) => (
                                <FormControl
                                  fullWidth
                                  error={
                                    touched.address && Boolean(errors.address)
                                  }
                                >
                                  <Select
                                    {...field}
                                    displayEmpty
                                    className="form-control password-input"
                                    inputProps={{
                                      "aria-label": "Select address",
                                    }}
                                  >
                                    <MenuItem value="" disabled>
                                      <em>Select address</em>
                                    </MenuItem>
                                    <MenuItem value="Address 1">
                                      Address 1
                                    </MenuItem>
                                    <MenuItem value="Address 2">
                                      Address 2
                                    </MenuItem>
                                    <MenuItem value="Address 2">
                                      Address 3
                                    </MenuItem>
                                  </Select>
                                  <FormHelperText>
                                    {touched.address && errors.address}
                                  </FormHelperText>
                                </FormControl>
                              )}
                            </Field>
                          </div>
                          <div className="col-lg-12 col-sm-6 mb-25">
                            <Field name="address">
                              {({ field }) => (
                                <FormControl
                                  fullWidth
                                  error={
                                    touched.address && Boolean(errors.address)
                                  }
                                >
                                  <Select
                                    {...field}
                                    displayEmpty
                                    className="form-control password-input"
                                    inputProps={{
                                      "aria-label": "Select address",
                                    }}
                                  >
                                    <MenuItem value="" disabled>
                                      <em>Address line #2</em>
                                    </MenuItem>
                                    <MenuItem value="Address 1">
                                      Address 1
                                    </MenuItem>
                                    <MenuItem value="Address 2">
                                      Address 2
                                    </MenuItem>
                                    <MenuItem value="Address 2">
                                      Address 3
                                    </MenuItem>
                                  </Select>
                                  <FormHelperText>
                                    {touched.address && errors.address}
                                  </FormHelperText>
                                </FormControl>
                              )}
                            </Field>
                          </div>
                          <div
                            className="col-lg-12"
                            style={{ paddingBottom: "25px" }}
                          >
                            <PhoneInputWithFlag
                              values={values}
                              handleChange={handleChange}
                              touched={touched}
                              errors={errors}
                              className="form-control password-input mb-25"
                            />
                          </div>
                          <div className="col-lg-12 mt-15">
                            <FormControlLabel
                              control={
                                <Field
                                  as={Checkbox}
                                  name="terms"
                                  color="primary"
                                  checked={values.terms}
                                />
                              }
                              label="General terms of use & General terms of sale "
                            />
                            <FormControlLabel
                              control={
                                <Field
                                  as={Checkbox}
                                  name="updates"
                                  color="primary"
                                  checked={values.updates}
                                />
                              }
                              label="My marketing preferences"
                            />
                          </div>
                        </div>
                        <div className="row align-items-center mt-30">
                          <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6">
                            <div className="form-group">
                              <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                type="submit"
                                className="btn btn-brand-lg font-md-bold"
                              >
                                Next
                              </Button>
                            </div>
                          </div>
                        </div>
                        <br />
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 centertext">
                          <Link
                            className="d-inline-block align-middle color-success ml-3"
                            href="/login"
                          >
                            Previous{" "}
                          </Link>
                        </div>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
          <style jsx>{`
                    .react-tel-input{
                        margin-bottom: 25px !important;
                     }
                    .dzu-dropzone {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 100%;
                    min-height: 120px;
                    margin: 0 auto;
                    position: relative;
                    box-sizing: border-box;
                    transition: all 0.15s linear;
                    border: 2px solid #cfcfcfc7;
                    
                    border-radius: 10px;
                }

                .dzu-inputLabel {
                    display: contents;
                    justify-content: center;
                    align-items: center;
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    font-family: "Montserrat;
                    font-size: 16px;
                    font-weight: 400;
                    color: #212529;
                    cursor: pointer;
                }

                    .centertext{
                            text-align: center;
                    }
                    .photoalignbackgd {
                        height: auto;   
                        width: 50%;
                        background-color: #00C29B;
                        z-index: 1;
                        position: relative;
                        left: 0;
                        top: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }
                    .shadwbxpadd{
                        box-shadow: rgba(64, 64, 64, 0.1) 0px 0px 8px;
                        padding: 0px 0px 67px 61px;
                        height: auto;
                    }
                    `}</style>
        </section>
      </Layout>
    </>
  );
};

export default PageRegister;
