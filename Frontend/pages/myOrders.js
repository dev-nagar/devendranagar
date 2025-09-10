import { shoppingOrder } from "@/store/orderShopingList/action";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Container,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";
import SidebarUser from "./sidebarUser";
import HeaderUser from "./header/Header";
import UserFooter from "@/pages/footer/Footer";
import { useRouter } from "next/router";
import { MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

const Order = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const dispatch = useDispatch();
  const router = useRouter();
  const [orderData, setorderData] = useState();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchOrderData = async () => {
      setLoading(true);
      try {
        dispatch(
          shoppingOrder(null, (response, error) => {
            setLoading(false);
            if (response?.statusCode === 200) {
              setorderData(response?.orders);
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

  const redirectOrderPage = (order_id) => {
    router.push(
      `/orderYourWay/singleOrderDetail?order_id=${encodeURIComponent(order_id)}`
    );
  };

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
          }}
        >
          <Box className="p-1 p-lg-3">
            <Typography
              sx={{
                justifyContent: "center",
                display: "flex",
                fontSize: { lg: "18px", md: "16px", sm: "16px", xs: "16px" },
                fontWeight: "bold",
                pb: { xs: 1, sm: 2 },
              }}
            >
              {t("myOrders.title")}
            </Typography>
            {loading ? (
              <div className="text-center">
                <CircularProgress size={50} sx={{ color: "#00C29B" }} />
              </div>
            ) : (
              <Grid container spacing={2}>
                {orderData?.map((order, index) => (
                  <>
                    {order?.type === "booking" ? (
                      <>
                        <Grid
                          item
                          xs={12}
                          key={order?.company?.company_id}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => redirectOrderPage(order.order_id)}
                        >
                          <Card
                            sx={{
                              borderRadius: "16px",
                              boxShadow: "none",
                              width: {
                                xs: "100%",
                                sm: "100%",
                                md: "80%",
                                lg: "75%",
                              },
                              maxWidth: { xs:'100%',lg: "80%" },
                              overflow: "hidden",
                              display: "flex",
                              flexDirection: "column",
                              border: "0.5px solid #b9cad0",
                            }}
                          >
                            <Box
                              sx={{
                                padding: "8px 16px",
                                paddingTop: "16px",
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <Typography
                                sx={{
                                  fontSize: "0.9rem",
                                  fontWeight: 500,
                                }}
                              >
                                {order?.order_date}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "0.9rem",
                                  fontWeight: 500,
                                  textDecoration: "underline",
                                  cursor: "pointer",
                                }}
                                onClick={() =>
                                  redirectOrderPage(order.order_id)
                                }
                              >
                                #{order?.order_id}
                              </Typography>
                            </Box>
                            <CardContent
                              sx={{
                                display: "flex",
                                flexDirection: { xs: "row", sm: "row" },
                                gap: { xs: 1.2, sm: 2 },
                                padding: { xs: 1.2, sm: 2 },
                                paddingTop: 0,
                              }}
                            >
                              <CardMedia
                                component="img"
                                sx={{
                                  width: { xs: 95, sm: 120 },
                                  height: { xs: 100, sm: 120 },
                                  objectFit: "cover",
                                  borderRadius: "20px",
                                }}
                                image={order?.company?.company_profile_photo}
                                alt={order?.company?.company_name}
                              />
                              <Box sx={{ flex: 1 }}>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontWeight: "bold",
                                    display: "flex",
                                    alignItems: "center",
                                    fontSize: { xs: 14, sm: 16 },
                                    lineHeight: 1.3,
                                  }}
                                >
                                  {order?.company.company_name}
                                  <Box
                                    sx={{
                                      width: 10,
                                      height: 10,
                                      borderRadius: "50%",
                                      backgroundColor: order?.company?.is_open,
                                    }}
                                  />
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    mb: { xs: 0, sm: 0.5 },
                                    fontSize: { xs: 14, sm: 16 },
                                  }}
                                >
                                  <MapPin
                                    style={{
                                      width: "20px",
                                      height: "20px",
                                      fill: "#000000de",
                                      stroke: "white",
                                    }}
                                  />{" "}
                                  {order?.company?.company_address}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    mb: { xs: 0, sm: 0.5 },
                                    fontWeight: "bold",
                                    fontSize: { xs: 14, sm: 16 },
                                  }}
                                >
                                  {t("myOrders.Quantity")}
                                </Typography>
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: "4px",
                                  }}
                                >
                                  <Typography variant="body1" fontWeight="bold">
                                    {order?.total_price} €
                                  </Typography>
                                  {isMobile && (
                                    <Button
                                      variant="outlined"
                                      sx={{
                                        backgroundColor: "#fff",
                                        color:
                                          order?.status === "pending"
                                            ? "#ffc107"
                                            : order?.status === "fulfilled" ||
                                              order?.status === "confirmed"
                                            ? "#00C29B"
                                            : "",
                                        borderColor: "darkgray",
                                        borderRadius: 4,
                                        minWidth: 90,
                                        textTransform: "none",
                                        lineHeight: 1.4,
                                        fontSize: "0.775rem",
                                        fontWeight: "bold",
                                        textTransform: "capitalize",
                                      }}
                                    >
                                      {order?.status}
                                    </Button>
                                  )}
                                </div>
                                {!isMobile && (
                                  <Box
                                    sx={{
                                      display: "flex",
                                      justifyContent: "flex-end",
                                    }}
                                  >
                                    <Button
                                      variant="outlined"
                                      sx={{
                                        backgroundColor: "#fff",
                                        color:
                                          order?.status === "pending"
                                            ? "#ffc107"
                                            : order?.status === "fulfilled" ||
                                              order?.status === "confirmed"
                                            ? "#00C29B"
                                            : "",
                                        borderColor: "darkgray",
                                        borderRadius: 4,
                                        width: 110,
                                        textTransform: "none",
                                        fontWeight: "bold",
                                        textTransform: "capitalize",
                                      }}
                                    >
                                      {order?.status}
                                    </Button>
                                  </Box>
                                )}
                              </Box>
                            </CardContent>
                          </Card>
                        </Grid>
                      </>
                    ) : (
                      <>
                        <Grid
                          item
                          xs={12}
                          key={order?.company?.company_id}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => redirectOrderPage(order.order_id)}
                        >
                          <Card
                            sx={{
                              borderRadius: "16px",
                              boxShadow: "none",
                              width: {
                                xs: "100%",
                                sm: "100%",
                                md: "80%",
                                lg: "75%",
                              },
                              maxWidth: { xs: '100%' ,lg: "80%" },
                              overflow: "hidden",
                              display: "flex",
                              flexDirection: "column",
                              border: "0.5px solid #b9cad0",
                            }}
                          >
                            <Box
                              sx={{
                                padding: "8px 16px",
                                paddingTop: "16px",
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <Typography
                                sx={{
                                  fontSize: "0.9rem",
                                  fontWeight: 500,
                                }}
                              >
                                {order?.order_date}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "0.9rem",
                                  fontWeight: 500,
                                  textDecoration: "underline",
                                  cursor: "pointer",
                                }}
                                onClick={() =>
                                  redirectOrderPage(order.order_id)
                                }
                              >
                                #{order?.order_id}
                              </Typography>
                            </Box>
                            <CardContent
                              sx={{
                                display: "flex",
                                flexDirection: { xs: "row", sm: "row" },
                                gap: { xs: 1.2, sm: 2 },
                                padding: { xs: 1.2, sm: 2 },
                                paddingTop: 0,
                              }}
                            >
                              <CardMedia
                                component="img"
                                sx={{
                                  width: { xs: 95, sm: 120 },
                                  height: { xs: 100, sm: 120 },
                                  objectFit: "cover",
                                  borderRadius: "20px",
                                }}
                                image={order?.company?.company_profile_photo}
                                alt={order?.company?.company_name}
                              />
                              <Box sx={{ flex: 1 }}>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontWeight: "bold",
                                    display: "flex",
                                    alignItems: "center",
                                    fontSize: { xs: 14, sm: 16 },
                                    lineHeight: 1.3,
                                  }}
                                >
                                  {order?.company.company_name}
                                  <Box
                                    sx={{
                                      width: 10,
                                      height: 10,
                                      borderRadius: "50%",
                                      backgroundColor: order?.company?.is_open,
                                    }}
                                  />
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    mb: { xs: 0, sm: 0.5 },
                                    fontSize: { xs: 14, sm: 16 },
                                  }}
                                >
                                  <MapPin
                                    style={{
                                      width: "20px",
                                      height: "20px",
                                      fill: "#000000de",
                                      stroke: "white",
                                    }}
                                  />{" "}
                                  {order?.company?.company_address}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    mb: { xs: 0, sm: 0.5 },
                                    fontWeight: "bold",
                                    fontSize: { xs: 14, sm: 16 },
                                  }}
                                >
                                  {t("myOrders.Quantity")}{" "}
                                  {order?.products[0]?.quantity}
                                </Typography>
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: "4px",
                                  }}
                                >
                                  <Typography variant="body1" fontWeight="bold">
                                    {order?.total_price} €
                                  </Typography>
                                  {isMobile && (
                                    <Button
                                      variant="outlined"
                                      backgroundColor="#fff"
                                      sx={{
                                        color:
                                          order?.status === "pending"
                                            ? "#ffc107"
                                            : order?.status === "fulfilled"
                                            ? "#00C29B"
                                            : order?.status === "confirmed"
                                            ? "#00C29B"
                                            : "",
                                        borderColor: "darkgray",
                                        borderRadius: 4,
                                        minWidth: 90,
                                        textTransform: "none",
                                        lineHeight: 1.4,
                                        fontSize: "0.775rem",
                                        fontWeight: "bold",
                                        textTransform: "capitalize",
                                      }}
                                    >
                                      {order?.status}
                                    </Button>
                                  )}
                                </div>
                                {!isMobile && (
                                  <Box
                                    sx={{
                                      display: "flex",
                                      justifyContent: "flex-end",
                                    }}
                                  >
                                    <Button
                                      variant="outlined"
                                      backgroundColor="#fff"
                                      sx={{
                                        color:
                                          order?.status === "pending"
                                            ? "#ffc107"
                                            : order?.status === "fulfilled"
                                            ? "#00C29B"
                                            : order?.status === "confirmed"
                                            ? "#00C29B"
                                            : "",
                                        borderColor: "darkgray",
                                        borderRadius: 4,
                                        width: 110,
                                        textTransform: "none",
                                        fontWeight: "bold",
                                        textTransform: "capitalize",
                                      }}
                                    >
                                      {order?.status}
                                    </Button>
                                  </Box>
                                )}
                              </Box>
                            </CardContent>
                          </Card>
                        </Grid>
                      </>
                    )}
                  </>
                ))}
              </Grid>
            )}
          </Box>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default Order;
