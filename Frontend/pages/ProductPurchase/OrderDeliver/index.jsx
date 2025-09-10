import React from "react";
import Layout from "@/components/layout/Layout";
import {
  Card,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  IconButton,
} from "@mui/material";
import {
  FaTruck,
  FaCreditCard,
  FaPaypal,
  FaWallet,
  FaMoneyBill,
} from "react-icons/fa";
import { MdEdit } from "react-icons/md";

const OrderDeliver = () => {
  return (
    <Layout>
      <section className="section">
        <div className="">
          <div className="row">
            <div
              className="col-lg-12 mx-auto"
              style={{ padding: "25px 25px 20px 35px" }}
            >
              <Card
                className="p-4"
                style={{
                  borderRadius: "8px",
                  boxShadow: "none",
                  marginTop: "30px",
                  background: "#D9D9D930",
                }}
              >
                <div className="row" style={{}}>
                  <div className="imagebox col-md-3 col-sm-3">
                    <img
                      src="/images/cosco_football.png"
                      alt="Cosco Football"
                      style={{
                        width: "150px",
                        height: "150px",
                        marginTop: "55px",
                      }}
                    />
                  </div>
                  <div className="col-md-8 col-sm-8 flex-grow-1">
                    <Typography variant="h6" className="mb-3">
                      Delivery to <FaTruck />
                    </Typography>
                    <FormControl component="fieldset" className="mb-3">
                      <RadioGroup
                        aria-label="delivery location"
                        defaultValue="home"
                        name="delivery-location"
                        className=""
                      >
                        <div className="d-flex">
                          <div className="addressbox">
                            <FormControlLabel
                              value="home"
                              control={<Radio />}
                              label="Home"
                            />
                            <IconButton size="small">
                              <MdEdit />
                            </IconButton>
                            <br />
                            <div className="row">
                              <Typography variant="body2" color="textSecondary">
                                13 Rue Affort 75012, ABS Road, Paris
                              </Typography>
                              {/* <IconButton size="small">
                                <MdEdit />
                              </IconButton> */}
                            </div>
                          </div>
                          <div className="addressbox">
                            <FormControlLabel
                              value="office"
                              control={<Radio />}
                              label="Office"
                            />
                            <IconButton size="small">
                              <MdEdit />
                            </IconButton>
                            <Typography variant="body2" color="textSecondary">
                              13 Rue Affort 75012, ABS Road, Paris
                            </Typography>
                            {/* <IconButton size="small">
                              <MdEdit />
                            </IconButton> */}
                          </div>
                        </div>
                      </RadioGroup>
                    </FormControl>

                    <Typography variant="h6" className="mt-1 mb-3">
                      Payment Method
                    </Typography>
                    <div className="Paymentbox">
                      <FormControl component="fieldset">
                        <RadioGroup
                          aria-label="payment method"
                          defaultValue="creditCard"
                          name="payment-method"
                          className="d-flex flex-column"
                        >
                          <FormControlLabel
                            value="creditCard"
                            control={<Radio />}
                            label={
                              <div className="d-flex align-items-center">
                                <FaCreditCard style={{ marginRight: "8px" }} />{" "}
                                Credit Card
                              </div>
                            }
                          />
                          <FormControlLabel
                            value="paypal"
                            control={<Radio />}
                            label={
                              <div className="d-flex align-items-center">
                                <FaPaypal style={{ marginRight: "8px" }} />{" "}
                                Paypal
                              </div>
                            }
                          />
                          <FormControlLabel
                            value="wallet"
                            control={<Radio />}
                            label={
                              <div className="d-flex align-items-center">
                                <FaWallet style={{ marginRight: "8px" }} />{" "}
                                Wallets
                              </div>
                            }
                          />
                          <FormControlLabel
                            value="cashOnDelivery"
                            control={<Radio />}
                            label={
                              <div className="d-flex align-items-center">
                                <FaMoneyBill style={{ marginRight: "8px" }} />{" "}
                                Cash On Delivery
                              </div>
                            }
                          />
                        </RadioGroup>
                      </FormControl>
                    </div>
                    <div className="row boxbtn">
                      <Button
                        variant="contained"
                        color=""
                        fullWidth
                        className="mt-50 "
                        style={{
                          width: "250px",
                          height: "50px",
                          gap: "0px",
                          borderRadius: "5px",
                          border: "1px",
                          opacity: "0px",
                          background: "#000000",
                          border: "1px solid #00000033",
                          fontSize: "22px",
                          fontWeight: "500",
                          lineHeight: "36.57px",
                          textAlign: "center",
                          color: "#FFFFFF",
                          textTransform: "none",
                        }}
                      >
                        Place Order
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .boxbtn {
          text-align: center;
          display: block;
        }
        .Paymentbox {
          width: 850px;
          height: 235px;
          background: #ffffff;
          gap: 0px;
          padding: 15px 10px 10px 25px;
          border: 1px solid #0000001a;
          border-radius: 10px;
        }
        .addressbox {
          margin-right: 20px;
          padding: 10px 0px 0px 24px;
          border: 1px solid #00000026;
          background: #ffffff;
          width: 413px;
          height: 116px;
          gap: 0px;
          border-radius: 10px;
          opacity: 0px;
        }
        .imagebox {
          margin-right: 60px;
          background: #fff;
          width: 220px;
          height: 260px;
          text-align: center;
        }
        .section {
          padding: 2rem 0;
        }
        .container {
          max-width: 960px;
        }
        .d-flex {
          display: flex;
        }
        .align-items-center {
          align-items: center;
        }
        .justify-content-between {
          justify-content: space-between;
        }
      `}</style>
    </Layout>
  );
};

export default OrderDeliver;
