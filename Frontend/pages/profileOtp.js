"use client";

import Link from "next/link";
import Head from "next/head";
import React, { useState, useEffect, useRef } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import PageHead from "@/components/layout/PageHead";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import { MdEmail } from "react-icons/md";
import { useRouter, useSearchParams } from "next/navigation";
import { profileOtpVerify } from "@/store/auth/profileOtpVerification/action";
import { resendOtp } from "@/store/auth/profileOtpResend/action";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import Layout from "@/components/layout/Layout";

// Validation Schema
const OtpSchema = Yup.object({
  otp: Yup.string()
    .length(4, "OTP must be exactly 4 digits")
    .matches(/^\d+$/, "OTP must contain only numbers")
    .required("OTP is required"),
});

const profileOtp = ({ length = 4, handleComplete, touched, errors }) => {
  const router = useRouter();
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputs = useRef([]);
  const searchparams = useSearchParams();
  const queryEmail = searchparams.get("email");
  const queryPhone = searchparams.get("phone");
  const dispatch = useDispatch();

  const handleChange = (e, index) => {
    const { value } = e.target;

    if (value.match(/^\d$/)) {
      // Handle valid input
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < length - 1) {
        inputs.current[index + 1].focus();
      } else if (handleComplete) {
        handleComplete(newOtp.join(""));
      }
    } else if (value === "") {
      // Handle clearing input on backspace
      const newOtp = [...otp];
      newOtp[index] = ""; // Clear the current input
      setOtp(newOtp);

      if (index > 0) {
        inputs.current[index - 1].focus(); // Move focus to the previous input
      }
    }
  };

  const handleVerify = async () => {

    const payload = {
      email: queryEmail || queryPhone,
      otp: otp.join(""),
      verificationType: queryEmail ? "email" : "phone", // Fixed condition
    };
    dispatch(
      profileOtpVerify(payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          router.push("/UserProfile");
        } else {
          toast.error(error.message);
        }
      })
    );
  };

  const handleClick = (event) => {
    event.preventDefault();
    const payload = {
      email: queryEmail || queryPhone,
    };
    dispatch(
      resendOtp(payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
        } else {
          toast.error(error.message);
        }
      })
    );
  };

  return (
    <>
    <Layout>
      <PageHead headTitle={"emailVerification"} />
      <div className="">
        <section className="banner-forgot">
          <div className="row">
            <div className="forgot-image col-md-6">
              <div className="center-forgot-image">
                <img
                  src="/images/email_verification.png"
                  alt="Login-amico1"
                />
              </div>
            </div>
            <div className="forgot-form-container col-md-6">
              <h2 className="color-brand-1">Enter Verification Code</h2>
              \              <p className="text-center pt-10 pb-0 designtext">
                We've sent a 6 digit code to your
              </p>
              <h4 className="text-center pb-30"> {queryEmail || queryPhone}</h4>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", justifyContent: "center" }}>
                  {otp.map((_, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength="1"
                      value={otp[index]}
                      onChange={(e) => handleChange(e, index)}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace" && otp[index] === "") {
                          if (index > 0) {
                            inputs.current[index - 1].focus();
                          }
                        }
                      }}
                      ref={(el) => (inputs.current[index] = el)}
                      style={{
                        width: "50px",
                        height: "54px",
                        margin: "0px 7px 0px 0px",
                        textAlign: "center",
                        fontSize: "18px",
                        border: "1px solid #00C29B",
                        borderRadius: "10px",
                      }}
                    />
                  ))}
                </div>
                {touched && errors && (
                  <div style={{ color: "red", marginTop: "10px" }}>
                    {errors}
                  </div>
                )}
              </div>
              <div className="text-center pt-0">
                <span className="color-grey-500 font-sm">
                  Didn’t get a code?
                </span>
                <Link
                  className="login-signup-btn"
                  href="#"
                  style={{ paddingLeft: "10px", cursor: "pointer" }}
                  onClick={handleClick}
                >
                  Resend
                </Link>
              </div>
              <div className="widthbtn col-md-12">
                <button
                  className="forgot-page-forgotBtn mt-40"
                  type="submit"
                  onClick={handleVerify}
                  style={{ width: "350px" }}
                >
                  Verif
                </button>
              </div>
              <div className="widthbtn col-md-12">
                <button
                  className="forgot-page-forgotBtn mt-10"
                  type="submit"
                  style={{
                    width: "350px",
                    backgroundColor: "white",
                    border: "0.95px solid #00C29B",
                    color: "black",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
      </Layout>
    </>
  );
};

export default profileOtp;
