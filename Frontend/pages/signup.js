import Link from "next/link";
import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "../components/layout/Layout";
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
import { ProgressBar } from "react-bootstrap";

const RegisterSchema = Yup.object({
  username: Yup.string().required("username is required"),
  dob: Yup.string().required("dob is required"),
  gender: Yup.string().required("gender is required"),

  terms: Yup.boolean().oneOf(
    [true],
    "You must accept the terms and conditions"
  ),
});
const SignUp = () => {
  const now = 60;

  return (
    <>
      <Layout>
        <PageHead headTitle={"Signup"} />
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
                    username: "",
                    dob: "",
                    gender: "",

                    terms: false,
                    // updates: false,
                  }}
                  validationSchema={RegisterSchema}
                  onSubmit={(values) => {
                    // console.log(values);
                  }}
                  // initialValues={{ username: '', password: '', rememberMe: true }}
                  // validationSchema={RegisterSchema}
                  // onSubmit={(values) => {

                  //     console.log(values);
                  // }}
                >
                  {/* {({ errors, touched }) => ( */}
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
                        <ProgressBar now={now} label={`${now}%`} />
                        <div className="col-md-12 col-lg-12 col-xl-12 col-sm-6 displaypbarflx">
                          <p className="text-left">Personal Details</p>
                          <span className="text-right">Contact Details</span>
                          {/* <p className='text-right'>Contact Details</p> */}
                        </div>

                        <div className="row mt-30">
                          <div className="col-lg-12 col-sm-6">
                            <Field
                              as={TextField}
                              fullWidth
                              id="username"
                              name="username"
                              label="@username"
                              variant="outlined"
                              value={values.username}
                              onChange={handleChange}
                              error={
                                touched.username && Boolean(errors.username)
                              }
                              helperText={touched.username && errors.username}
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
                              id="dob"
                              name="dob"
                              variant="outlined"
                              type="date"
                              value={values.dob}
                              onChange={handleChange}
                              error={touched.dob && Boolean(errors.dob)}
                              helperText={touched.dob && errors.dob}
                              className="form-control password-input mb-25"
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
                          <div
                            className="col-lg-12 col-sm-6"
                            style={{ paddingBottom: "" }}
                          >
                            <Field name="gender">
                              {({ field }) => (
                                <FormControl
                                  fullWidth
                                  error={
                                    touched.gender && Boolean(errors.gender)
                                  }
                                >
                                  <Select
                                    {...field}
                                    displayEmpty
                                    inputProps={{
                                      "aria-label": "Select Gender",
                                    }}
                                    endAdornment={
                                      <InputAdornment position="end">
                                        <IconButton edge="end" disableRipple>
                                          <img
                                            src="/assets/icons/image_gender.png"
                                            alt="Gender Icon"
                                            style={{ width: 24, height: 24 }}
                                          />
                                        </IconButton>
                                      </InputAdornment>
                                    }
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
                              )}
                            </Field>
                          </div>
                          <div className="col-lg-12 mt-15">
                            <FormControlLabel
                              control={
                                <Field
                                  as={Checkbox}
                                  name="terms"
                                  color="primary"
                                  checked={values.terms}
                                  // onChange={handleChange}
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
                                  // onChange={handleChange}
                                />
                              }
                              label="My marketing preferences"
                            />
                          </div>
                        </div>
                        <div className="row align-items-center mt-30">
                          <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 text-center">
                            <div className="form-group">
                              <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                type="submit"
                                className="btn btn-brand-lg font-md-bold"
                                style={{ width: "50%" }}
                              >
                                Sign up now
                              </Button>
                            </div>
                          </div>
                        </div>
                        <br />
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 centertext">
                          <Link
                            className="d-inline-block align-middle color-success ml-3"
                            href="/"
                          >
                            previous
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
                    .displaypbarflx{
                        display: inline-flex;
                        justify-content: space-between;
                    }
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
                        height: 100vh;   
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
                        height: 100vh;
                    }
                    `}</style>
        </section>
      </Layout>
    </>
  );
};

export default SignUp;
