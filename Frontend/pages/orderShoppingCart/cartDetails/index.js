import React from "react";
import {
  Box,
  Typography,
  Button,
  Divider,
  Paper,
  Container,
  CircularProgress,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const CartDetails = ({ onViewBasket, cartData, loading }) => {
  const {t}=useTranslation();
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: { xs: 1, sm: 2 },
          justifyContent: "start",
        }}
      >
        {cartData.map((item, index) => (
          <React.Fragment key={item.company.company_id}>
            <Paper
              elevation={3}
              sx={{
                p: { xs: 1, md: 1.5 },
                width: {
                  xs: "100%",
                  sm: "45%",
                  md: "32%",
                  lg: "24%",
                  xl: "30%",
                },
                minWidth: {
                  xs: "250px",
                  sm: "200px",
                  md: "250px",
                },
                maxWidth: {
                  xs: "400px",
                  sm: "400px",
                  lg: "350px",
                },

                boxShadow: "none",
                border: "1px solid #D9D9D9",
                borderRadius: "10px",
                flexGrow: 1,
                flexShrink: 0,
                transition: "width 0.3s ease",
                my: {
                  xs: 0.5,
                  sm: 1,
                },
                cursor:"pointer"
              }}
              onClick={() => onViewBasket(item)}
            >
              <Box sx={{ display: "flex", gap: 1.3, mb: 0 }}>
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    position: "relative",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={item?.company?.company_profile_photo}
                    alt={item?.company?.company_name}
                    fill
                    style={{
                      objectFit: "cover",
                      borderRadius: "10px",
                      height: "100px",
                      width: "100px",
                    }}
                    sizes="80px"
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{
                      lineHeight: { sm: 1.2, xs: 1 },
                      paddingBottom: "5px",
                      fontSize: {
                        xs: "14px",
                        sm: "14px",
                        md: "15px",
                        lg: "16px",
                      },
                    }}
                  >
                    {item?.company?.company_name}
                  </Typography>
                  <Typography variant="body2">
                    {item?.item_count} {t("orderAndShoppingCart.item")} • {item?.total_price}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    style={{ fontWeight: "bold" }}
                  >
                    {t("orderAndShoppingCart.deliveryType")}:
                    <span> {item?.order_type}</span>
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    display="block"
                    sx={{
                      lineHeight: 1.3,
                      fontWeight: "bold",
                      maxWidth: {
                        xs: "200px",
                        sm: "180px",
                        md: "180px",
                        lg: "180px",
                        xl: "220px",
                      },
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item?.company?.company_address}
                  </Typography>
                </Box>
              </Box>

              <>
                <Box sx={{ mt: { xs: 1, sm: 2 } }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="success"
                    sx={{
                      textTransform: "none",
                      fontSize: {
                        xs: "14px",
                        sm: "16px",
                        md: "16px",
                        lg: "16px",
                      },
                      padding: "0px 0px",
                      border: "none",
                      borderRadius: "10px",
                      backgroundColor: "#000 !important",
                      color: "#ffffff",
                      fontWeight: 500,
                      textAlign: "center",
                      display: "inline-block",
                      cursor: "pointer",
                      width: "100%",
                      height: "40px",
                      boxShadow: "none",
                      fontWeight: "bold",
                      "&:hover": {
                        boxShadow: "none",
                      },
                    }}
                    onClick={() => onViewBasket(item)}
                    disabled={loading[item?.company?.company_id]}
                  >
                    {loading[item?.company.company_id] ? (
                      <CircularProgress
                        size={20}
                        sx={{
                          color: "#fff",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      />
                    ) : (
                      t("orderAndShoppingCart.viewBasket")
                    )}
                  </Button>
                </Box>
              </>
            </Paper>
          </React.Fragment>
        ))}
      </Box>
    </>
  );
};

export default CartDetails;
