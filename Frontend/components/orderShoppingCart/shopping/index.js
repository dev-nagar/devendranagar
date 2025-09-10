import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  IconButton,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TableHead,
  Paper,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  Container,
  DialogActions,
  InputBase,
  Radio,
  CardContent,
} from "@mui/material";
import { FaPlus, FaMinus } from "react-icons/fa";
import CartDetails from "../cartDetails";
import { getUserCartDataByCompany } from "@/store/shoppingCartListByCompany/action";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addCart } from "@/store/addCart/action";
import { RxCross2 } from "react-icons/rx";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { addNote, fetchPromoCode } from "@/store/promoCode/action";
import { useRouter } from "next/navigation";

const OrderCard = ({ cartData }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [cartListByCompany, setCartListByCompany] = useState();
  const [showCartDetails, setShowCartDetails] = useState(true);
  const [loadingItems, setLoadingItems] = useState({});
  const [openDialog, setIsDialogOpen] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [promoCode, setPromoCode] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState({});
  const [subTotalPrice, setSubTotalPrice] = useState(0);
  const [totalDiscountPrice, setTotalDiscountPrice] = useState(0);
  const [totalVatRatePrice, setTotalVatRatePrice] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const filteredPromoCodes =
    promoCode?.filter((promo) =>
      promo.promocode?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const [values, setValues] = useState({
    selectedPromoCode: null,
  });
  const [orderLoding, setOrderLoding] = useState(false);

  const handleViewBasket = async (item) => {
    setLoading((prev) => ({ ...prev, [item.company.company_id]: true }));
    try {
      const payload = {
        company_id: item.company.company_id,
        category_id: item.category_id,
      };
      dispatch(
        getUserCartDataByCompany(payload, (response, error) => {
          setLoading((prev) => ({ ...prev, [item.company.company_id]: false }));
          if (response?.statusCode === 200) {
            setCartListByCompany(response);
            setShowCartDetails(false);
            setSubTotalPrice(response?.cart_by_order_type?.subtotal);
            setTotalDiscountPrice(
              response?.cart_by_order_type?.discount_applied
            );
            setTotalVatRatePrice(response?.cart_by_order_type?.vat_rate);
            setTotalPrice(response?.cart_by_order_type?.total_price);
          } else {
            console.error("Failed to fetch cart data:", error);
            toast.error(response?.message || "Failed to load cart");
          }
        })
      );
    } catch (err) {
      console.error("An unexpected error occurred:", err);
      toast.error(err.message || "An error occurred");
    }
  };

  const handleQuantityChange = async (
    itemId,
    productId,
    currentQuantity,
    item,
    action
  ) => {
    try {
      if (action === "decrement" && currentQuantity <= 1) {
        return;
      }
      setLoadingItems((prev) => ({ ...prev, [itemId]: true }));

      const newQuantity =
        action === "increment"
          ? currentQuantity + 1
          : Math.max(1, currentQuantity - 1);

      var payload = {};
      if (item?.category_slug == "food_drink") {
        const extraProducts = Array.isArray(item.extra_products)
          ? item.extra_products.map((extra) => extra.id)
          : [];

        const extraToppings = Array.isArray(item.extra_toppings)
          ? item.extra_toppings.map((extra) => extra.id)
          : [];

        payload = {
          product_id: productId,
          company_id: cartListByCompany.company_id,
          quantity: newQuantity,
          order_type_key: item.order_type,
          extra_products: extraProducts,
          extra_toppings: extraToppings,
        };
      } else {
        payload = {
          product_id: productId,
          company_id: cartListByCompany.company_id,
          quantity: newQuantity,
          order_type_key: item.order_type,
          product_size_id: item?.selected_size.id,
          color_variant_id: item?.selected_color.id,
        };
      }

      dispatch(
        addCart(payload, (response, error) => {
          setLoadingItems((prev) => ({ ...prev, [itemId]: false }));
          if (error || !response?.status) {
            toast.error(
              error?.message || response?.message || "Failed to update cart"
            );
            return;
          }
          if (response?.status === true || response?.statusCode === 200) {
            toast.success(response.message || "Cart updated successfully");

            const item = {
              company: {
                company_id: cartListByCompany.company_id,
              },
              category_id:
                cartListByCompany?.cart_by_order_type?.items[0]?.product
                  ?.categoryId,
            };
            handleViewBasket(item);
          } else {
            toast.error(response?.message || "Failed to update cart");
          }
        })
      );
    } catch (err) {
      setLoadingItems((prev) => ({ ...prev, [itemId]: false }));
      console.error("Error updating cart:", err);
      toast.error("An error occurred while updating cart");
    }
  };

  const onBack = () => {
    setShowCartDetails(true);
  };

  const handlePromoCode = () => {
    setIsDialogOpen(true);
    const payload = {
      company_id: cartListByCompany.company_id,
    };

    try {
      dispatch(
        fetchPromoCode(payload, (response, error) => {
          if (response.status === true && response.statusCode === 200) {
            setPromoCode(response.data);
          } else {
            console.error("error promocode");
          }
        })
      );
    } catch (error) {
      toast.error("An error occurred during fetch promocode");
    }
  };

  const handlePostPromo = (id) => {
    const payload = {
      company_id: cartListByCompany.company_id,
      order_type_key: cartListByCompany.cart_by_order_type.key,
      promo_code: id,
    };

    try {
      dispatch(
        addNote(payload, (response, error) => {
          if (response.status === true && response.statusCode === 200) {
            toast.success(response.message);
            setNoteText("");
          } else {
            toast.error(response?.message || "Failed to add note");
          }
        })
      );
    } catch (error) {
      toast.error("An error occurred while adding note");
    }
  };

  const handleNote = () => {
    setOpenPopup(true);
  };
  const handleClosePopup = () => {
    setOpenPopup(false);
  };

  const handleClosefilterDialog = () => {
    setIsDialogOpen(false);
  };

  const handleAddNote = (order_type) => {
    const filterData = [
      { id: 1, name: "Onsite" },
      { id: 2, name: "Click and Collect" },
      { id: 3, name: "Delivery" },
    ];
    const item = filterData.find((obj) => obj.name === order_type);

    const payload = {
      company_id: cartListByCompany.company_id,
      note: noteText.trim(),
      order_type_key: item?.id,
    };

    try {
      dispatch(
        addNote(payload, (response, error) => {
          if (response.status === true && response.statusCode === 200) {
            toast.success(response.message);
            setNoteText("");
            handleClosePopup();
          } else {
            toast.error(response?.message || "Failed to add note");
          }
        })
      );
    } catch (error) {
      toast.error("An error occurred while adding note");
    }
  };

  const orderClick = (orderTypeKey) => {
    const cartOrderType = orderTypeKey;
    setOrderLoding(true);
    if (!cartOrderType) {
      toast.error("No order type found in cart data");
      setOrderLoding(false);
      return;
    }
    if (cartOrderType === "2") {
      router.push(
        `/orderYourWay/customerDetail?companyId=${encodeURIComponent(
          cartListByCompany.company_id
        )}&orderType=${encodeURIComponent(
          orderTypeKey
        )}&categoryId=${encodeURIComponent(
          cartListByCompany?.cart_by_order_type?.items[0]?.product?.categoryId
        )}`
      );
      setOrderLoding(false);
    } else if (cartOrderType === "1") {
      router.push(
        `/bookAppointment?companyId=${encodeURIComponent(
          cartListByCompany.company_id
        )}&orderType=${encodeURIComponent(
          orderTypeKey
        )}&categoryId=${encodeURIComponent(
          cartListByCompany?.cart_by_order_type?.items[0]?.product?.categoryId
        )}`
      );
      setOrderLoding(false);
    } else if (cartOrderType === "3") {
      router.push(
        `/deliveryAddress?companyId=${encodeURIComponent(
          cartListByCompany.company_id
        )}&orderType=${encodeURIComponent(
          orderTypeKey
        )}&categoryId=${encodeURIComponent(
          cartListByCompany?.cart_by_order_type?.items[0]?.product?.categoryId
        )}`
      );
      setOrderLoding(false);
    } else {
      setOrderLoding(false);
      console.error("Unknown order type:", cartOrderType);
    }
  };

  const handleStartShopping = () => {
    router.push("/reels");
  };

  return (
    <>
      {showCartDetails ? (
        <CartDetails
          onViewBasket={handleViewBasket}
          cartData={cartData}
          loading={loading}
        />
      ) : (
        <>
          {cartListByCompany?.cart_by_order_type?.items?.length > 0 ? (
            <Box
              sx={{
                width: "100%",
                margin: "auto",
                padding: 2,
                borderRadius: 2,
                backgroundColor: "#fff",
              }}
            >
              <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                  backgroundColor: "#fff",
                  borderRadius: "none !important",
                  width: "100%",
                  overflowX: "auto",
                }}
              >
                <Table
                  sx={{
                    minWidth: 320,
                    width: "100%",
                    textAlign: "start",
                    boxShadow: "var(--Paper-shadow)",
                    border: "1px solid #e4e3e3",
                    "@media (max-width:600px)": {
                      minWidth: 320,
                    },
                  }}
                  size="small"
                >
                  <TableHead>
                    <TableRow
                      sx={{ borderBottom: "1px solid #e4e3e3", height: 50 }}
                    >
                      <TableCell
                        sx={{
                          padding: { xs: "2px 4px", sm: "4px 8px" },
                          fontSize: { xs: 12, sm: 15 },
                          fontWeight: "bold",
                          paddingTop: "4px",
                          paddingBottom: "4px",
                          width: { xs: "30%", sm: "40%" },
                          borderBottom: "none",
                        }}
                      ></TableCell>
                      <TableCell
                        sx={{
                          fontSize: { xs: 12, sm: 15 },
                          fontWeight: "bold",
                          textAlign: "left",
                          paddingTop: "4px",
                          paddingBottom: "4px",
                          width: { xs: "15%", sm: "15%" },
                          borderBottom: "none",
                          textAlign: "end",
                        }}
                      >
                        Price
                      </TableCell>
                      <TableCell
                        sx={{
                          fontSize: { xs: 12, sm: 15 },
                          fontWeight: "bold",
                          textAlign: "left",
                          paddingTop: "4px",
                          paddingBottom: "4px",
                          width: { xs: "20%", sm: "20%" },
                          borderBottom: "none",
                          textAlign: "center",
                        }}
                      >
                        Qty
                      </TableCell>
                      <TableCell
                        sx={{
                          fontSize: { xs: 12, sm: 15 },
                          fontWeight: "bold",
                          textAlign: "left",
                          paddingTop: "4px",
                          paddingBottom: "4px",
                          width: { xs: "25%", sm: "25%" },
                          borderBottom: "none",
                          textAlign: "end",
                        }}
                      >
                        Total price
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {cartListByCompany?.cart_by_order_type?.items?.map(
                      (item) => (
                        <TableRow
                          key={item.id}
                          sx={{ borderBottom: "1px solid #e4e3e3" }}
                        >
                          <TableCell>
                            <Box display="flex" alignItems="flex-start">
                              <img
                                src={
                                  item.ProductImage ||
                                  "/assets/Images/dummy-image.png"
                                }
                                alt={item.product.productname}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  maxWidth: "120px",
                                  maxHeight: "120px",
                                  borderRadius: "8px",
                                  marginRight: "10px",
                                }}
                              />
                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                }}
                              >
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontWeight: "bold",
                                    marginBottom: 0.5,
                                    fontSize: { xs: 13, sm: 16 },
                                    wordBreak: "break-word",
                                    textAlign: "left",
                                  }}
                                >
                                  {item.product.productname}
                                </Typography>
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                  }}
                                >
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{
                                      marginBottom: 0.5,
                                      fontSize: { xs: 10, sm: 12 },
                                    }}
                                  >
                                    {item.order_type}
                                  </Typography>
                                  <Box
                                    sx={{
                                      width: 12,
                                      height: 12,
                                      borderRadius: "50%",
                                      backgroundColor: item.status,
                                      display: "inline-block",
                                      marginBottom: 0.5,
                                    }}
                                  />
                                </Box>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography
                              variant="h6"
                              sx={{
                                fontSize: { xs: 13, sm: 16 },
                                textAlign: "end",
                              }}
                            >
                              {item.price} €
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Box display="flex" justifyContent="center">
                              <Button
                                size="small"
                                sx={{
                                  width: { xs: "28px", sm: "40px" },
                                  minWidth: { xs: "28px", sm: "40px" },
                                  height: { xs: "28px", sm: "40px" },
                                  borderRadius: "8px 0px 0px 8px",
                                  borderRight: "1px solid #D9D9D9D1",
                                  color: "black",
                                  fontSize: { xs: "14px", sm: "18px" },
                                  backgroundColor: "white",
                                  padding: 0,
                                  border: "1px solid #D9D9D9D1",
                                }}
                                onClick={() =>
                                  handleQuantityChange(
                                    item.id,
                                    item.product.id,
                                    item?.quantity,
                                    item,
                                    "decrement"
                                  )
                                }
                                disabled={item?.quantity <= 1}
                              >
                                <FaMinus size={12} />
                              </Button>
                              <Box
                                sx={{
                                  width: { xs: "28px", sm: "40px" },
                                  minWidth: { xs: "28px", sm: "40px" },
                                  height: { xs: "28px", sm: "40px" },
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: "black",
                                  fontWeight: "bold",
                                  fontSize: { xs: "14px", sm: "18px" },
                                  backgroundColor: "white",
                                  padding: 0,
                                  border: "1px solid #D9D9D9D1",
                                }}
                              >
                                {loadingItems[item.id] ? (
                                  <CircularProgress
                                    size={15}
                                    sx={{ color: "#00C29B" }}
                                  />
                                ) : (
                                  item?.quantity
                                )}
                              </Box>
                              <Button
                                size="small"
                                sx={{
                                  width: { xs: "28px", sm: "40px" },
                                  minWidth: { xs: "28px", sm: "40px" },
                                  height: { xs: "28px", sm: "40px" },
                                  border: "1px solid #D9D9D9D1",
                                  color: "black",
                                  fontSize: { xs: "14px", sm: "18px" },
                                  backgroundColor: "white",
                                  padding: 0,
                                  borderRadius: "0px 8px 8px 0px",
                                }}
                                onClick={() =>
                                  handleQuantityChange(
                                    item.id,
                                    item.product.id,
                                    item?.quantity,
                                    item,
                                    "increment"
                                  )
                                }
                                disabled={
                                  item?.quantity >= item.product.quantity
                                }
                              >
                                <FaPlus size={12} />
                              </Button>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography
                              variant="h6"
                              sx={{
                                fontSize: { xs: 13, sm: 16 },
                                textAlign: "end",
                              }}
                            >
                              {(item.price * item?.quantity).toFixed(2)} €
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box
                sx={{
                  textAlign: "end",
                  marginTop: 2,
                  borderRadius: "none",
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: "end",
                  justifyContent: "end",
                  gap: 2,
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
                        Subtotal
                      </Typography>
                    </Grid>
                    <Grid item xs={6} textAlign="end">
                      <Typography variant="body1" fontWeight="bold">
                        {subTotalPrice.toFixed(2)}€
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body1" mt={2}>
                        Discount
                      </Typography>
                    </Grid>
                    <Grid item xs={6} textAlign="end">
                      <Typography variant="body1" mt={2}>
                        {totalDiscountPrice.toFixed(2)}€
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body1" mt={2}>
                        Vat Rate
                      </Typography>
                    </Grid>
                    <Grid item xs={6} textAlign="end">
                      <Typography variant="body1" mt={2}>
                        {totalVatRatePrice.toFixed(2)}€
                      </Typography>
                    </Grid>
                  </Grid>
                  <Grid
                    container
                    sx={{
                      mt: 2,
                      borderTop: "1px solid rgb(228, 227, 227)",
                      pt: 1,
                      pb: 0,
                    }}
                  >
                    <Grid item xs={6}>
                      <Typography variant="body1" fontWeight="bold">
                        Total Amt
                      </Typography>
                    </Grid>
                    <Grid item xs={6} textAlign="end">
                      <Typography variant="body1" fontWeight="bold">
                        {totalPrice.toFixed(2)}€
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Box>

              <Box
                sx={{
                  textAlign: "center",
                  marginTop: 2,
                  borderRadius: "none",
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <Typography
                  onClick={handlePromoCode}
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: 11, sm: 15 },
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  Add a promo code{" "}
                  <ArrowForwardIosIcon fontSize="small" sx={{ ml: 0.5 }} />
                </Typography>
                <Typography
                  onClick={handleNote}
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: 11, sm: 15 },
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  Add a note{" "}
                  <ArrowForwardIosIcon fontSize="small" sx={{ ml: 0.5 }} />
                </Typography>
              </Box>

              <Box
                sx={{
                  textAlign: "center",
                  marginTop: 2,
                  borderRadius: "none",
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: { xs: "space-between", sm: "flex-end" },
                    alignItems: "center",
                    flexDirection: "row",
                    flexWrap: "nowrap",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      backgroundColor: "#C2C2C242",
                      width: { xs: "auto", sm: 200 },
                      height: 50,
                      textTransform: "none",
                      color: "black",
                      boxShadow: "none",
                    }}
                    onClick={onBack}
                  >
                    Back
                  </Button>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      backgroundColor: orderLoding
                        ? "#00C29B !important"
                        : "#00C29B !important",
                      width: { xs: "auto", sm: 200 },
                      height: 50,
                      textTransform: "none",
                      color: "#fff",
                    }}
                    onClick={() => {
                      const orderTypeKey =
                        cartListByCompany?.cart_by_order_type?.key?.toString();
                      if (orderTypeKey) {
                        orderClick(orderTypeKey);
                      } else {
                        toast.error("No valid order type found");
                        console.error(
                          "Missing order type key in cart data:",
                          cartListByCompany
                        );
                      }
                    }}
                    disabled={orderLoding}
                  >
                    {orderLoding ? (
                      <CircularProgress size={24} sx={{ color: "#fff" }} />
                    ) : (
                      "Order"
                    )}
                  </Button>
                </Box>
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "50vh",
                textAlign: "center",
                backgroundColor: "#fff",
                padding: 2,
                borderRadius: 2,
              }}
            >
              <img
                src="/assets/Images/EmptyCartNew.png"
                alt="Empty Cart"
                style={{
                  width: "100%",
                  maxWidth: "300px",
                  height: "auto",
                  marginBottom: "20px",
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  marginBottom: 2,
                  color: "#666",
                }}
              >
                Your cart is empty
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: "#00C29B",
                  color: "#fff",
                  textTransform: "none",
                  padding: "10px 20px",
                  "&:hover": {
                    backgroundColor: "#00a383",
                  },
                }}
                onClick={handleStartShopping}
              >
                Start Shopping
              </Button>
            </Box>
          )}
          <Dialog
            open={openDialog}
            onClose={handleClosefilterDialog}
            fullWidth
            maxWidth="sm"
            style={{ marginTop: "60px" }}
          >
            <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography variant="h6" fontWeight="bold">
                  Add promo code
                </Typography>
                <RxCross2
                  className="cross-logo"
                  onClick={handleClosefilterDialog}
                  style={{ cursor: "pointer" }}
                />
              </Box>
            </DialogTitle>
            <DialogContent>
              <Container
                maxWidth="md"
                sx={{
                  mt: 0,
                  mb: 4,
                  p: { xs: 0, md: 2, sm: 3 },
                  bgcolor: "white",
                  boxShadow: 0,
                  borderRadius: 2,
                }}
                style={{ marginBottom: "0px" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#ffff",
                    borderRadius: "10px",
                    padding: "5px 10px",
                    width: "100%",
                    border: "1px solid #00000038",
                  }}
                >
                  <InputBase
                    placeholder="Search here..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    sx={{
                      flex: 1,
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  />
                  <img
                    src="/assets/icons/icons8-search-24.png"
                    alt="Search Icon"
                    width={30}
                    height={30}
                    style={{
                      marginLeft: "auto",
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    paddingTop: "20px",
                    maxHeight: "300px",
                    overflowY: "auto",
                  }}
                >
                  {filteredPromoCodes?.length > 0 ? (
                    filteredPromoCodes.map((promo) => (
                      <Box
                        key={promo.id}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          mb: 2,
                          gap: "10px",
                        }}
                      >
                        <Radio
                          name="promo-code-selection"
                          checked={values.selectedPromoCode === promo.id}
                          onChange={() => {
                            setValues((prev) => ({
                              ...prev,
                              selectedPromoCode: promo.id,
                            }));
                          }}
                          sx={{
                            color: "#00C29B",
                            "&.Mui-checked": {
                              color: "#00C29B",
                            },
                            padding: "0 9px 0 0",
                          }}
                        />
                        <Box sx={{ width: "100%" }}>
                          <Typography
                            variant="body1"
                            sx={{
                              color: "#000",
                              fontFamily: "Montserrat",
                            }}
                          >
                            {promo.title}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              color: "#000",
                              fontFamily: "Montserrat",
                            }}
                          >
                            {promo.description}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              color: "#000",
                              fontFamily: "Montserrat",
                            }}
                          >
                            {promo.promocode}
                          </Typography>
                        </Box>
                        <Box sx={{ textAlign: "end", width: "100%" }}>
                          <img
                            src={promo.image}
                            style={{
                              width: "50px",
                              height: "50px",
                              borderRadius: "50px",
                            }}
                          />
                        </Box>
                      </Box>
                    ))
                  ) : (
                    <Typography
                      sx={{ color: "#666", textAlign: "center", py: 2 }}
                    >
                      No promo codes found
                    </Typography>
                  )}
                </Box>
              </Container>
              <Grid item xs={12} textAlign="center">
                <DialogActions
                  sx={{
                    justifyContent: "center",
                    mt: 2,
                  }}
                >
                  <Button
                    onClick={handleClosefilterDialog}
                    variant="outlined"
                    sx={{
                      color: "#fff",
                      backgroundColor: "red",
                      borderColor: "red",
                      "&:hover": {
                        backgroundColor: "red",
                        borderColor: "red",
                      },
                      mr: 2,
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    color="success"
                    onClick={() => {
                      if (values.selectedPromoCode) {
                        handlePostPromo(values.selectedPromoCode);
                        handleClosefilterDialog();
                      }
                    }}
                    disabled={!values.selectedPromoCode}
                    sx={{
                      textTransform: "none",
                      maxWidth: "100px",
                    }}
                  >
                    Apply
                  </Button>
                </DialogActions>
              </Grid>
            </DialogContent>
          </Dialog>
          <Dialog
            open={openPopup}
            onClose={handleClosePopup}
            fullWidth
            maxWidth="sm"
            style={{ marginTop: "60px" }}
          >
            <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography variant="h6" fontWeight="bold">
                  Add Note
                </Typography>
                <RxCross2
                  className="cross-logo"
                  onClick={handleClosePopup}
                  style={{ cursor: "pointer" }}
                />
              </Box>
            </DialogTitle>
            <DialogContent>
              <Container
                maxWidth="auto"
                sx={{
                  mt: 0,
                  mb: 4,
                  p: { xs: 0, md: 2, sm: 3 },
                  bgcolor: "white",
                  boxShadow: 0,
                  borderRadius: 2,
                  width: "100%",
                }}
                style={{ marginBottom: "0px" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#ffff",
                    borderRadius: "10px",
                    padding: "5px 10px",
                    width: "100%",
                    border: "1px solid #00000038",
                  }}
                >
                  <InputBase
                    placeholder="Enter note"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    multiline
                    sx={{
                      flex: 1,
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  />
                </Box>
              </Container>
              <Grid item xs={12} textAlign="center">
                <DialogActions
                  sx={{
                    justifyContent: "center",
                    mt: 2,
                  }}
                >
                  <Button
                    onClick={() => {
                      setNoteText("");
                      handleClosePopup();
                    }}
                    variant="outlined"
                    sx={{
                      color: "#fff",
                      backgroundColor: "red",
                      borderColor: "red",
                      "&:hover": {
                        backgroundColor: "red",
                        borderColor: "red",
                      },
                      mr: 2,
                    }}
                  >
                    Cancel
                  </Button>
                  {cartListByCompany?.cart_by_order_type?.items.length > 0 && (
                    <Button
                      variant="contained"
                      color="success"
                      sx={{
                        textTransform: "none",
                        maxWidth: "100px",
                      }}
                      onClick={() =>
                        handleAddNote(
                          cartListByCompany.cart_by_order_type.items[0]
                            .order_type
                        )
                      }
                      disabled={!noteText.trim()}
                    >
                      Add
                    </Button>
                  )}
                </DialogActions>
              </Grid>
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  );
};

export default OrderCard;
