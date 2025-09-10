import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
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
} from "@mui/material";
import { FaUser } from "react-icons/fa";

const RegisterSchema = Yup.object({
  userName: Yup.string().required("Username is required"),
  dob: Yup.string().required("Date of birth is required"),
  gender: Yup.string().required("Gender is required"),
  term_condition: Yup.boolean().oneOf(
    [true],
    "You must accept the terms and conditions"
  ),
  marketing_Reference: Yup.boolean().oneOf(
    [true],
    "You must accept the marketing preferences"
  ),
});

const activeDotStyle = {
  width: "10px",
  height: "10px",
  borderRadius: "50%",
  backgroundColor: "#00C29B",
  marginTop: "-3px",
};

const dotStyle = {
  ...activeDotStyle,
  backgroundColor: "#D9D9D9",
};

const lineStyle = (isActive) => ({
  width: "210px",
  height: "3px",
  backgroundColor: isActive ? "#00C29B" : "#D9D9D9",
});

const SignUp = ({ onFormDataChange, onSubmit, data, onBack }) => {
  const [step, setStep] = useState(0); // Tracks current step
  const [initialValues, setInitialValues] = useState({
    userName: "",
    dob: "",
    gender: "",
    // term_condition: false,
    // marketing_Reference: false,
  });

  useEffect(() => {
    const savedValues = localStorage.getItem("signupFormData");
    if (savedValues) {
      setInitialValues(JSON.parse(savedValues));
    }
  }, []);

  // const onSubmit = (values) => {
  //   onFormDataChange(values);
  //   onNext();
  // };

  return (
    <>
      <Layout>
        <PageHead headTitle={"Signup"} />
        <div className="row">
          <section className="banner-signup">
            <div className="col-lg-6 signup-image">
              <div style={{ textAlign: "center" }}>
                <img src="assets/imgs/page/register/signup.png" alt="signup" />
              </div>
            </div>
            <div className="col-lg-6 signup-form-container">
              <Formik
                initialValues={{
                  dob: data?.dob || "",
                  gender: data?.gender || "",
                  userName: "",
                  // dob: "",
                  // gender: "",
                  // term_condition: false,
                  // marketing_Reference: false,
                }}
                validationSchema={RegisterSchema}
                // enableReinitialize
                // onSubmit={onSubmit}
                onSubmit={(values, { setSubmitting }) => {
                  // localStorage.setItem(
                  //   "signupFormData",
                  //   JSON.stringify(values)
                  // );
                  onSubmit();
                  
                  onFormDataChange(values); // Send data to the parent
                  setSubmitting(false);
                }}
              >
                {({
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  values,
                  setFieldValue,
                  isSubmitting,
                  isValid,
                }) => (
                  <Form className="paddingsignup">
                    <div className="">
                      <div className="col-md-12 col-lg-12 col-xl-12 col-sm-6 text-center">
                        <h3 className="color-brand-1 pb-10">Sign up</h3>
                      </div>
                      <br />
                      <div
                        className="pt-30"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          marginBottom: "7px",
                        }}
                      >
                        <React.Fragment>
                          <div
                            style={{ ...dotStyle, backgroundColor: "#00C29B" }}
                          />
                          <div style={lineStyle(true)} />

                          <div
                            style={{ ...dotStyle, backgroundColor: "#00C29B" }}
                          />

                          <div />
                          <div style={lineStyle(true)} />

                          <div
                            style={{ ...dotStyle, backgroundColor: "#00C29B" }}
                          />
                        </React.Fragment>
                      </div>
                      <div className="col-md-12 col-lg-12 col-xl-12 col-sm-6 displaypbarflx">
                        <p className="text-left">Authentication</p>
                        <span className="text-right">Personal Details</span>
                        <span className="text-right">Contact Details</span>
                      </div>

                      <div className="row mt-30">
                        <div className="form-group col-lg-12 col-sm-6">
                          <label htmlFor="userName" className="">
                            userName
                          </label>
                          <TextField
                            fullWidth
                            id="userName"
                            name="userName"
                            variant="outlined"
                            placeholder="@userName"
                            value={values.userName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.userName && Boolean(errors.userName)}
                            helperText={touched.userName && errors.userName}
                            className="signup-textfield"
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                                height: "50px",
                                "& fieldset": {
                                  borderColor: "#00C29B", // Set the default border color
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
                                  <IconButton>
                                    <FaUser color="#06D6A0" />
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                          />
                        </div>
                        <div className="form-group col-lg-12 col-sm-6">
                          <label htmlFor="DOB" className="">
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
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                                height: "50px",
                                "& fieldset": { borderColor: "#00C29B" },
                                "&:hover fieldset": { borderColor: "#00C29B" },
                                "&.Mui-focused fieldset": {
                                  borderColor: "#00C29B",
                                },
                              },
                            }}
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton>
                                    <img
                                      id="dob"
                                      name="dob"
                                      src="/assets/icons/image_calender.png"
                                      alt="Calendar Icon"
                                      style={{ width: 24, height: 24 }}
                                    />
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                          />
                        </div>
                        <div className="form-group col-lg-12 col-sm-6">
                          <label htmlFor="gender" className="">
                            Gender
                          </label>
                          <FormControl
                            fullWidth
                            error={touched.gender && Boolean(errors.gender)}
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                                height: "50px",
                                "& fieldset": { borderColor: "#00C29B" },
                                "&:hover fieldset": { borderColor: "#00C29B" },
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
                              displayEmpty
                              inputProps={{ "aria-label": "Select Gender" }}
                            >
                              <MenuItem value="" disabled>
                                <em>Select Gender</em>
                              </MenuItem>
                              <MenuItem value="male">Male</MenuItem>
                              <MenuItem value="female">Female</MenuItem>
                              <MenuItem value="other">Other</MenuItem>
                            </Select>
                            <FormHelperText>
                              {touched.gender && errors.gender}
                            </FormHelperText>
                          </FormControl>
                        </div>
                        {/* <div className="form-group col-lg-12">
                          <FormControlLabel
                            style={{
                              color: "#00C29B",
                              fontFamily: "Montserrat",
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
                          <FormControlLabel
                            style={{
                              color: "#00C29B",
                              fontFamily: "Montserrat",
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
                        </div> */}
                      </div>
                      <div className="row align-items-center mt-30">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 text-center">
                          <div className="form-group">
                            {/* <Link
                              className="align-middle color-white"
                              href="/language"
                            > */}
                            <Button
                              variant="contained"
                              color="primary"
                              fullWidth
                              type="submit"
                              className="btn btn-brand-lg font-md-bold text-none"
                              style={{
                                width: "70%",
                                fontSize: "27px",
                                fontFamily: "Montserrat",
                              }}
                              disabled={!isValid || isSubmitting} // Disable if the form is invalid
                            >
                              Sign up
                            </Button>
                            {/* </Link> */}
                          </div>
                        </div>
                      </div>
                      <br />
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

export default SignUp;
