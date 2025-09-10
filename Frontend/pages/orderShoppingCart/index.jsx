"use client";

import { useState, useEffect } from "react";
import {
  Button,
  Box,
  Typography,
  CircularProgress,
  Stack,
  Container,
} from "@mui/material";
import Cart from "./shopping";
import Order from "./order";
import { getUserShoppingCartData } from "@/store/shoppingCartList/action";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { shoppingOrder } from "@/store/orderShopingList/action";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import UserFooter from "@/pages/footer/Footer";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const [view, setView] = useState("cart");
  const [cartList, setCartList] = useState([]);
  console.log("dffryfjey7", cartList);
  const [orderList, setOrderList] = useState([]);
  const dispatch = useDispatch();
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [isOrderLoading, setIsOrderLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const userdetails = JSON.parse(localStorage.getItem("Authuserdetails"));
    if (!userdetails) {
      toast.error("Please login to view your cart");
      return;
    }

    const fetchCartData = async () => {
      setIsCartLoading(true);
      try {
        dispatch(
          getUserShoppingCartData({}, (response, error) => {
            setIsCartLoading(false);
            if (response?.statusCode === 200) {
              setCartList(response?.data);
            } else {
              console.error("Failed to fetch cart:", error);
              toast.error(error?.message || "Failed to load cart");
            }
          })
        );
      } catch (err) {
        setIsCartLoading(false);
        console.error("Cart error:", err);
        toast.error(err.message);
      }
    };

    fetchCartData();
  }, [dispatch]);

  useEffect(() => {
    const fetchOrderData = async () => {
      setIsOrderLoading(true);
      try {
        dispatch(
          shoppingOrder(null, (response, error) => {
            setIsOrderLoading(false);
            if (response?.statusCode === 200) {
              setOrderList(response?.orders);
            } else {
              console.error("Failed to fetch orders:", error);
              toast.error(error?.message || "Failed to load orders");
            }
          })
        );
      } catch (err) {
        setIsOrderLoading(false);
        console.error("Order error:", err);
        toast.error(err.message);
      }
    };

    fetchOrderData();
  }, [dispatch]);

  const isLoading =
    (view === "cart" ? isCartLoading : isOrderLoading) && isInitialLoad;

  useEffect(() => {
    if (!isCartLoading && !isOrderLoading) {
      setIsInitialLoad(false);
    }
  }, [isCartLoading, isOrderLoading]);

  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container
          className="nagar"
          fluid
          sx={{
            marginTop: "70px !important",
            padding: "1.5rem !important",
            maxWidth: { xs: "100%", lg: "800px" },
            width: {
              xs: "100%",
              sm: "100%",
              md: "75%",
              lg: "65%",
            },
          }}
        >
          <Box
            sx={{
              px: { xs: 1, sm: 2, md: 1 },
              py: { xs: 1, sm: 2, md: 0 },
              mt: { xs: 0, sm: 2, md: 2 },
            }}
          >
            <Typography
              variant="h5"
              gutterBottom
              sx={{
                fontSize: "18px",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              {t("orderAndShoppingCart.title")}
            </Typography>
            <Stack
              direction="row"
              spacing={2}
              sx={{
                mb: 2,
                mt: 2,
                maxWidth: "100%",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <Button
                variant={view === "cart" ? "contained" : "outlined"}
                onClick={() => setView("cart")}
                sx={{
                  backgroundColor: view === "cart" ? "#000" : "transparent",
                  color: view === "cart" ? "#fff" : "#000",
                  borderColor: "darkgray",
                  borderRadius: 2,
                  width: 110,
                  textTransform: "none",
                  fontWeight: "bold",
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                {t("orderAndShoppingCart.cart")}
              </Button>
              <Button
                variant={view === "order" ? "contained" : "outlined"}
                onClick={() => setView("order")}
                sx={{
                  backgroundColor: view === "order" ? "#000" : "transparent",
                  color: view === "order" ? "#fff" : "#000",
                  borderColor: "darkgray",
                  borderRadius: 2,
                  width: 120,
                  textTransform: "none",
                  fontWeight: "bold",
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                {t("orderAndShoppingCart.order")}
              </Button>
            </Stack>
            {isLoading ? (
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                textAlign="center"
                minHeight={{ xs: "300px", sm: "400px" }}
              >
                <CircularProgress size={50} sx={{ color: "#00C29B" }} />
              </Box>
            ) : (
              <Box sx={{ mt: { xs: 1, sm: 2 } }}>
                {view === "cart" ? (
                  isCartLoading ? (
                    <Box
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      minHeight="200px"
                    >
                      <CircularProgress size={50} sx={{ color: "#00C29B" }} />
                    </Box>
                  ) : cartList.length === 0 ? (
                    <Box
                      display="flex"
                      flexDirection="column"
                      alignItems="center"
                      justifyContent="center"
                      minHeight="200px"
                    >
                      <img
                        src="/assets/Images/EmptyCartNew.png"
                        alt="Empty Cart"
                        width={200}
                        height={200}
                        style={{ marginBottom: "16px" }}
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
                      <Link href="/reels" passHref>
                        <Button
                          variant="contained"
                          sx={{
                            backgroundColor: "#000",
                            color: "#fff",
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: "bold",
                            boxShadow: "none",
                            "&:hover": {
                              boxShadow: "none",
                            },
                          }}
                        >
                          {t("orderAndShoppingCart.startShopping")}
                        </Button>
                      </Link>
                    </Box>
                  ) : (
                    <Cart cartData={cartList} />
                  )
                ) : isOrderLoading ? (
                  <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    minHeight="200px"
                  >
                    <CircularProgress size={50} sx={{ color: "#00C29B" }} />
                  </Box>
                ) : orderList.length === 0 ? (
                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    minHeight="200px"
                  >
                    <img
                      src="/assets/Images/EmptyCartNew.png"
                      alt="Empty Orders"
                      width={200}
                      height={200}
                      style={{ marginBottom: "16px" }}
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
                    <Link href="/reels" passHref>
                      <Button
                        variant="contained"
                        sx={{
                          backgroundColor: "#000",
                          color: "#fff",
                          borderRadius: 2,
                          textTransform: "none",
                          fontWeight: "bold",
                          "&:hover": {
                            boxShadow: "none",
                          },
                        }}
                      >
                        {t("orderAndShoppingCart.startShopping")}
                      </Button>
                    </Link>
                  </Box>
                ) : (
                  <Order orderData={orderList} />
                )}
              </Box>
            )}
          </Box>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
}
