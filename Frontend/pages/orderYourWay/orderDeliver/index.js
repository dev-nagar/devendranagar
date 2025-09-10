import React, { useEffect } from "react";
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
import { useRouter } from "next/router";
import { fetchDeliveryAddress } from "@/store/deliveryAddress/action";
import { useDispatch, useSelector } from "react-redux";

const OrderDeliver = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const { deliveryAddress } = useSelector(state => state.deliveryAddress);
  console.log("deliveryAddress data in the page", deliveryAddress);

  const handleClick = () => {
    router.push("/paymentSuccess");
  }

  useEffect(() => {
    dispatch(fetchDeliveryAddress())
  }, [dispatch]);

  return (
    <Layout>
      <section className="section mt-60">
        <Typography variant="h5" className="title text-center pr-70">
          Delivery
        </Typography>
        <div className="container mt-50">
          <Card className="card-box" sx={{ boxShadow: "none" }}>


            <div className="content-wrapper">
              {/* Delivery Section */}
              <div className="delivery-section">
                <Typography variant="h6" className="section-title">
                  Delivery to
                </Typography>
                <FormControl component="fieldset">
                  <RadioGroup
                    aria-label="delivery location"
                    defaultValue="home"
                    name="delivery-location"
                  >
                    <div className="address-box selected">
                      <div className="flexDiv">
                        <FormControlLabel
                          value="home"
                          control={<Radio sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B"
                            }
                          }} />}
                          label="Home"
                        />
                        <IconButton size="small" className="edit-icon">
                          <MdEdit />
                        </IconButton>
                      </div>
                      <Typography variant="body2" className="address-text">
                        13 Rue Alfort 75012, ABS Road, Paris
                      </Typography>
                    </div>

                    <div className="address-box">
                      <div className="flexDiv">
                        <FormControlLabel
                          value="office"
                          control={<Radio sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B"
                            }
                          }} />}
                          label="Office"
                        />
                        <IconButton size="small" className="edit-icon">
                          <MdEdit />
                        </IconButton>
                      </div>
                      <Typography variant="body2" className="address-text">
                        13 Rue Alfort 75012, ABS Road, Paris
                      </Typography>
                    </div>
                  </RadioGroup>
                </FormControl>
                <div className="btn-wrapper">
                  <Button variant="contained" className="place-order-btn"
                    sx={{
                      color: "black", background: "white", boxShadow: "", width: "100%",
                      maxWidth: 200,
                      height: 40,
                      color: "#00C29B",
                      textTransform: "none",
                      borderRadius: "1px solid #00000026"
                    }}
                    onClick={handleClick}
                  >
                    Add New Address
                  </Button>
                </div>
                <div className="btn-wrapper">
                  <Button variant="contained" className="place-order-btn"
                    sx={{
                      color: "black", background: "#00C29B", boxShadow: "none", width: "100%",
                      maxWidth: 200,
                      height: 40,
                      color: "white",
                      textTransform: "none",
                    }}
                    onClick={handleClick}
                  >
                    Continue
                  </Button>
                </div>
              </div>

              {/* Payment Section */}
              {/* <div className="payment-section">
                <Typography variant="h6" className="section-title">
                  Payment Method
                </Typography>
                <FormControl component="fieldset">
                  <RadioGroup
                    aria-label="payment method"
                    defaultValue="creditCard"
                    name="payment-method"
                  >
                    <div className="payment-box">
                      <FormControlLabel
                        value="creditCard"
                        control={<Radio sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B"
                            }
                          }} />}
                        label={
                          <div className="payment-option">
                            <FaCreditCard className="icon" />
                            Credit card
                          </div>
                        }
                      />
                      <FormControlLabel
                        value="paypal"
                        control={<Radio sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B"
                            }
                          }} />}
                        label={
                          <div className="payment-option">
                            <FaPaypal className="icon" />
                            Paypal
                          </div>
                        }
                      />
                      <FormControlLabel
                        value="wallet"
                        control={<Radio sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B"
                            }
                          }} />}
                        label={
                          <div className="payment-option">
                            <FaWallet className="icon" />
                            Wallets
                          </div>
                        }
                      />
                      <FormControlLabel
                        value="cashOnDelivery"
                        control={<Radio sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B"
                            }
                          }} />}
                        label={
                          <div className="payment-option">
                            <FaMoneyBill className="icon" />
                            Cash On Delivery
                          </div>
                        }
                      />
                    </div>
                  </RadioGroup>
                </FormControl>
              </div> */}
            </div>
          </Card>
        </div>
      </section>

      <style jsx>{`
      .flexDiv{
          display: flex !important;
          justify-content: space-between;
      }
        .section {
          padding: 2rem 0;
        }
        .container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .card-box {
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          background: #ffffff;
        }
        .title {
          text-align: center;
          font-weight: 600;
          margin-bottom: 30px;
        }
        .content-wrapper {
          display: flex;
          justify-content: center;
          gap: 40px;
        }
          .payment-section{
              border: 1.5px solid #00000014;
             border-radius: 15px;
             border-width: 1.5px;
             padding: 20px;
          }
        .delivery-section, .payment-section {
          // flex: 1;
        }
        .section-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 15px;
        }
        .address-box {
          border: 1px solid #ccc;
          border-radius: 10px;
          padding: 15px;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 15px;
          transition: 0.3s;
           width: 400px;
        }
        // .address-box:hover, .address-box.selected {
        //   border-color: #00C29B;
        //   box-shadow: 0 0 10px rgba(72, 178, 129, 0.4);
        // }
        .address-text {
          color: #555;
        }
        .edit-icon {
          color: #555;
        }
        .payment-box {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .payment-option {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 16px;
        }
        .icon {
          font-size: 22px;
        }
        .btn-wrapper {
          text-align: center;
          margin-top: 30px;
          text-align: center;
        }
        .place-order-btn {
          background-color: #00C29B;
          color: #fff;
          font-size: 18px;
          padding: 12px 40px;
          border-radius: 8px;
          text-transform: none;
          transition: 0.3s;
        }
        .place-order-btn:hover {
          background-color: #3a9c68;
        }
      `}</style>
    </Layout>
  );
};

export default OrderDeliver;
