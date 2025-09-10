import React from "react";
import Layout from "@/components/layout/Layout";
import { Formik, Form, Field } from "formik";
import Link from "next/link";
import * as Yup from "yup";
import {
  TextField,
  Select,
  MenuItem,
  Button,
  InputAdornment,
  IconButton,
  Typography,
  FormControl,
  FormHelperText,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { FaShoppingBag } from "react-icons/fa";
import { useRouter } from "next/router";

const ProductSchema = Yup.object().shape({
  size: Yup.string().required("Please select a size"),
  quantity: Yup.number()
    .min(1, "Minimum quantity is 1")
    .required("Please select a quantity"),
  promoCode: Yup.string(),
});

const ProductSummary = () => {
  const router = useRouter();

const handleClick = () => {
  router.push("/ProductPurchase/OrderDeliver");
}

  return (
    <Layout>
      <section className="section">
        <div className="container">
          <div className="row" style={{ paddingTop: "70px" }}>
            <Typography variant="h5" className="mb-3">
              Bag
            </Typography>
            <div className="col-lg-8">
              {/* <Typography variant="h5" className="mb-3">
                Bag
              </Typography> */}
              <Card className="mb-3">
                <div className="d-flex align-items-center p-3">
                  <img
                    src="/images/wheelchair.png"
                    alt="Product"
                    style={{
                      width: "150px",
                      height: "150px",
                      marginRight: "1rem",
                      background: "gainsboro",
                      padding: "24px 24px 24px 24px",
                    }}
                  />
                  <CardContent>
                    <Typography variant="h6">
                      Coscoss Hands Stitched Unisex Football
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Cosco Mundial Rubber Moulded-Grain Surface, perfect for
                      training and recreational use. High-resolution graphics
                      for added appeal.
                    </Typography>
                    <Typography variant="h6" style={{ margin: "1rem 0" }}>
                      90 €
                    </Typography>
                    <Formik
                      initialValues={{ size: "5", quantity: "2" }}
                      validationSchema={ProductSchema}
                      onSubmit={(values) => {
                       
                      }}
                    >
                      {({ errors, touched, handleChange, values }) => (
                        <Form>
                          <div className="row">
                            <div className="col-md-3 mb-3">
                              <FormControl
                                fullWidth
                                error={touched.size && Boolean(errors.size)}
                              >
                                <Select
                                  id="size"
                                  name="size"
                                  value={values.size}
                                  onChange={handleChange}
                                  displayEmpty
                                  inputProps={{ "aria-label": "Select Size" }}
                                >
                                  <MenuItem value="5">Size 5</MenuItem>
                                  <MenuItem value="6">Size 6</MenuItem>
                                </Select>
                                <FormHelperText>
                                  {touched.size && errors.size}
                                </FormHelperText>
                              </FormControl>
                            </div>
                            <div className="col-md-3 mb-3">
                              <FormControl
                                fullWidth
                                error={
                                  touched.quantity && Boolean(errors.quantity)
                                }
                              >
                                <TextField
                                  id="quantity"
                                  name="quantity"
                                  type="number"
                                  // label="Quantity"
                                  value={values.quantity}
                                  onChange={handleChange}
                                  InputProps={{
                                    endAdornment: (
                                      <InputAdornment position="end">
                                        <FaShoppingBag />
                                      </InputAdornment>
                                    ),
                                  }}
                                />
                                <FormHelperText>
                                  {touched.quantity && errors.quantity}
                                </FormHelperText>
                              </FormControl>
                            </div>
                          </div>
                          <div className="mt-3">
                            <a
                              href="#"
                              style={{
                                color: "#666",
                                borderBottom: "2px solid rgb(214 209 209)",
                              }}
                            >
                              Move to favorite
                            </a>
                            <a
                              href="#"
                              style={{
                                color: "#666",
                                borderBottom: "2px solid rgb(214 209 209)",
                                marginLeft: "40px",
                              }}
                            >
                              Remove
                            </a>
                          </div>
                        </Form>
                      )}
                    </Formik>
                  </CardContent>
                </div>
              </Card>
              <Typography variant="h6" className="mt-3">
                Shipping
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Arrives Tue, 10 Oct - Fri, 25 Oct
              </Typography>
              <Typography
                variant="body2"
                style={{
                  color: "orange",
                  fontWeight: "bold",
                  marginTop: "0.5rem",
                }}
              >
                Just a few left, Order Soon.
              </Typography>
            </div>

            <div className="col-lg-4">
              <Card className="p-3">
                <Typography variant="h6">Summary</Typography>
                <Formik
                  initialValues={{ promoCode: "" }}
                  onSubmit={(values) => {
                   
                  }}
                >
                  {({ handleChange, values }) => (
                    <Form>
                      <TextField
                        fullWidth
                        id="promoCode"
                        name="promoCode"
                        label="Promo Code"
                        value={values.promoCode}
                        onChange={handleChange}
                        margin="normal"
                      />
                      <hr />
                      <div className="d-flex justify-content-between">
                        <Typography>Subtotal</Typography>
                        <Typography>90.00 €</Typography>
                      </div>
                      <div className="d-flex justify-content-between">
                        <Typography>Estimated Shipping & Handling</Typography>
                        <Typography>8.00 €</Typography>
                      </div>
                      <div className="d-flex justify-content-between">
                        <Typography>Estimated Tax</Typography>
                        <Typography>-</Typography>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between">
                        <Typography>Total</Typography>
                        <Typography>98.00 €</Typography>
                      </div>
                      {/* <Button variant="contained" color="primary" fullWidth className="mt-3">
                                                Checkout
                                            </Button> */}
                    </Form>
                  )}
                </Formik>
              </Card>
              {/* <Link
                className="d-inline-block align-middle color-white ml-3"
                href="/reels"
              > */}
              <Button
                variant="contained"
                color="white"
                fullWidth
                className="mt-50 checkoutbtn"
                style={{
                  height: "60px",
                  borderRadius: "25px",
                  textTransform: "none",
                  opacity: "0px",
                  color: "white",
                  background: "#000000",
                  fontSize: "25px",
                  fontWeight: "600",
                  lineHeight: "46.32px",
                }}
                onClick={handleClick}
              >
                Checkout
              </Button>
              {/* </Link> */}
            </div>
          </div>
        </div>
      </section>
      <style jsx>{`
        .checkoutbtn {
          width: 520px;
          height: 95px;
          border-radius: 25px;
          opacity: 0px;
          background: #000000;
        }
        .css-rizt0-MuiTypography-root {
          margin: 0;
          font-family: 'Montserrat', 'Noto Sans', sans-serif !important;
          font-weight: 400;
          font-size: 1rem;
          line-height: 1.6777 !important;
          letter-spacing: 0.00938em;
        }
        .photoalignbackgd,
        .shadwbxpadd {
          // Add custom styles similar to the SignUp component for consistent design
        }
      `}</style>
    </Layout>
  );
};

export default ProductSummary;
