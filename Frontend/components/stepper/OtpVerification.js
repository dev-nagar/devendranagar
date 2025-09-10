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
} from "@mui/material";
import OTPInput from "@/components/stepper/OTPInput";

const RegisterSchema = Yup.object({
  otp: Yup.string().required("otp is required"),
});
const otpVerification = ({ length = 5, handleComplete }) => {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const { value } = e.target;

    if (value.match(/^\d$/)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < length - 1) {
        inputs.current[index + 1].focus();
      } else if (handleComplete) {
        handleComplete(newOtp.join(""));
      }
    }

    if (value === "" && index > 0) {
      inputs.current[index - 1].focus();
    }
  };
  return (
    <>
      <Layout>
        <PageHead headTitle={"OtpVarification"} />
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
                    otp: "",
                  }}
                  validationSchema={RegisterSchema}
                  onSubmit={(values) => { }}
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
                          <h2
                            className="color-brand-1 mb-15"
                            style={{ fontSize: "28px" }}
                          >
                            OTP Verification
                          </h2>
                          <h6 className="mt-30">
                            Enter the verification code{" "}
                          </h6>
                        </div>
                        <br />

                        <div
                          style={{ display: "flex", justifyContent: "center" }}
                        >
                          {otp.map((_, index) => (
                            <input
                              key={index}
                              type="text"
                              maxLength="1"
                              value={otp[index]}
                              onChange={(e) => handleChange(e, index)}
                              ref={(el) => (inputs.current[index] = el)}
                              style={{
                                width: "40px",
                                height: "40px",
                                margin: "0 5px",
                                textAlign: "center",
                                fontSize: "18px",
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                              }}
                            />
                          ))}
                        </div>
                        <ErrorMessage
                          name="otp"
                          component="div"
                          className="error-message"
                        />

                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 centertext">
                          <span className="d-inline-block align-middle font-sm color-grey-500">
                            Didn't you receive any code?
                          </span>
                          <Link
                            className="d-inline-block align-middle color-success ml-3"
                            href=""
                          >
                            {" "}
                            Resend
                          </Link>
                        </div>
                        <br />
                        <div className="row align-items-center mt-30">
                          <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 text-center">
                            <div className="form-group">
                              <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                type="submit"
                                className="btn btn-brand-lg font-md-bold widthbtn"
                                style={{ width: "50%" }}
                              >
                                Next
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-6 text-center mt-10">
                          <Link
                            className="d-inline-block align-middle color-success ml-3"
                            href="/"
                          >
                            {" "}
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

export default otpVerification;
