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

const CartDetails = ({ onViewBasket, cartData, loading }) => {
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
                p: { xs: 1.5, md: 2 },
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
              <Box sx={{ display: "flex", gap: 2, mb: 0 }}>
                <Box
                  sx={{
                    width: 90,
                    height: 105,
                    position: "relative",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={item.company.company_profile_photo}
                    alt={item.company.company_name}
                    fill
                    style={{
                      objectFit: "cover",
                      borderRadius: "15px",
                      height: "105px",
                      width: "90px",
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
                      fontSize: { sm: "18px", xs: "16px" },
                    }}
                  >
                    {item.company.company_name}
                  </Typography>
                  <Typography variant="body2">
                    {item.item_count} item • {item.total_price}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    style={{ fontWeight: "bold" }}
                  >
                    Delivery type:
                    <span> {item.order_type}</span>
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    display="block"
                    sx={{ lineHeight: 1.3, fontWeight: "bold" }}
                  >
                    {item.company.company_address}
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
                      fontSize: "18px",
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
                    disabled={loading[item.company.company_id]}
                  >
                    {loading[item.company.company_id] ? (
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
                      "View basket"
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
