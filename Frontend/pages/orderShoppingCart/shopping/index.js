"use client";

import { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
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
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import CartDetails from "../cartDetails";
import { getUserCartDataByCompany } from "@/store/shoppingCartListByCompany/action";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addCart } from "@/store/addCart/action";
import { RxCross2 } from "react-icons/rx";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { addNote, fetchPromoCode } from "@/store/promoCode/action";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

const OrderCard = ({ cartData }) => {
  const { t } = useTranslation();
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
  const [totalQuantity, setotalQuantity] = useState(0);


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

            setotalQuantity(response?.cart_by_order_type?.total_quantity)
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

  const handleDeleteItem = async (itemId, productId, item) => {
    try {
      setLoadingItems((prev) => ({ ...prev, [itemId]: true }));

      const payload = {
        product_id: productId,
        company_id: cartListByCompany.company_id,
        quantity: 0,
        order_type_key: item.order_type,
        product_size_id: item?.selected_size?.id,
        color_variant_id: item?.selected_color?.id,
      };

      dispatch(
        addCart(payload, (response, error) => {
          setLoadingItems((prev) => ({ ...prev, [itemId]: false }));
          if (error || !response?.status) {
            toast.error(
              error?.message || response?.message || "Failed to delete item"
            );
            return;
          }
          if (response?.status === true || response?.statusCode === 200) {
            toast.success(response.message || "Item deleted successfully");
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
            toast.error(response?.message || "Failed to delete item");
          }
        })
      );
    } catch (err) {
      setLoadingItems((prev) => ({ ...prev, [itemId]: false }));
      console.error("Error deleting item:", err);
      toast.error("An error occurred while deleting item");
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

  const handleClosefilterDialog = (e) => {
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
            <>
              <Box
                sx={{
                  width: "100%",
                  margin: "auto",
                  padding: 2,
                  borderRadius: 2,
                  backgroundColor: "#fff",
                }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} md={8}>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      {cartListByCompany?.cart_by_order_type?.items?.map((item) => (
                        <Box
                          key={item.id}
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 2,
                            padding: 2,
                            border: "1px solid #e4e3e3",
                            borderRadius: 1,
                            backgroundColor: "#fff",
                            flexDirection: { xs: "column", sm: "row" },
                          }}
                        >
                          <Box sx={{ flexShrink: 0 }}>
                            <img
                              src={
                                item.ProductImage ||
                                "/assets/Images/dummy-image.png" ||
                                "/placeholder.svg"
                              }
                              alt={item.product.productname}
                              style={{
                                width: "120px",
                                height: "120px",
                                borderRadius: "8px",
                                objectFit: "cover",
                              }}
                            />
                          </Box>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: "bold",
                                marginBottom: 1,
                                fontSize: { xs: 14, sm: 16 },
                                wordBreak: "break-word",
                                lineHeight: 1.3,
                              }}
                            >
                              {item.product.productname}
                            </Typography>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                mb: 0,
                              }}
                            >
                              <Box
                                sx={{
                                  backgroundColor: "#FF9900",
                                  color: "white",
                                  padding: "2px 6px",
                                  borderRadius: "4px",
                                  fontSize: 11,
                                  fontWeight: "bold",
                                }}
                              >
                                {item.order_type}
                              </Box>
                            </Box>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: { xs: "start", sm: "flex-end" },
                              gap: 1,
                              minWidth: { xs: "100%", sm: "200px" },
                            }}
                          >
                            <Box display="flex" justifyContent="center">
                              {item.quantity === 1 ? (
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
                                    "&:hover": {
                                      backgroundColor: "#ffe6e6",
                                    },
                                  }}
                                  onClick={() =>
                                    handleDeleteItem(item.id, item.product.id, item)
                                  }
                                >
                                  <FaTrash size={12} />
                                </Button>
                              ) : (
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
                              )}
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
                                disabled={item?.quantity >= item.product.quantity}
                              >
                                <FaPlus size={12} />
                              </Button>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                gap: 1,
                                flexWrap: "wrap",
                                justifyContent: { xs: "flex-start", sm: "flex-end" },
                              }}
                            >
                              <Button
                                variant="text"
                                size="small"
                                sx={{
                                  color: "red",
                                  textTransform: "none",
                                  fontSize: 14,
                                  padding: "4px 8px",
                                  minWidth: "auto",
                                  "&:hover": {
                                    backgroundColor: "transparent",
                                    textDecoration: "underline",
                                  },
                                }}
                                onClick={() =>
                                  handleDeleteItem(item.id, item.product.id, item)
                                }
                              >
                                {t("favorites.delete")}
                              </Button>
                            </Box>

                            {/* Total Price */}
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: "bold",
                                fontSize: 15,
                                textAlign: { xs: "left", sm: "right" },
                                color: "#333",
                              }}
                            >
                              {t("orderDetails.total")}: € {(item.price).toFixed(2)}
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box
                      sx={{
                        position: { md: "sticky" },
                        // top: { md: 20 },
                        padding: 2,
                        // backgroundColor: "#f9f9f9",
                        borderRadius: 2,
                        border: "1px solid #e4e3e3",
                        minHeight: "160px",
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: "white",
                          borderRadius: "10px",
                          // padding: 2,
                          // border: "1px solid #e4e3e3",
                        }}
                      >
                        <Box sx={{ mb: 3 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              mb: 2,
                            }}
                          >
                            <Typography variant="body2">
                              {t("orderDetails.subtotal")}
                            </Typography>
                            <Typography variant="body2" fontWeight="bold">
                              {typeof subTotalPrice === "number" && !isNaN(subTotalPrice)
                                ? subTotalPrice.toFixed(2)
                                : "0.00"}€
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              mb: 2,
                            }}
                          >
                            <Typography variant="body2">
                              {t("createNewInvoice.quantity")}
                            </Typography>
                            <Typography variant="body2">
                              {totalQuantity} {t("orderDetails.qty")}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            borderTop: "1px solid #e4e3e3",
                            pt: 2,
                            // pb: 1,

                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <Typography variant="body1" fontWeight="bold">
                              {t("invoiceDetails.totalAmt")}
                            </Typography>
                            <Typography variant="body1" fontWeight="bold">
                              {typeof totalPrice === "number" && !isNaN(totalPrice)
                                ? totalPrice.toFixed(2)
                                : "0.00"}€
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                    </Box>
                    <Box
                      sx={{
                        borderRadius: 2,
                        border: "1px solid #e4e3e3",
                        mt: 1,
                        overflow: "hidden"
                      }} >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          // gap: 1,
                          // marginTop: "10px"

                        }}
                      >
                        <Box
                          onClick={handlePromoCode}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "12px 16px",
                            backgroundColor: "white",
                            // borderRadius: "8px",
                            // border: "1px solid #e4e3e3",
                            cursor: "pointer",
                            transition: "background-color 0.2s",
                            "&:hover": {
                              backgroundColor: "#f0f0f0",
                            },
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: "bold",
                              fontSize: 14,
                            }}
                          >
                            {t("orderAndShopping.addPromoCode")}
                          </Typography>
                          <ArrowForwardIosIcon fontSize="small" />
                        </Box>
                        <Box
                          onClick={handleNote}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "12px 16px",
                            backgroundColor: "white",
                            // borderRadius: "8px",
                            // border: "1px solid #e4e3e3",
                            cursor: "pointer",
                            transition: "background-color 0.2s",
                            "&:hover": {
                              backgroundColor: "#f0f0f0",
                            },
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: "bold",
                              fontSize: 14,
                            }}
                          >
                            {t("orderAndShopping.addNote")}
                          </Typography>
                          <ArrowForwardIosIcon fontSize="small" />
                        </Box>
                      </Box>

                    </Box>
                  </Grid>
                </Grid>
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
                      fontWeight: "bold",
                      "&:hover": { boxShadow: "none" },
                      boxShadow: "none"
                    }}
                    onClick={onBack}
                  >
                    {t("buttons.back")}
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
                      fontWeight: "bold",
                      boxShadow: "none",
                      "&:hover": { boxShadow: "none" },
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
                      t("orderAndShoppingCart.order")
                    )}
                  </Button>
                </Box>
              </Box>
            </>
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
                borderRadius: 2,
                p: 3,
              }}
            >
              <img
                src="/assets/Images/EmptyCartNew.png"
                alt="Empty Cart"
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "contain",
                  marginBottom: "20px",
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  color: "#333",
                  mb: 2,
                }}
              >
                {t("orderAndShoppingCart.emptyCart")}
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: "#00C29B",
                  color: "#fff",
                  textTransform: "none",
                  fontWeight: "bold",
                  padding: "10px 20px",
                }}
                onClick={() => router.push("/reels")}
              >
                {t("orderAndShoppingCart.startShopping")}
              </Button>
            </Box>
          )}

          <Dialog
            open={openDialog}
            onClose={(e) => handleClosefilterDialog(e)}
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
                  {t("orderAndShoppingCart.addPromoCode")}
                </Typography>
                <RxCross2
                  className="cross-logo"
                  onClick={(e) => handleClosefilterDialog(e)}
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
                    placeholder={t("orderAndShoppingCart.searchHere")}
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
                            src={promo.image || "/placeholder.svg"}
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
                      {t("orderAndShoppingCart.noPromoCodes")}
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
                    onClick={(e) => handleClosefilterDialog(e)}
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
                      textTransform: "none"
                    }}
                  >
                    {t("buttons.cancel")}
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
                    {t("buttons.apply")}
                  </Button>
                </DialogActions>
              </Grid>
            </DialogContent>
          </Dialog>
          <Dialog
            open={openPopup}
            onClose={(e) => handleClosePopup(e)}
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
                  {t("orderAndShoppingCart.addNote")}
                </Typography>
                <RxCross2
                  className="cross-logo"
                  onClick={(e) => handleClosePopup(e)}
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
                    placeholder={t("orderAndShoppingCart.enterNote")}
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
                    onClick={(e) => {
                      setNoteText("");
                      handleClosePopup(e);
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
                      textTransform: "none"
                    }}
                  >
                    {t("buttons.cancel")}
                  </Button>
                  {cartListByCompany?.cart_by_order_type?.items?.length > 0 && (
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
                      {t("buttons.add")}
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