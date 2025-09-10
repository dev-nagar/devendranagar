import React, { useEffect, useRef } from "react";
import { Button } from "@mui/material";
import Header from "@/components/layout/Header";
import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { useRouter } from "next/router";

const PaymentCompleted = () => {
  const circleRef = useRef();
  const router = useRouter();

  useEffect(() => {
    // Trigger the circle animation
    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = "0";
    }
  }, []);

  const handleClick = () => {
    router.push("/trackOrder");
  }

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/booking.css" />
      </Head>
      <Layout>
        <div className="paymentsuccess-container">
          {/* <div className="paymentsuccess-checkmark">
            <svg viewBox="0 0 52 52" width="200" height="100">
              <circle
                ref={circleRef}
                className="paymentsuccess-circle"
                cx="25"
                cy="29"
                r="25"
                fill="none"
                stroke="#00C29B"
                strokeWidth="4"
              />
              <path
                className="paymentsuccess-check"
                stroke="#00C29B"
                strokeWidth="4"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
          </div> */}
          <div className="paymentsuccess-text">
          <svg viewBox="0 0 52 52" width="200" height="100">
              <circle
                ref={circleRef}
                className="paymentsuccess-circle"
                cx="25"
                cy="29"
                r="25"
                fill="none"
                stroke="#00C29B"
                strokeWidth="4"
              />
              <path
                className="paymentsuccess-check"
                stroke="#00C29B"
                strokeWidth="4"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
            <h1 className="paymentsuccess-heading">Payment Completed</h1>
            <p className="paymentsuccess-parg">
              Your order number:
              <br /> 1144561
            </p>
          </div>
          <div
            className="col-xl-6 col-lg-6 col-md-6 col-sm-12"
            style={{ textAlign: "center" }}
          >
            <h4 style={{color:"#00C29B"}}>Thank you!</h4>
            {/* <div className="form_group_field">
              <Button
                variant="contained"
                color="primary"
                fullWidth
                type="submit"
                className="btn btn-brand-lg font-md-bold"
                style={{
                  fontSize: "20px",
                  borderRadius: "10px",
                  fontWeight: "600",
                  fontFamily: "Montserrat",
                  width: "450px",
                  textAlign: "center",
                  backgroundColor: "#00C29B",
                }}
                onClick={handleClick}
              >
                Go to orders
              </Button>
            </div> */}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default PaymentCompleted;
