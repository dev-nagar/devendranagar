import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import { Button } from "@mui/material";
import OTPInput from "@/components/stepper/OTPInput";
const OtpSchema = Yup.object({
  // otp: Yup.string()
  //   .length(5, "OTP must be exactly 5 digits")
  //   .matches(/^\d+$/, "OTP must only contain numbers")
  //   .required("OTP is required"),
});
const dotStyle = {
  width: "10px",
  height: "10px",
  borderRadius: "50%",
  backgroundColor: "#D9D9D9",
  marginTop: "-3px",
};

const activeDotStyle = {
  ...dotStyle,
  backgroundColor: "#00C29B",
};
const lineStyle = (isActive) => ({
  width: "210px",
  height: "3px",
  backgroundColor: isActive ? "#00C29B" : "#D9D9D9",
});
const OtpVerificatio = ({ onNext, onBack, step, onFormDataChange, data }) => {
  const [initialOtp, setInitialOtp] = useState("");

  // useEffect(() => {
  //   const savedOtp = localStorage.getItem("otp");
  //   if (savedOtp) {
  //     setInitialOtp(savedOtp);
  //   }
  // }, []);

  return (
    <>
      <Layout>
        <PageHead headTitle={"OtpVarification"} />
        <div className="row">
          <section className="banner-otp">
            <div className=" otp-image">
              <img src="assets/imgs/page/register/signup.png" alt="signup" />
            </div>
            <div className=" otp-form-container">
              <h3 className="text-center pb-20" style={{ textAlign: "center" }}>
                Sign up
              </h3>
              <Formik
                initialValues={{
                  otp: initialOtp || "", // Pre-fill OTP if available
                }}
                // validationSchema={OtpSchema}
                onSubmit={(values) => {
                 
                  // localStorage.setItem("otp", values.otp);

                  // onFormDataChange({ otp: values.otp });
                  // localStorage.setItem("otp", values.otp);
                  onNext(); // Proceed to the next step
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
                  <Form className="paddingotpform">
                    <div className="" style={{}}>
                      <div className="col-md-12 col-lg-12 col-xl-12 col-sm-6 text-center">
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
                              style={{
                                ...dotStyle,
                                backgroundColor: "#00C29B",
                              }}
                            />
                            <div style={lineStyle(true)} />

                            <div
                              style={{
                                ...dotStyle,
                                backgroundColor: "#00C29B",
                              }}
                            />
                            <div style={lineStyle(false)} />

                            <div style={dotStyle} />
                          </React.Fragment>
                        </div>
                        <div className="col-md-12 col-lg-12 col-xl-12 col-sm-6 displaypbarflx">
                          <p className="text-left">Authentication</p>
                          <span className="text-right">Personal Details</span>
                          <span className="text-right">Contact Details</span>
                        </div>
                        <h2 className="fontweigtsiz" style={{}}>
                          OTP Verification
                        </h2>
                        <h6 className="pt-20 pb-10 optfieldlabel">
                          Enter the verification code{" "}
                        </h6>
                      </div>
                      <br />
                      <OTPInput
                        length={5}
                        handleComplete={(otp) => setFieldValue("otp", otp)}
                        touched={touched.otp}
                        errors={errors.otp}
                      />

                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 centertext pt-30">
                        <span className="d-inline-block align-middle font-sm color-grey-500">
                          Didn't you receive any code?
                        </span>
                        <Link
                          className="d-inline-block align-middle color-success ml-3"
                          href=""
                          style={{
                            fontSize: "27px",
                            borderBottom: "2px solid",
                          }}
                        >
                          {" "}
                          Resend
                        </Link>
                      </div>
                      <br />
                      <div className="row align-items-center pt-70">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 text-center">
                          <div className="form-group">
                            <Button
                              variant="contained"
                              color="primary"
                              fullWidth
                              type="submit"
                              className="btn btn-brand-lg transform-none"
                              style={{
                                width: "50%",
                                fontSize: "31px",
                                textTransform: "none",
                                fontFamily: "Montserrat",
                                borderRadius: "10px",
                              }}
                            >
                              Submit
                            </Button>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 text-center mt-10"></div>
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

export default OtpVerificatio;
