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
  Container,
  Avatar,
  Stack,
  CircularProgress,
} from "@mui/material";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  getTrackOrderDetails,
  getUserSingleOrderDetails,
  orderCancelRequest,
  getCancellationReason,
} from "@/store/orderDetails/action";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import UserFooter from "@/pages/footer/Footer";
import AddUserTicketManagement from "./addTicketManagement";
import Image from "next/image";
import lefttop from "../../../public/proUser/chevronLeft.png";
import ReviewDialog from "./reviewDialog/reviewDialog";
import ProductDialog from "./reviewDialog/productDialog";
import OrderReceived from "./reviewDialog/orderReceivedDialog";
import { useTranslation } from "react-i18next";

const SingleOrderDetail = () => {
  const {t}=useTranslation();
  const router = useRouter();
  const { order_id } = router.query;
  const dispatch = useDispatch();
  const { userSingleOrder, loading, error } = useSelector(
    (state) => state.userSingleOrder
  );
  const [trackOrder, setTrackOrder] = useState("");
  // console.log("trackOrder", trackOrder?.tracking_steps);
  const [isLoading, setIsLoading] = useState(false);
  const [openTicketDialog, setOpenTicketDialog] = useState(false);
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [reasonData, setReasonData] = useState([]);
  const [selectedReason, setSelectedReason] = useState("");
  const [loadingCancel, setLoadingCancel] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [product_id, setProductId] = useState("");
  const [companyData, setCompanyData] = useState(null);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [data, setData] = useState([]);
  // console.log("userSingleOrder", userSingleOrder?.items)
  useEffect(() => {
    dispatch(
      getCancellationReason(order_id, (response, error) => {
        // console.log("response reason", response);
        if (response?.status === true) {
          setReasonData(response?.data);
        }
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (order_id) {
      const payload = { order_id };
      try {
        setIsLoading(true);
        dispatch(
          getUserSingleOrderDetails(payload, (response, error) => {
            setIsLoading(false);
            if (response?.statusCode === 200) {
              // console.log("Order details fetched:", response);
            } else {
              console.error("Failed to fetch order details:", error);
              toast.error(error?.message || "Failed to load order details");
            }
          })
        );
      } catch (err) {
        setIsLoading(false);
        console.error("Error fetching order details:", err);
        toast.error(
          err.message || "An error occurred while fetching order details"
        );
      }
      try {
        setIsLoading(true);
        dispatch(
          getTrackOrderDetails(order_id, (response, error) => {
            setIsLoading(false);
            if (response?.statusCode === 200) {
              setTrackOrder(response?.data);
              console.log("Track Order details fetched:", response);
            } else {
              console.error("Failed to fetch order details:", error);
              toast.error(error?.message || "Failed to load order details");
            }
          })
        );
      } catch (err) {
        setIsLoading(false);
        console.error("Error fetching order details:", err);
        toast.error(
          err.message || "An error occurred while fetching order details"
        );
      }
    }
  }, [dispatch, order_id]);

  const handleOpenTicketDialog = () => setOpenTicketDialog(true);
  const handleCloseTicketDialog = () => setOpenTicketDialog(false);

  const handleOrderCancel = () => {
    setOpenCancelDialog(true);
  };
  const goToOrdersPage = () => {
    router.push("/myOrders");
  };

  const redirectOrderHome = () => {
    router.push("/myOrders");
  };
  useEffect(() => {
    if (userSingleOrder) {
      console.log('fffffffffffffffffffff',userSingleOrder?.platform_company.logo);
      setCompanyData(userSingleOrder?.company);
      setData(userSingleOrder);
    }
  }, [userSingleOrder]);

  const renderFallbackUI = () => (
    <Box sx={{ textAlign: "center", mt: 4 }}>
      <Typography variant="h6" color="text.secondary" gutterBottom>
       {t("invoiceDetails.noOrderDetails")}
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        {t("invoiceDetails.couldNotFindDetails")}
      </Typography>
      <Button
        variant="contained"
        sx={{
          mt: 2,
          backgroundColor: "#00C29B",
          "&:hover": { backgroundColor: "#3a8c66" },
        }}
        onClick={goToOrdersPage}
      >
        {t("invoiceDetails.backToOrders")}
      </Button>
    </Box>
  );

  return (
    <>
      <Head>
        <title>{t("invoiceDetails.orderDetails")}</title>
      </Head>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container className="container-main">
          <Box
            sx={{
              width: "100%",
              margin: "auto",
              padding: 3,
              borderRadius: 2,
              backgroundColor: "white",
              marginTop: "20px",
              border: "1px solid rgb(228, 227, 227)",
            }}
          >
            <Grid container alignItems="center" spacing={2} sx={{ mb: 2 }}>
              <Grid item>
                <Image
                  src={lefttop}
                  alt="Back to Orders"
                  width={22}
                  onClick={() => redirectOrderHome()}
                  style={{
                    cursor: "pointer",
                  }}
                />
              </Grid>
              <Grid item xs>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{ flex: 1, textAlign: "center" }}
                >
                  {t("invoiceDetails.title")}
                </Typography>
              </Grid>
            </Grid>
            {isLoading || loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <CircularProgress size={50} sx={{ color: "#00C29B" }} />
              </Box>
            ) : error ? (
              renderFallbackUI()
            ) : !userSingleOrder ||
              Object.keys(userSingleOrder).length === 0 ? (
              renderFallbackUI()
            ) : (
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      mb: 2,
                      backgroundColor: "#000000",
                      color: "white",
                      p: 3,
                      borderRadius: 3,
                    }}
                  >
                    <Grid container spacing={2} justifyContent="space-between">
                      <Grid item xs={12} sm={6}>
                        <img
                          src={
                            userSingleOrder?.platform_company.logo ||
                            "/path/to/default-logo.png"
                          }
                          alt={`${userSingleOrder?.platform_company.company_name} Logo`}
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
                          {userSingleOrder.platform_company.representative}
                        </Typography>
                        <Typography variant="body1" gutterBottom>
                          {userSingleOrder.platform_company.company_name}
                        </Typography>
                        <Typography variant="body1" gutterBottom>
                          {userSingleOrder.platform_company.address}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>

                  <Box
                    sx={{
                      mb: 2,
                      p: 3,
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
                            {userSingleOrder.company.company_name}
                          </Typography>
                          <Typography variant="body1">
                            {userSingleOrder.company.company_address}
                          </Typography>
                          <Typography variant="body1">
                            {userSingleOrder.created_at}
                          </Typography>
                          <Typography variant="body1">
                            {t("invoiceDetails.invoiceNo")}: {userSingleOrder.order_id}
                          </Typography>
                        </Box>
                      </Grid>

                      <Grid
                        item
                        xs={12}
                        md={6}
                        sx={{
                          display: "flex",
                          justifyContent: { xs: "flex-start", md: "flex-end" },
                          textAlign: { xs: "left", md: "right" },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                          }}
                        >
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
                            {userSingleOrder.customer.name}
                          </Typography>
                          <Typography variant="body1">
                            {userSingleOrder.customer.address}
                          </Typography>
                          <Typography variant="body1">
                            {userSingleOrder.customer.phone}
                          </Typography>
                          <Box>
                            <Button
                              variant="contained"
                              onClick={() => setReviewDialogOpen(true)}
                              sx={{
                                backgroundColor: "#00C29B",
                                "&:hover": {
                                  backgroundColor: "#00C29B",
                                  boxShadow: "none",
                                },
                                boxShadow: "none",
                                borderRadius: "10px",
                                fontSize: "14px",
                                fontWeight: "600",
                                textTransform: "none",
                              }}
                            >
                              {t("invoiceDetails.companyRating")}
                            </Button>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                  {trackOrder?.category === "Product Purchase" && (
                    <Box
                      sx={{
                        mb: 2,
                        p: 3,
                        backgroundColor: "#F5F5F5",
                        borderRadius: 3,
                      }}
                    >
                      {/* console.log("trackOrder", trackOrder?.tracking_steps?.tracking_step_count); */}
                      <Grid container spacing={2}>
                        <Box sx={{ width: "100%", p: 2 }}>
                          <Typography variant="h6" gutterBottom>
                             {t("invoiceDetails.trackOrder")}
                          </Typography>
                          <Box
                            sx={{
                              display: { xs: "flex", sm: "none" },
                              flexDirection: "column",
                              width: "100%",
                              pl: 3,
                              position: "relative",
                              mt: 2,
                            }}
                          >
                            {/* Grey vertical line (full height) */}
                            {trackOrder?.tracking_steps?.tracking_steps
                              ?.length > 1 && (
                              <Box
                                sx={{
                                  position: "absolute",
                                  left: "15px",
                                  top: "21px",
                                  bottom: "21px",
                                  width: "2px",
                                  backgroundColor: "#E0E0E0",
                                  zIndex: 0,
                                }}
                              />
                            )}

                            {/* Green progress line (dynamic height) */}
                            {trackOrder?.tracking_steps?.tracking_steps
                              ?.length > 1 &&
                              (trackOrder?.tracking_steps
                                ?.tracking_step_count || 0) > 1 && (
                                <Box
                                  sx={{
                                    position: "absolute",
                                    left: "15px",
                                    top: "21px",
                                    height: `${
                                      ((trackOrder?.tracking_steps
                                        ?.tracking_step_count -
                                        1) /
                                        (trackOrder?.tracking_steps
                                          ?.tracking_steps.length -
                                          1)) *
                                      100
                                    }%`,
                                    maxHeight: "calc(100% - 42px)",
                                    width: "2px",
                                    backgroundColor: "#00C29B",
                                    zIndex: 1,
                                  }}
                                />
                              )}

                            {/* Steps (dots + labels) */}
                            {trackOrder?.tracking_steps?.tracking_steps?.map(
                              (step, index) => (
                                <Box
                                  key={index}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    mb: 3,
                                    position: "relative",
                                    zIndex: 2,
                                    minHeight: "28px",
                                  }}
                                >
                                  {/* Dot (conditionally colored) */}
                                  <Box
                                    sx={{
                                      position: "absolute",
                                      left: "-15px",
                                      width: "14px",
                                      height: "14px",
                                      borderRadius: "50%",
                                      backgroundColor:
                                        index <
                                        (trackOrder?.tracking_steps
                                          ?.tracking_step_count || 0)
                                          ? "#00C29B"
                                          : "#fff",
                                      border: "2px solid #00C29B",
                                    }}
                                  />

                                  {/* Label (conditionally styled) */}
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color:
                                        index <
                                        (trackOrder?.tracking_steps
                                          ?.tracking_step_count || 0)
                                          ? "#00C29B"
                                          : "#9E9E9E",
                                      fontWeight:
                                        index <
                                        (trackOrder?.tracking_steps
                                          ?.tracking_step_count || 0)
                                          ? 600
                                          : 400,
                                      fontSize: "14px",
                                      ml: 3,
                                    }}
                                  >
                                    {step.title}
                                  </Typography>
                                </Box>
                              )
                            )}
                          </Box>
                          <Box
                            sx={{
                              display: { xs: "none", sm: "flex" },
                              flexDirection: "column",
                              alignItems: "center",
                              width: "100%",
                            }}
                          >
                            <Container sx={{ px: { xs: 1, sm: 2 } }}>
                              <Box
                                sx={{
                                  position: "relative",
                                  width: "100%",
                                  height: "24px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                }}
                              >
                                <Box
                                  sx={{
                                    position: "absolute",
                                    top: "50%",
                                    left: 0,
                                    right: 0,
                                    height: "3px",
                                    backgroundColor: "#E0E0E0",
                                    zIndex: 0,
                                  }}
                                />

                                <Box
                                  sx={{
                                    position: "absolute",
                                    top: "50%",
                                    left: 0,
                                    width: `${
                                      ((trackOrder?.tracking_steps
                                        ?.tracking_step_count || 0) /
                                        (trackOrder?.tracking_steps
                                          ?.tracking_steps?.length || 1)) *
                                      100
                                    }%`,
                                    height: "3px",
                                    backgroundColor: "#00C29B",
                                    zIndex: 1,
                                  }}
                                />
                                {trackOrder?.tracking_steps?.tracking_steps?.map(
                                  (step, index) => (
                                    <Box
                                      key={index}
                                      sx={{
                                        width: "14px",
                                        height: "14px",
                                        borderRadius: "50%",
                                        backgroundColor:
                                          index <
                                          (trackOrder?.tracking_steps
                                            ?.tracking_step_count || 0)
                                            ? "#00C29B"
                                            : "#fff",
                                        border: "2px solid #00C29B",
                                        zIndex: 2,
                                      }}
                                    />
                                  )
                                )}
                              </Box>
                            </Container>
                            <Container sx={{ mt: 1, px: { xs: 1, sm: 2 } }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  flexWrap: "wrap",
                                }}
                              >
                                {trackOrder?.tracking_steps?.tracking_steps?.map(
                                  (step, index) => (
                                    <Box
                                      key={`label-${index}`}
                                      sx={{
                                        width: `${
                                          100 /
                                          (trackOrder?.tracking_steps
                                            ?.tracking_steps?.length || 1)
                                        }%`,
                                        textAlign: "center",
                                        mt: 1,
                                      }}
                                    >
                                      <Typography
                                        variant="body2"
                                        sx={{
                                          color:
                                            index <
                                            (trackOrder?.tracking_steps
                                              ?.tracking_step_count || 0)
                                              ? "#00C29B"
                                              : "#9E9E9E",
                                          fontWeight:
                                            index <
                                            (trackOrder?.tracking_steps
                                              ?.tracking_step_count || 0)
                                              ? 600
                                              : 400,
                                          fontSize: { xs: "10px", sm: "12px" },
                                        }}
                                      >
                                        {step.title}
                                      </Typography>
                                    </Box>
                                  )
                                )}
                              </Box>
                            </Container>
                          </Box>
                        </Box>
                      </Grid>
                    </Box>
                  )}
                  <Typography
                    variant="h6"
                    paddingLeft={3}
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
                             {t("invoiceDetails.unitPrice")}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontWeight: "bold",
                              borderBottom: "1px solid rgb(228, 227, 227)",
                              color: "gray",
                            }}
                          >
                            {t("invoiceDetails.vatRate")}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontWeight: "bold",
                              borderBottom: "1px solid rgb(228, 227, 227)",
                              color: "gray",
                            }}
                          >
                            {t("invoiceDetails.amount")}
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              fontWeight: "bold",
                              borderBottom: "1px solid rgb(228, 227, 227)",
                              color: "gray",
                            }}
                          >
                             {t("invoiceDetails.productRating")}
                          </TableCell>
                        </TableRow>
                        {userSingleOrder?.items?.length > 0 ? (
                          userSingleOrder.items.map((item, index) => (
                            <TableRow
                              key={index}
                              sx={{
                                borderBottom: "1px solid rgb(228, 227, 227)",
                              }}
                            >
                              <TableCell sx={{ border: "none" }}>
                                {item.name || "N/A"}
                              </TableCell>
                              <TableCell sx={{ border: "none" }}>
                                {userSingleOrder?.order_type}
                              </TableCell>
                              <TableCell align="right" sx={{ border: "none" }}>
                                {item.unit_price.toFixed(2)} €
                              </TableCell>
                              <TableCell align="right" sx={{ border: "none" }}>
                                {userSingleOrder?.pricing.vatRate.toFixed(2)} €
                              </TableCell>
                              <TableCell align="right" sx={{ border: "none" }}>
                                {item.subtotal.toFixed(2)} €
                              </TableCell>
                              <TableCell align="right" sx={{ border: "none" }}>
                                <Button
                                  variant="contained"
                                  onClick={() => {
                                    setProductId(item?.product_id);
                                    setProductDialogOpen(true);
                                  }}
                                  sx={{
                                    backgroundColor: "#00C29B",
                                    "&:hover": {
                                      backgroundColor: "#00C29B",
                                      boxShadow: "none",
                                    },
                                    boxShadow: "none",
                                    borderRadius: "10px",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    textTransform: "none",
                                  }}
                                >
                                  {t("invoiceDetails.rateUs")}
                                </Button>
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
                            {t("invoiceDetails.subtotal")}
                          </Typography>
                        </Grid>
                        <Grid item xs={6} textAlign="end">
                          <Typography variant="body1" fontWeight="bold">
                            {userSingleOrder?.pricing?.subtotal.toFixed(2)} €
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body1" mt={2}>
                            {t("invoiceDetails.discount")}
                          </Typography>
                        </Grid>
                        <Grid item xs={6} textAlign="end">
                          <Typography variant="body1" mt={2}>
                            {userSingleOrder?.pricing?.discount.toFixed(2)} €
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body1" mt={2}>
                            {t("invoiceDetails.taxAmt")}:
                          </Typography>
                        </Grid>
                        <Grid item xs={6} textAlign="end">
                          <Typography variant="body1" mt={2}>
                            {userSingleOrder?.pricing?.vatRate.toFixed(2)} €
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
                             {t("invoiceDetails.totalAmt")}:
                          </Typography>
                        </Grid>
                        <Grid item xs={6} textAlign="end">
                          <Typography variant="body1" fontWeight="bold">
                            {userSingleOrder?.pricing?.total_price.toFixed(2)} €
                          </Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>

                  {trackOrder?.category !== "Product Purchase" && (
                    <Box
                      display="flex"
                      justifyContent="flex-end"
                      flexWrap="wrap"
                    >
                      <Button
                        variant="contained"
                        onClick={handleOpenTicketDialog}
                        sx={{
                          fontSize: "16px",
                          borderRadius: "10px",
                          fontWeight: "600",
                          backgroundColor: "#00C29B",
                          width: "200px",
                          fontFamily: "Montserrat",
                          textTransform: "none",
                          boxShadow: "none",
                          "&:hover": {
                            boxShadow: "none",
                          },
                        }}
                      >
                        {t("invoiceDetails.raiseTicket")}
                      </Button>
                    </Box>
                  )}

                  {trackOrder?.category === "Product Purchase" && (
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      flexWrap="wrap"
                      gap={2}
                    >
                      <Box>
                        <Button
                          variant="contained"
                          onClick={() => setConfirmationOpen(true)}
                          sx={{
                            backgroundColor: "#00C29B",
                            "&:hover": {
                              backgroundColor: "#00C29B",
                            },
                            borderRadius: "10px",
                            fontSize: "16px",
                            fontWeight: "600",
                            textTransform: "none",
                          }}
                        >
                          {t("invoiceDetails.orderProblem")}
                        </Button>
                      </Box>
                      <Box
                        display="flex"
                        gap={2}
                        justifyContent="flex-end"
                        flexWrap="wrap"
                      >
                        <Button
                          variant="contained"
                          onClick={handleOpenTicketDialog}
                          sx={{
                            fontSize: "16px",
                            borderRadius: "10px",
                            fontWeight: "600",
                            backgroundColor: "#00C29B",
                            width: "200px",
                            fontFamily: "Montserrat",
                            textTransform: "none",
                          }}
                        >
                          {t("invoiceDetails.raiseTicket")}
                        </Button>
                        <Button
                          variant="contained"
                          onClick={handleOrderCancel}
                          sx={{
                            fontSize: "16px",
                            borderRadius: "10px",
                            fontWeight: "600",
                            backgroundColor: "red",
                            width: "200px",
                            fontFamily: "Montserrat",
                            textTransform: "none",
                          }}
                        >
                          {t("invoiceDetails.cancelOrder")}
                        </Button>
                      </Box>
                    </Box>
                  )}
                </Grid>
              </Grid>
            )}
          </Box>
          <Dialog
            open={openCancelDialog}
            onClose={() => setOpenCancelDialog(false)}
            fullWidth
            maxWidth="sm"
          >
            <DialogTitle
              sx={{
                textAlign: "center",
                position: "relative",
                paddingRight: "40px",
              }}
            >
              <Typography fontWeight={600}>{t("invoiceDetails.reasonforCancel")}</Typography>
              <IconButton
                aria-label="close"
                onClick={() => setOpenCancelDialog(false)}
                sx={{
                  position: "absolute",
                  right: 8,
                  top: 8,
                  color: (theme) => theme.palette.grey[500],
                }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent>
              <FormControl component="fieldset">
                <RadioGroup
                  value={selectedReason}
                  onChange={(e) => setSelectedReason(e.target.value)}
                >
                  {reasonData.map((reason) => (
                    <FormControlLabel
                      key={reason.id}
                      value={reason.value}
                      control={
                        <Radio
                          sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B",
                            },
                          }}
                        />
                      }
                      label={reason.value}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </DialogContent>
            <DialogActions sx={{ display: "flex", justifyContent: "center" }}>
              <Button
                sx={{
                  backgroundColor: "#00C29B",
                  borderRadius: "8px",
                  textTransform: "none",
                  color: "white !important",
                  "&:hover": {
                    color: "white",
                  },
                  width: "200px",
                }}
                disabled={!selectedReason}
                onClick={() => {
                  setLoadingCancel(true);
                  const payload = {
                    cancel_reasons: selectedReason,
                  };
                  // console.log("Cancelling with payload:", payload);
                  dispatch(
                    orderCancelRequest(order_id, payload, (response, error) => {
                      if (response?.status === true) {
                        setLoadingCancel(false);
                        toast.success(response?.message);
                        setOpenCancelDialog(false);
                        setIsLoading(true);
                        dispatch(
                          getTrackOrderDetails(order_id, (response, error) => {
                            setIsLoading(false);
                            if (response?.statusCode === 200) {
                              setTrackOrder(response?.data);
                            } else {
                              toast.error(
                                "Failed to fetch updated order details."
                              );
                            }
                          })
                        );
                      } else {
                        toast.error(response?.message);
                      }
                    })
                  );
                }}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  t("buttons.submit")
                )}
              </Button>
            </DialogActions>
          </Dialog>
          <AddUserTicketManagement
            open={openTicketDialog}
            onClose={handleCloseTicketDialog}
          />
          <ReviewDialog
            companyData={companyData}
            open={reviewDialogOpen}
            onClose={() => setReviewDialogOpen(false)}
          />
          <ProductDialog
            open={productDialogOpen}
            product_id={product_id}
            onClose={() => setProductDialogOpen(false)}
          />
          <OrderReceived
            open={confirmationOpen}
            onClose={() => setConfirmationOpen(false)}
            data={data}
          />
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default SingleOrderDetail;
