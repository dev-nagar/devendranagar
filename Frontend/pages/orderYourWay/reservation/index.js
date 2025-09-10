import Link from "next/link";
import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import {
  Select,
  Checkbox,
  MenuItem,
  TextField,
  Button,
  IconButton,
  FormControl,
  FormHelperText,
  InputAdornment,
  FormControlLabel,
} from "@mui/material";
import { FaUser } from "react-icons/fa";
import PhoneInputWithFlag from "@/components/helper/PhoneInputWithFlag";
import { useRouter } from "next/router";

const ReservationSchema = Yup.object().shape({
  date: Yup.string().required("Date is required"),
  timeSlot: Yup.string().required("Time slot is required"),
  guestCount: Yup.number()
    .required("Guest count is required")
    .min(1, "Minimum guest count is 1")
    .integer("Guest count must be an integer"),
});

const reservation = ({ onNext, onBack, step, onFormDataChange, data }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for controlling dropdown visibility
  const [isManualEntry, setIsManualEntry] = useState(false);
  const router = useRouter();

  const [values, setValues] = useState({
    date: "",
    timeSlot: "",
    guestCount: "",
  });

  const handleFormSubmit = (values) => {
    
    router.push("/orderYourWay/orderDetail");
  };

  return (
    <>
      <Layout>
        <PageHead headTitle={"Reservation"} />
        {/* <div className="row"> */}
        <section className="reservation-form-container pt-80">
          <div className="col-lg-12">
            <div className="col-12 text-center">
              <h3 className="reservation-head">Reservation</h3>
            </div>
            <Formik
              initialValues={{
                date: values.date,
                timeSlot: values.timeSlot,
                guestCount: values.guestCount,
              }}
              validationSchema={ReservationSchema}
              onSubmit={handleFormSubmit}
            >
              {({ values, errors, touched, handleChange, handleBlur }) => (
                <Form>
                  <div className="box-reservation">
                    <div className="col-md-6 col-lg-6 col-sm-12 text-left pb-50">
                      <h6 className="reservation-heading">
                        Reserve Your Table
                      </h6>
                      <p className="reservation-paragraph">
                        Select a date, time slot, and number of guests to
                        reserve your table with ease.
                      </p>
                    </div>
                    <div className="row reservation-box">
                      <div className="col-lg-6 col-sm-12 col-md-6">
                        <div className="reservation-form-group col-lg-12">
                          <label
                            htmlFor="date"
                            className="labelfontsizesbt pb-2"
                          >
                            Date
                          </label>
                          <TextField
                            fullWidth
                            id="date"
                            name="date"
                            type="date"
                            value={values.date}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.date && Boolean(errors.date)}
                            helperText={touched.date && errors.date}
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                                height: "50px",
                              },
                            }}
                          />
                        </div>
                        <div className="reservation-form-group col-lg-12">
                          <label
                            htmlFor="timeSlot"
                            className="labelfontsizesbt pb-2"
                          >
                            Time Slot
                          </label>
                          <FormControl
                            fullWidth
                            error={touched.timeSlot && Boolean(errors.timeSlot)}
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                                height: "50px",
                              },
                            }}
                          >
                            <Select
                              id="timeSlot"
                              name="timeSlot"
                              value={values.timeSlot}
                              onChange={handleChange}
                              displayEmpty
                              inputProps={{
                                "aria-label": "Select Time Slot",
                              }}
                            >
                              <MenuItem value="" disabled>
                                <em>Select Time Slot</em>
                              </MenuItem>
                              <MenuItem value="12:00 PM">12:00 PM</MenuItem>
                              <MenuItem value="1:00 PM">1:00 PM</MenuItem>
                              <MenuItem value="2:00 PM">2:00 PM</MenuItem>
                            </Select>
                            <FormHelperText>
                              {touched.timeSlot && errors.timeSlot}
                            </FormHelperText>
                          </FormControl>
                        </div>
                      </div>
                      <div className="col-lg-6 col-sm-12 col-md-6">
                        <div className="reservation-form-group col-lg-12">
                          <label
                            htmlFor="guestCount"
                            className="labelfontsizesbt pb-2"
                          >
                            Guest Count
                          </label>
                          <TextField
                            fullWidth
                            id="guestCount"
                            name="guestCount"
                            type="number"
                            placeholder="Enter number of guests"
                            value={values.guestCount}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={
                              touched.guestCount && Boolean(errors.guestCount)
                            }
                            helperText={touched.guestCount && errors.guestCount}
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                                height: "50px",
                              },
                            }}
                          />
                        </div>
                        <div
                          className="col-xl-12 col-lg-12 col-md-12 col-sm-12 pt-40"
                          style={{ textAlign: "center" }}
                        >
                          <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            type="submit"
                            className="btn btn-brand-lg font-md-bold"
                            style={{
                              lineHeight: "50.51px",
                              fontSize: "20px",
                              borderRadius: "10px",
                              fontWeight: "600",
                              fontFamily: "Montserrat",
                              width: "100%",
                              height: "6vh",
                            }}
                          >
                            Confirm Reservation
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </section>
        {/* </div> */}
      </Layout>
    </>
  );
};

export default reservation;
