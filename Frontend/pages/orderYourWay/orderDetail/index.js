import Head from "next/head";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  RadioGroup,
  FormControl,
  Radio,
  Container,
  InputLabel,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton, TextField,
  Select,
  MenuItem,
} from "@mui/material";
import { getNames } from "country-list";
import CloseIcon from "@mui/icons-material/Close";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeliveryAddress } from "@/store/deliveryAddress/action";
import { getUserCartDataByCompany } from "@/store/shoppingCartListByCompany/action";
import { getUserOrderDetails } from "@/store/orderDetails/action";
import { FaCreditCard, FaPaypal, FaWallet, FaMoneyBill } from "react-icons/fa";

import {
  CardElement,
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  Elements,
} from "@stripe/react-stripe-js";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import {
  addUserPaymentOrder,
  addUserStripeCustomer,
  createUserOrder,
} from "@/store/master/action";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      lineHeight: "27px",
      color: "#212529",
      fontSize: "1.1rem",
      "::placeholder": {
        color: "#aab7c4",
      },
      BorderColor: "#000000de",
    },
    invalid: {
      color: "#dc3545",
      iconColor: "#dc3545",
    },
  },
};
const OrderDetail = () => {
  const { t } = useTranslation();
  const countries = getNames();
  const authData = localStorage.getItem("Authuserdetails");
  const userDetails = JSON.parse(authData);
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const dispatch = useDispatch();
  const searchparam = useSearchParams();
  const companyID = searchparam.get("companyId");
  const categoryID = searchparam.get("categoryId");
  const orderNumber = searchparam.get("orderType");
  const { userOrders, loading } = useSelector((state) => state.userOrders);
  const [showComponent, setShowComponent] = useState("orderDetails");
  const [errors, setErrors] = useState({});
  const [loadingCard, setLoadingCard] = useState(false);
  const [orderIdPayment, setOrderIdPayment] = useState("");
  const [paymentType, setPaymentType] = useState("creditCard");
  const [paymentCompletedDialog, setPaymentCompletedDialog] = useState(false);
  const [orderedConfirm, setOrderedConfirm] = useState(false);
  const categorySlugs = searchparam.get("categorySlugs");
  const [orderDataaaa, setOrderData] = useState(null);
  const [orderId, setOrderId] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("India");

  useEffect(() => {
    if (!categorySlugs) {
      try {
        const payload = {
          company_id: companyID,
          category_id: categoryID,
        };
        if (payload) {
          dispatch(
            getUserOrderDetails(payload, (response, error) => {
              if (response?.statusCode === 200) {
                setOrderId(response?.order_id);
              } else {
                toast.error(response?.message || "Failed to load cart");
              }
            })
          );
        }
      } catch (err) {
        toast.error(err.message || "An error occurred");
      }
    }
  }, [dispatch]);

  const orderData = categorySlugs ? orderDataaaa : userOrders;

  const confirmOrdered = () => {
    if (orderNumber == 1 || orderNumber == 2 || orderNumber == 3) {
      setOrderedConfirm(true);
      const sendPayload = {
        company_id: companyID,
        productType: orderNumber,
        category_id: categoryID,
      };

      dispatch(
        createUserOrder(sendPayload, (response, error) => {

          if (response?.statusCode === 200) {
            setOrderIdPayment(response?.order_id);
            setTimeout(() => {
              setShowComponent("creditDebitCard");
              toast.success(response?.message);
              setOrderedConfirm(false);
            }, 2000);

          } else {
            setOrderedConfirm(false);
            toast.error(response?.message);
          }
        })
      );
    } else {
    }
  };
  // const onBack = () => {
  //   setShowComponent("orderDetails");
  // };
  // const continueAddPaymentType = () => {
  //   console.log("Selected Payment Type:", paymentType);
  //   if (paymentType === "creditCard") {
  //     setShowComponent("creditDebitCard");
  //   } else if (paymentType === "paypal") {
  //     console.log("Process ------------------ paypal");
  //   } else if (paymentType === "wallet") {
  //     console.log("Process ------------------ wallet");
  //   } else if (paymentType === "cashOnDelivery") {
  //     console.log("Process------------------ cash on delivery");
  //     const paymentMethodId = "";
  //     createUserPaymentOrder(paymentMethodId);
  //   } else {
  //     console.log("Process ------------------ ");
  //   }
  // };
  const handleConfirmPayment = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) {
      setLoadingCard(false);
      return;
    }
    const cardNumberElement = elements.getElement(CardNumberElement);
    const cardExpiryElement = elements.getElement(CardExpiryElement);
    const cardCvcElement = elements.getElement(CardCvcElement);
    const cardNumberComplete = cardNumberElement._complete;
    const cardExpiryComplete = cardExpiryElement._complete;
    const cardCvcComplete = cardCvcElement._complete;
    const validationErrors = {};
    if (!cardNumberComplete) {
      validationErrors.cardNumber = t("invoiceDetails.validation.cardNumberRequired");
    }
    if (!cardExpiryComplete) {
      validationErrors.expiry = t("invoiceDetails.validation.expiryRequired");
    }
    if (!cardCvcComplete) {
      validationErrors.cvc = t("invoiceDetails.validation.cvcRequired");
    }
    if (!postalCode.trim()) {
      validationErrors.postalCode = t("invoiceDetails.validation.postalCodeRequired");
    }
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    dispatch(
      addUserStripeCustomer({}, (response, error) => {
        setLoadingCard(true);
        console.log("addStripeCustomer", response);
        if (response?.statusCode === 200) {
          createPaymentMethod(response?.customer_id);
          //setLoadingCard(false);
        } else {
          setLoadingCard(false);
          console.error("Failed to add Stripe Customer:", error);
        }
      })
    );
  };
  const createPaymentMethod = async (customerId) => {
    setLoadingCard(true);
    const name = userDetails?.user?.name || "";
    const email = userDetails?.user?.email || "";
    const paymentMethodObj = {
      type: "card",
      card: elements.getElement(CardNumberElement),
      billing_details: {
        name,
        email,
      },
    };
    const paymentMethodResult = await stripe.createPaymentMethod(
      paymentMethodObj
    );
    if (paymentMethodResult.error) {
      console.error(paymentMethodResult.error.message);
      setLoadingCard(false);
      return;
    } else {
      //setLoadingCard(false);
      console.log("paymentMethodResult", paymentMethodResult);
      createUserPaymentOrder(paymentMethodResult?.paymentMethod?.id);
    }
  };
  const createUserPaymentOrder = (paymentMethodId) => {
    setLoadingCard(true);
    const paymentMode =
      paymentType == "creditCard"
        ? "card"
        : paymentType == "cashOnDelivery"
          ? "cash"
          : paymentType == "paypal"
            ? "cash"
            : "";
    console.log("paymentMode paymentMode paymentMode", paymentMode);
    const sendData = {
      stripePaymentId: paymentMethodId,
      orderId: orderIdPayment,
      paymentMode: paymentMode,
    };

    dispatch(
      addUserPaymentOrder(sendData, (response, error) => {
        console.log("addStripeAttachPaymentCustomer", response);
        if (response?.statusCode === 200) {
          //setLoadingCard(false);
          //toast.success("Payment order successfully!");
          // router.push("/myOrders");
          if (paymentType != "cash") {
            setPaymentCompletedDialog(true);
          }
          setTimeout(() => {
            goToOrdersPage();
          }, 3000);
        } else {
          setLoadingCard(false);
          console.error("Failed to Payment Order :", error);
        }
      })
    );
  };
  const goToOrdersPage = () => {
    console.log("goToOrdersPage");
    // setPaymentCompletedDialog(false);
    router.push("/myOrders");
  };

  return (
    <>
      <Head>
        <title>{t("orderDetails.title")}</title>
      </Head>
      <div style={{ display: "flex" }}>
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <>
            {showComponent == "orderDetails" ? (
              <Box
                sx={{
                  width: "100%",
                  margin: "auto",
                  padding: { xs: 1.5, sm: 3 },
                  borderRadius: 2,
                  backgroundColor: "white",
                  marginTop: "20px",
                  border: "1px solid rgb(228, 227, 227)",
                }}
              >
                <Grid container alignItems="center" spacing={2} sx={{ mb: 2, mt: 0 }}>
                  <Grid xs>
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      sx={{ flex: 1, textAlign: "center" }}
                    >
                      {t("invoiceDetails.title")}
                    </Typography>
                  </Grid>
                </Grid>
                {!orderData || Object.keys(orderData)?.length === 0 ? (
                  <></>
                ) : (
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Box
                        sx={{
                          mb: 2,
                          backgroundColor: "#000000",
                          color: "white",
                          p: { xs: 2, sm: 3 },
                          borderRadius: 3,
                        }}
                      >
                        <Grid
                          container
                          spacing={2}
                          justifyContent="space-between"
                        >
                          <Grid item xs={12} sm={6}>
                            <img
                              src={orderData?.platform_company?.logo}
                              alt={`${orderData?.platform_company?.company_name} Logo`}
                              style={{ maxWidth: "150px", height: "auto" }}
                            />
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sm={6}
                            sx={{ textAlign: { xs: "left", sm: "right" } }}
                          >
                            <Typography
                              variant="body1"
                              gutterBottom
                              mb={2}
                              sx={{ fontWeight: "bold" }}
                            >
                              {orderData?.platform_company?.representative}
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                              {orderData?.platform_company?.company_name}
                            </Typography>
                            <Typography variant="body1" gutterBottom>
                              {orderData?.platform_company?.address}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>

                      <Box
                        sx={{
                          mb: 2,
                          p: { xs: 2, sm: 3 },
                          backgroundColor: "#F5F5F5",
                          borderRadius: 3,
                        }}
                      >
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <Box>
                              <Typography
                                variant="h6"
                                mb={2}
                                gutterBottom
                                sx={{ fontWeight: "bold" }}
                              >
                                {t("invoiceDetails.companyDetail")}
                              </Typography>
                              <Typography
                                variant="body1"
                                gutterBottom
                                sx={{ fontWeight: "bold" }}
                              >
                                {orderData?.companyDetails?.company_name}
                              </Typography>
                              <Typography variant="body1">
                                {orderData?.companyDetails?.company_address}
                              </Typography>
                              <Typography variant="body1">
                                {orderData?.created_at}
                              </Typography>
                              <Typography variant="body1">
                                {t("invoiceDetails.invoiceNo")}: {orderData?.order_id}
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            md={6}
                            sx={{
                              display: "flex",
                              justifyContent: {
                                xs: "flex-start",
                                md: "flex-end",
                              },
                              textAlign: { xs: "left", md: "right" },
                            }}
                          >
                            <Box>
                              <Typography
                                variant="h6"
                                mb={2}
                                gutterBottom
                                sx={{ fontWeight: "bold" }}
                              >
                                {t("invoiceDetails.billedTo")}:
                              </Typography>
                              <Typography
                                variant="body1"
                                gutterBottom
                                sx={{ fontWeight: "bold" }}
                              >
                                {orderData?.customer?.name}
                              </Typography>
                              <Typography variant="body1">
                                {orderData?.customer?.address}
                              </Typography>
                              <Typography variant="body1">
                                {orderData?.customer?.phone}
                              </Typography>
                            </Box>
                          </Grid>
                        </Grid>
                      </Box>
                      <Typography
                        variant="h6"
                        paddingLeft={{ xs: 1.5, sm: 3 }}
                        gutterBottom
                        sx={{ fontWeight: "bold" }}
                      >
                        {t("invoiceDetails.itemDetails")}
                      </Typography>
                      <TableContainer
                        style={{ paddingLeft: "10px" }}
                        component={Paper}
                        elevation={0}
                        sx={{
                          backgroundColor: "white",
                          borderRadius: 0,
                          mb: 3,
                        }}
                      >
                        <Table>
                          <TableBody>
                            <TableRow sx={{ color: "gray" }}>
                              <TableCell
                                sx={{
                                  fontWeight: "bold",
                                  borderBottom: "1px solid rgb(228, 227, 227)",
                                  color: "gray",
                                }}
                              >
                                {t("invoiceDetails.item")}
                              </TableCell>
                              <TableCell
                                sx={{
                                  fontWeight: "bold",
                                  borderBottom: "1px solid rgb(228, 227, 227)",
                                  color: "gray",
                                }}
                              >
                                {t("invoiceDetails.orderType")}
                              </TableCell>
                              <TableCell
                                align="right"
                                sx={{
                                  fontWeight: "bold",
                                  borderBottom: "1px solid rgb(228, 227, 227)",
                                  color: "gray",
                                }}
                              >
                                {t("orderDetails.qty")}
                              </TableCell>
                              <TableCell
                                align="right"
                                sx={{
                                  fontWeight: "bold",
                                  borderBottom: "1px solid rgb(228, 227, 227)",
                                  color: "gray",
                                }}
                              >
                                {t("invoiceDetails.unitPrice")}
                              </TableCell>
                              {/* <TableCell
                                align="right"
                                sx={{
                                  fontWeight: "bold",
                                  borderBottom: "1px solid rgb(228, 227, 227)",
                                  color: "gray",
                                }}
                              >
                                VAT RATE
                              </TableCell> */}
                              <TableCell
                                align="right"
                                sx={{
                                  fontWeight: "bold",
                                  borderBottom: "1px solid rgb(228, 227, 227)",
                                  color: "gray",
                                }}
                              >
                                {t("invoiceDetails.total")}
                              </TableCell>
                            </TableRow>
                            {orderData?.items?.length > 0 ? (
                              orderData.items.map((item, index) => (
                                <TableRow
                                  key={index}
                                  sx={{
                                    borderBottom:
                                      "1px solid rgb(228, 227, 227)",
                                  }}
                                >
                                  <TableCell
                                    sx={{
                                      borderBottom:
                                        "1px solid rgb(228, 227, 227)",
                                    }}
                                  >
                                    {item?.name || "N/A"}
                                  </TableCell>
                                  <TableCell
                                    sx={{
                                      borderBottom:
                                        "1px solid rgb(228, 227, 227)",
                                    }}
                                  >
                                    {orderData.order_type}
                                  </TableCell>
                                  <TableCell
                                    align="right"
                                    sx={{
                                      borderBottom:
                                        "1px solid rgb(228, 227, 227)",
                                    }}
                                  >
                                    {item?.quantity}
                                  </TableCell>
                                  <TableCell
                                    align="right"
                                    sx={{
                                      borderBottom:
                                        "1px solid rgb(228, 227, 227)",
                                    }}
                                  >
                                    {/* {typeof item?.unit_price === "number"
                                      ? item.unit_price.toFixed(2)
                                      : "0.00"}{" "}
                                    € */}
                                    {item?.unit_price
                                      ? Number(item.unit_price)
                                      : "0.00"}€
                                  </TableCell>
                                  {/* <TableCell
                                    align="right"
                                    sx={{
                                      borderBottom:
                                        "1px solid rgb(228, 227, 227)",
                                    }}
                                  >
                                   
                                    {item?.vatRate
                                      ? Number(item.vatRate).toFixed(2)
                                      : "0.00"}€
                                  </TableCell> */}
                                  <TableCell
                                    align="right"
                                    sx={{
                                      borderBottom:
                                        "1px solid rgb(228, 227, 227)",
                                    }}
                                  >
                                    {item?.subtotal ? Number(item.subtotal).toFixed(2)
                                      : "0.00"}
                                    €
                                  </TableCell>
                                </TableRow>
                              ))
                            ) : (
                              <TableRow>
                                <TableCell colSpan={5} align="center">
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    {t("invoiceDetails.noItemFoundOrder")}
                                  </Typography>
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      </TableContainer>
                      <Card
                        sx={{
                          boxShadow: "none",
                          width: { xs: "100%", md: "50%" },
                          maxWidth: "400px",
                          ml: { md: "auto" },
                        }}
                      >
                        <CardContent
                          sx={{
                            boxShadow: "none",
                            backgroundColor: "white",
                            borderRadius: "10px",
                          }}
                        >
                          <Grid container sx={{ mt: 0 }}>
                            <Grid item xs={6}>
                              <Typography variant="body1" fontWeight="bold">
                                {t("orderDetails.subtotal")}
                              </Typography>
                            </Grid>
                            <Grid item xs={6} textAlign="end">
                              <Typography variant="body1" fontWeight="bold">
                                {Number(orderData?.pricing?.subtotal).toFixed(
                                  2
                                )}
                                €
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body1" mt={2}>
                                {t("orderDetails.discount")}
                              </Typography>
                            </Grid>
                            <Grid item xs={6} textAlign="end">
                              <Typography variant="body1" mt={2}>
                                {Number(orderData?.pricing?.discount).toFixed(
                                  2
                                )}
                                €
                              </Typography>
                            </Grid>
                            <Grid item xs={6}>
                              <Typography variant="body1" mt={2}>
                                {t("productsAndServices.columns.vatRate")}
                              </Typography>
                            </Grid>
                            <Grid item xs={6} textAlign="end">
                              <Typography variant="body1" mt={2}>
                                {Number(orderData?.pricing?.vatRate).toFixed(
                                  2
                                )}
                                €
                              </Typography>
                            </Grid>
                          </Grid>
                          <Grid
                            container
                            sx={{
                              mt: 2,
                              borderTop: "1px solid rgb(228, 227, 227)",
                              pt: 2,
                              pb: 2,
                            }}
                          >
                            <Grid item xs={6}>
                              <Typography variant="body1" fontWeight="bold">
                                {t("invoiceDetails.totalAmt")}
                              </Typography>
                            </Grid>
                            <Grid item xs={6} textAlign="end">
                              <Typography variant="body1" fontWeight="bold">
                                {Number(
                                  orderData?.pricing?.total_price
                                ).toFixed(2)}
                                €
                              </Typography>
                            </Grid>
                            <Grid container justifyContent="center" mt={6}>
                              <Grid item>
                                <Button
                                  variant="contained"
                                  sx={{
                                    fontSize: "16px",
                                    borderRadius: "10px",
                                    fontWeight: "600",
                                    backgroundColor: orderedConfirm
                                      ? "#00C29B !important"
                                      : "#00C29B !important",
                                    "&:hover": {
                                      backgroundColor: "#00C29B",
                                    },
                                    color: orderedConfirm
                                      ? "#fff !important"
                                      : "#fff !important",

                                    width: "150px",
                                    fontFamily: "Montserrat",
                                    textTransform: "none",
                                  }}
                                  disabled={orderedConfirm}
                                  onClick={confirmOrdered}
                                >
                                  {orderedConfirm ? (
                                    <CircularProgress
                                      size={24}
                                      sx={{ color: "#fff" }}
                                    />
                                  ) : (
                                    t("booking.title")
                                  )}
                                </Button>
                              </Grid>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>
                )}
              </Box>
            ) : (
              ""
            )}
            {showComponent == "creditDebitCard" ? (
              <>
                <Grid
                  container
                  alignItems="center"
                  spacing={2}
                  sx={{ mb: 2, mt: 2 }}
                >
                  <Grid item xs>
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      sx={{ flex: 1, textAlign: "center" }}
                    >
                      {t("invoiceDetails.cardDetails")}
                    </Typography>
                  </Grid>
                </Grid>
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: 600,
                    margin: "auto",
                    marginTop: "20px",
                    px: 2,
                    pt: "20px",
                    pb: 4,
                    borderRadius: 2,
                    backgroundColor: "rgb(255, 255, 255)",
                    boxShadow: "rgba(0, 0, 0, 0.08) 0px 4px 12px",
                  }}
                >
                  <form onSubmit={handleConfirmPayment}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      mb={1}
                      sx={{ fontSize: "1rem !important" }}
                    >
                      {t("invoiceDetails.stayAhead")}
                    </Typography>

                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      mb={2}
                      sx={{ fontSize: "1.1rem !important" }}
                    >
                      {t("createNewInvoice.totalAmount")}:{" "}
                      {orderData?.pricing?.total_price} €
                    </Typography>

                    <Typography variant="body1" sx={{ color: "#0009", mb: 2 }}>
                      {t("invoiceDetails.creditDebitCard")}
                    </Typography>

                    <Grid container spacing={2}>
                      {/* Card Number */}
                      <Grid item xs={12}>
                        <InputLabel
                          htmlFor="cc-number"
                          sx={{
                            fontSize: "1rem !important",
                            lineHeight: 1.5,
                            mb: "3px",
                            fontWeight: 500,
                          }}
                        >
                          {t("invoiceDetails.cardNumber")}
                        </InputLabel>
                        <CardNumberElement
                          id="cc-number"
                          className="form-control"
                          options={CARD_ELEMENT_OPTIONS}
                        />
                        {errors.cardNumber && (
                          <Typography
                            sx={{
                              color: "error.main",
                              fontSize: "0.8rem",
                              mt: 1,
                            }}
                          >
                            {errors.cardNumber}
                          </Typography>
                        )}
                      </Grid>

                      {/* Expiry and CVC side-by-side */}
                      <Grid item xs={6}>
                        <InputLabel
                          htmlFor="expiry"
                          sx={{
                            fontSize: "1rem !important",
                            lineHeight: 1.5,
                            mb: "3px",
                            fontWeight: 500,
                          }}
                        >
                          {t("invoiceDetails.expiryDate")}
                        </InputLabel>
                        <CardExpiryElement
                          id="expiry"
                          className="form-control"
                          options={CARD_ELEMENT_OPTIONS}
                        />
                        {errors.expiry && (
                          <Typography
                            sx={{
                              color: "error.main",
                              fontSize: "0.8rem",
                              mt: 1,
                            }}
                          >
                            {errors.expiry}
                          </Typography>
                        )}
                      </Grid>

                      <Grid item xs={6}>
                        <InputLabel
                          htmlFor="cvc"
                          sx={{
                            fontSize: "1rem !important",
                            lineHeight: 1.5,
                            mb: "3px",
                            fontWeight: 500,
                          }}
                        >
                          {t("invoiceDetails.cvc")}
                        </InputLabel>
                        <CardCvcElement
                          id="cvc"
                          className="form-control"
                          options={CARD_ELEMENT_OPTIONS}
                        />
                        {errors.cvc && (
                          <Typography
                            sx={{
                              color: "error.main",
                              fontSize: "0.8rem",
                              mt: 1,
                            }}
                          >
                            {errors.cvc}
                          </Typography>
                        )}
                      </Grid>

                      {/* Country Display */}
                      <Grid item xs={12}>
                        <InputLabel
                          htmlFor="country"
                          sx={{
                            fontSize: "1rem !important",
                            lineHeight: 1.5,
                            mb: "3px",
                            fontWeight: 500,
                          }}
                        >
                          {t("invoiceDetails.country")}
                        </InputLabel>
                        <Select
                          className="form-control"
                          id="country"
                          name="country"
                          fullWidth
                          value={selectedCountry}
                          onChange={(e) => setSelectedCountry(e.target.value)}
                          displayEmpty
                        // sx={{ background: "#fff" }}
                        >
                          {countries.map((country) => (
                            <MenuItem key={country} value={country}>
                              {country}
                            </MenuItem>
                          ))}
                        </Select>
                      </Grid>

                      {/* Postal Code */}
                      <Grid item xs={12}>
                        <InputLabel
                          htmlFor="postal-code"
                          sx={{
                            fontSize: "1rem !important",
                            lineHeight: 1.5,
                            mb: "3px",
                            fontWeight: 500,
                          }}
                        >
                          {t("invoiceDetails.postalCode")}
                        </InputLabel>
                        <input
                          id="postal-code"
                          name="postalCode"
                          type="text"
                          className="form-control"
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="12345"
                          style={{
                            padding: "10px 12px",
                            fontSize: "16px",
                            border: "1px solid #ced4da",
                            borderRadius: "4px",
                            width: "100%",
                            background: "#fff",
                          }}
                        />
                        {errors.postalCode && (
                          <Typography
                            sx={{
                              color: "error.main",
                              fontSize: "0.8rem",
                              mt: 1,
                            }}
                          >
                            {errors.postalCode}
                          </Typography>
                        )}
                      </Grid>
                      <Grid item xs={12} sx={{ textAlign: "center", mt: 2 }}>
                        <Button
                          variant="contained"
                          type="submit"
                          disabled={loadingCard}
                          sx={{
                            borderRadius: "8px",
                            backgroundColor: loadingCard
                              ? "#00C29B !important"
                              : "#00C29B !important",
                            color: "#fff !important",
                            width: { xs: "100%", sm: "50%" },
                            textTransform: "none",
                          }}
                        >
                          {loadingCard ? (
                            <CircularProgress
                              size={24}
                              sx={{ color: "#fff" }}
                            />
                          ) : (
                            `${t("invoiceDetails.payNow")}} ${orderData?.pricing?.total_price ||
                            "0.00"
                            } €`
                          )}
                        </Button>
                      </Grid>
                    </Grid>
                  </form>
                </Box>
              </>
            ) : (
              ""
            )}
          </>
        </Container>
      </div>
      <Dialog
        open={paymentCompletedDialog}
        onClose={goToOrdersPage}
        fullWidth
        maxWidth="sm"
        className="comman-css-popoup"
      >
        <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6" fontWeight="bold">
              {t("invoiceDetails.paymentCompleted")}
            </Typography>
            <IconButton onClick={goToOrdersPage}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            py={4}
            textAlign="center"
          >
            <svg viewBox="0 0 52 52" width="100" height="100">
              <path
                className="paymentsuccess-check"
                stroke="#00C29B"
                strokeWidth="4"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>

            <Typography variant="h5" fontWeight="bold" mt={2}>
              {t("invoiceDetails.paymentCompleted")}
            </Typography>
            <Typography variant="body1" mt={1}>
              {t("invoiceDetails.orderNumber")}: <br />
              <strong>{orderIdPayment}</strong>
            </Typography>
            <Typography variant="h6" mt={3} color="#00C29B">
              {t("invoiceDetails.thankYou")}
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 3 }}>
          <Button
            variant="contained"
            onClick={goToOrdersPage}
            sx={{
              fontSize: "16px",
              borderRadius: "10px",
              fontWeight: "600",
              backgroundColor: "#00C29B",
              width: "200px",
              fontFamily: "Montserrat",
            }}
          >
            {t("invoiceDetails.ok")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default OrderDetail;
