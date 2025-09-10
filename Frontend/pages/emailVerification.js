"use client";

import Link from "next/link";
import Head from "next/head";
import React, { useState, useEffect, useRef } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import PageHead from "@/components/layout/PageHead";
import { Button, CircularProgress, IconButton, InputAdornment, TextField } from "@mui/material";
import { MdEmail } from "react-icons/md";
import { otpVerify } from "@/store/auth/otpVerification/action";
import { useDispatch, useSelector } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

// Validation Schema
const ForgotSchema = Yup.object({
  otp: Yup.string()
    .length(4, "OTP must be exactly 4 digits") // Adjusted for 4 digits
    .matches(/^\d+$/, "OTP must only contain numbers")
    .required("OTP is required"),
});
const EmailVerification = ({ length = 4, handleComplete, touched, errors }) => {
  const searchparam = useSearchParams();
  const queryEmail = searchparam.get("email");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const router = useRouter();
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputs = useRef([]);
  const [response, setResponse] = useState(null);
  const dispatch = useDispatch();
  const [isResending, setIsResending] = useState(false);
  const [resendError, setResendError] = useState(null);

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

  const handleVerifyOtp = () => {
    setLoading(true);
    const otpCode = otp.join("");
    if (otpCode.length !== length) {
      toast.error("Please enter a valid OTP");
      setLoading(false);
      return;
    }
    const payload = {
      otp: otpCode,
      email: queryEmail, // Correct key assignment
    };
    dispatch(
      otpVerify(payload, (response, error) => {
        setLoading(false);
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          router.push(
            `/resetPassword?user_id=${encodeURIComponent(response.user_id)}`
          );
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  const handleResendOtp = (event) => {
    event.preventDefault();
    setIsResending(true);
    setResendError(null);

    // Call the API to resend OTP
    fetch("https://api.pealrstreet.com/api/v1/users/resend-otp/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: queryEmail }), // Pass the email for OTP resend
    })
      .then((response) => response.json())
      .then((data) => {
        setIsResending(false);
        if (data.status === true) {
          toast.success("OTP has been resent to your email.");
        } else {
          toast.error("Failed to resend OTP. Please try again.");
        }
      })
      .catch((error) => {
        setIsResending(false);
        toast.error("Something went wrong. Please try again later.");
      });
  };

  return (
    <>
      <PageHead headTitle={"emailVerification"} />
      <div className="">
        <section className="banner-forgot">
          <div className="row">
            <div className="forgot-image col-md-6 mobile-hide-image">
              <div className="center-forgot-image">
                <img
                  src="/images/email_verification.png"
                  alt="Login-amico1"
                />
              </div>
            </div>
            <div className="forgot-form-container col-md-6">
              <h2 className="color-brand-1">Email Verification</h2>
              <h4 className="color_text text-center pt-20">Get Your Code</h4>
              <p className="text-center pt-10 designtext">
                Please enter the 4 digit code that send to your email address
              </p>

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
              <div className="text-center pt-40">
                <span className="color-grey-500 font-sm">
                  If you don’t receive code!
                </span>
                <Link
                  className="login-signup-btn"
                  href="#"
                  style={{ paddingLeft: "10px", textDecoration: "underline" }}
                  onClick={handleResendOtp}
                >
                  Resend
                </Link>
              </div>
              <div className="widthbtn col-md-12">

                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  disabled={loading}
                  // type="submit"
                  onClick={handleVerifyOtp}
                  className="btn btn-brand-lg font-md-bold mt-30"
                  style={{ padding: "0px 30px", fontSize: "20px", boxShadow: "none", width: "400px",textTransform:"none" }}
                >
                  {loading ? (
                    <CircularProgress size={24} sx={{ color: "#fff" }} />
                  ) : (
                    "Verify and Proceed"
                  )}
                </Button>
                {/* <button
                  className="forgot-page-forgotBtn mt-40"
                  onClick={handleVerifyOtp}
                  style={{ width: "300px" }}
                >
                  {loading ? (
                    <CircularProgress size={24} sx={{ color: "#fff" }} />
                  ) : (
                    "Verify and Proceed"
                  )}

                </button> */}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default EmailVerification;
