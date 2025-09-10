import { Star } from "@mui/icons-material";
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
import { MapPin } from "lucide-react";

import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
export default function Order({ orderData }) {
  const {t}=useTranslation();
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const redirectOrderPage = (order_id) => {
    router.push(
      `/orderYourWay/singleOrderDetail?order_id=${encodeURIComponent(order_id)}`
    );
  };
  const renderStars = (averageRating) => {
    const rating = Math.round(parseFloat(averageRating) || 0);
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <Star
            key={i}
            style={{
              color: "#FFCE31",
              fontSize: "20px",
            }}
          />
        ) : (
          <Star
            key={i}
            style={{
              color: "#D9D9D9",
              fontSize: "20px",
            }}
          />
        )
      );
    }
    return stars;
  };
  return (
    <Box className="p-1 p-lg-3">
      <Grid container spacing={2}>
        {orderData?.map((order, index) => (
          <>
            {order?.type === "booking" ? (
              <>
                <Grid
                  item
                  xs={12}
                  // sm={6}
                  // md={6}
                  // lg={4}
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
                      width: "100%",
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
                        onClick={() => redirectOrderPage(order.order_id)}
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
                            // gap: 1,
                            // mb: 1,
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
                          <MapPin style={{ width: "20px", height: "20px", fill: "#000000de", stroke: "white" }} /> {order?.company?.company_address}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            mb: { xs: 0, sm: 0.5 },
                            fontWeight: "bold",
                            fontSize: { xs: 14, sm: 16 },
                          }}
                        >
                          {t("createNewInvoice.quantity")}:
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
                                fontWeight:"bold",
                                textTransform: "capitalize"
                              }}
                            >
                              {order?.status}
                            </Button>
                          )}
                        </div>
                        {!isMobile && (
                          <Box
                            sx={{ display: "flex", justifyContent: "flex-end" }}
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
                                fontWeight:"bold",
                                textTransform: "capitalize"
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
                  // sm={6}
                  // md={6}
                  // lg={4}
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
                      width: "100%",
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
                        onClick={() => redirectOrderPage(order.order_id)}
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
                            // gap: 1,
                            // mb: 1,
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
                          <MapPin style={{ width: "20px", height: "20px", fill: "#000000de", stroke: "white" }} /> {order?.company?.company_address}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            mb: { xs: 0, sm: 0.5 },
                            fontWeight: "bold",
                            fontSize: { xs: 14, sm: 16 },
                          }}
                        >
                          {t("createNewInvoice.quantity")}: {order?.products[0]?.quantity}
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
                                fontWeight:"bold",
                                textTransform: "capitalize"
                              }}
                            >
                              {order?.status}
                            </Button>
                          )}
                        </div>
                        {!isMobile && (
                          <Box
                            sx={{ display: "flex", justifyContent: "flex-end" }}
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
                                fontWeight:"bold",
                                textTransform: "capitalize"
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
    </Box>
  );
}
