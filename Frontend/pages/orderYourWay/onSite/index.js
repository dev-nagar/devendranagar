"use client";

import React from "react";
import Layout from "@/components/layout/Layout";
import { Field, Form, Formik } from "formik";
import { Checkbox } from "@mui/material";
import { Height } from "@mui/icons-material";
import { useRouter } from "next/router";

const OnSite = () => {
  const router = useRouter();

  const handleReservationClick = () => {
    router.push("/orderYourWay/reservation"); // Redirect to the reservation page
  };

  return (
    <>
      <Formik
        initialValues={{
          inEstablishment: false, // Checkbox for "I'm in the Establishment"
          anticipateMeal: false, // Checkbox for "I Anticipate My Meal"
        }}
        onSubmit={(values) => {
          // console.log(values);
        }}
      >
        {({ values, handleChange }) => (
          <Layout>
            <div className="onsite-container mt-50">
              <h1 className="onsite-title">On-Site</h1>
              <div
                className="onsite-card mt-50"
                onClick={handleReservationClick} // Add the click handler
                style={{ cursor: "pointer" }}
              >
                <span className="onsite-text">Reservation</span>
                <span className="onsite-arrow">&rarr;</span>
              </div>
              <div className="onsite-option">
                <div className="onsite-option-text">
                  <h3 className="onsite-option-title">
                    I'm in the Establishment
                  </h3>
                  <p className="onsite-option-description">
                    Order seamlessly while at the restaurant. Select a table and
                    pay instantly.
                  </p>
                </div>
                {/* <input type="checkbox" className="onsite-checkbox" /> */}
                <Field
                  as={Checkbox}
                  name="inEstablishment"
                  //   className="onsite-checkbox"
                  checked={values.inEstablishment}
                  onChange={handleChange}
                  color="#00C29B"
                  style={{ color: "#00C29B" }}
                />
              </div>
              <div className="onsite-option">
                <div className="onsite-option-text">
                  <h3 className="onsite-option-title">I Anticipate My Meal</h3>
                  <p className="onsite-option-description">
                    Pre-order your meal and reserve your table in advance.
                  </p>
                </div>
                {/* <input type="checkbox" className="onsite-checkbox" /> */}
                <Field
                  as={Checkbox}
                  name="anticipateMeal"
                  //   className="onsite-checkbox"
                  checked={values.anticipateMeal}
                  onChange={handleChange}
                  color="#00C29B"
                  style={{ color: "#00C29B" }}
                />
              </div>
            </div>
          </Layout>
        )}
      </Formik>
    </>
  );
};

export default OnSite;
