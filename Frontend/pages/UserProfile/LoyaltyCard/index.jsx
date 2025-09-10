import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLoyaltyCard } from "@/store/loyaltyCard/action";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import Rating from "@mui/material/Rating";
import UserFooter from "@/pages/footer/Footer";
import QRCode from "qrcode";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Avatar,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import i18n from 'i18next';
const LoyaltyCard = () => {
  const dispatch = useDispatch();
  const { loyalty, loading, error } = useSelector((state) => state.loyalty);
  const [sliderValues, setSliderValues] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(fetchLoyaltyCard());
  }, [dispatch]);
  useEffect(() => {
    if (loyalty?.data) {
      const initialValues = loyalty?.data.reduce((acc, card) => {
        acc[card?.card_id] = card?.total_points || 0;
        return acc;
      }, {});
      setSliderValues(initialValues);
    }
  }, [loyalty]);

  const generateQRCode = async (cardId) => {
    const userId = String(cardId).trim();
    if (!userId) {
      console.error("Invalid card ID for QR code generation:", cardId);
      return;
    }
    try {
      const url = await QRCode.toDataURL(userId, {
        width: 200,
        margin: 2,
        errorCorrectionLevel: "H",
      });
      setQrCodeDataUrl(url);
    } catch (err) {
      console.error("Failed to generate QR code", err);
      toast?.error?.("Failed to generate QR code");
    }
  };

  const filteredCards = loyalty?.data?.filter((card) =>
    card.company_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <Box className="p-1 p-lg-3">
            <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
              {selectedCardId ? (
                <IconButton
                  sx={{
                    position: "absolute",
                    left: { xs: "5%", sm: "5%", md: "18%", xl: "15%" },
                  }}
                  onClick={() => setSelectedCardId(null)}
                >
                  <ArrowBackIosIcon />
                </IconButton>
              ) : null}
              <Typography
                fontWeight={600}
                style={{
                  display: "flex",
                  justifyContent: "center",
                }}
                sx={{
                  fontSize: { lg: "20px", md: "18px", sm: "18px", xs: "18px" },
                  width: "100%",
                }}
              >
                {t("profile.LoyaltyCard")}
              </Typography>
            </Box>
            {!selectedCardId && (
              <Box
                sx={{
                  maxWidth: 400,
                  mx: "auto",
                  mb: 3,
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  placeholder={t("profile.LoyaltySearch")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  sx={{
                    "& fieldset": {
                      borderRadius: "12px",
                    },
                  }}
                />
              </Box>
            )}
            {selectedCardId ? (
              (() => {
                const selectedCard = loyalty?.data?.find(
                  (c) => c?.card_id === selectedCardId
                );
                return (
                  <Box sx={{ textAlign: "center", mt: 4 }}>
                    {qrCodeDataUrl ? (
                      <>
                        <Box
                          sx={{
                            mb: 2,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                          }}
                        >
                          <Typography
                            fontWeight={600}
                            fontSize="18px"
                            sx={{ mb: 2 }}
                          >
                            {selectedCard?.company_name || "Company"}
                          </Typography>
                          <Box
                            component="img"
                            src={qrCodeDataUrl}
                            alt="QR Code"
                            sx={{ width: 200, height: 200, mb: 2 }}
                          />
                        </Box>
                        <Box>
                          <Typography
                            sx={{
                              fontSize: { md: "20px", xs: "18px" },
                              fontWeight: 900,
                            }}
                          >
                            {t("profile.LoyaltyCoins")} {sliderValues[selectedCardId]}
                          </Typography>
                        </Box>
                        <Box mt={2}>
                          <Button
                            variant="outlined"
                            sx={{
                              width: "200px",
                              backgroundColor: "#00C29B",
                              color: "#fff",
                              "&:hover": {
                                backgroundColor: "#3a966c",
                              },
                              textTransform: "none",
                            }}
                          >
                            {t("profile.LBuy")}
                          </Button>
                        </Box>
                      </>
                    ) : (
                      <Typography>{t("profile.generateQR")}</Typography>
                    )}
                  </Box>
                );
              })()
            ) : (
              <Grid container spacing={2} justifyContent="start">
                {filteredCards?.length > 0 ? (
                  filteredCards.map((card) => {
                    const sliderValue =
                      sliderValues[card.card_id] || card.total_points || 0;
                    return (
                      <Grid
                        item
                        key={card?.card_id}
                        xs={12}
                        sm={6}
                        md={6}
                        lg={6}
                      >
                        <Card
                          sx={{
                            border: "1.5px solid #00C29B",
                            borderRadius: "30px",
                            p: { xs: 1, sm: 2, md: 2 },
                            position: "relative",
                            boxShadow: "none",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                            }}
                          >
                            <Avatar
                              src={card?.profile_photo || "/dummyImage.png"}
                              alt={card?.company_name}
                              sx={{ width: 56, height: 56 }}
                            />
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography
                                fontWeight="600"
                                sx={{
                                  fontSize: {
                                    lg: "18px",
                                    md: "16px",
                                    sm: "16px",
                                    xs: "14px",
                                  },
                                }}
                              >
                                {card?.company_name || "Company"}
                              </Typography>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  mt: 0.5,
                                }}
                              >
                                <Rating
                                  value={parseFloat(card?.total_ratings) || 0}
                                  precision={0.5}
                                  readOnly
                                  size="small"
                                  sx={{ color: "#FFD700", mr: 0.5 }}
                                />
                                <Typography fontSize="14px" fontWeight="600">
                                  {(card.total_ratings || 0).toFixed(1)}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                          <CardContent
                            sx={{
                              pb: "0 !important",
                              p: { xs: 1, sm: 2, md: 2 },
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                              }}
                            >
                              <Typography
                                fontWeight="600"
                                sx={{
                                  fontSize: {
                                    lg: "16px",
                                    md: "14px",
                                    sm: "14px",
                                    xs: "14px",
                                  },
                                }}
                              >
                                {t("profile.totalLcoins")}
                              </Typography>
                              <IconButton
                                size="small"
                                sx={{
                                  p: 0.5,
                                  height: "32px",
                                  width: "32px",
                                  background: "#d6d6d642",
                                }}
                                onClick={() => {
                                  setSelectedCardId(card?.card_id);
                                  generateQRCode(card?.card_id);
                                }}
                              >
                                <ArrowForwardIosIcon fontSize="small" />
                              </IconButton>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <MonetizationOnIcon
                                sx={{
                                  color: "#000",
                                  mr: 1,
                                  fontSize: {
                                    lg: "20px",
                                    md: "16px",
                                    sm: "16px",
                                    xs: "16px",
                                  },
                                }}
                              />
                              <Typography
                                fontWeight={800}
                                sx={{
                                  fontSize: {
                                    lg: "20px",
                                    md: "18px",
                                    sm: "18px",
                                    xs: "16px",
                                  },
                                }}
                              >
                                {sliderValue}
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: { xs: "row", sm: "row" },
                                alignItems: { xs: "flex-start", sm: "center" },
                                gap: 0.5,
                              }}
                            >
                              <Typography
                                fontWeight={600}
                                sx={{
                                  fontSize: {
                                    lg: "16px",
                                    md: "14px",
                                    sm: "14px",
                                    xs: "14px",
                                  },
                                  // mr: 1,
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {t("profile.LastTransction")}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: {
                                    lg: "16px",
                                    md: "14px",
                                    sm: "14px",
                                    xs: "14px",
                                  },
                                }}
                              >
                                {card?.updates_time}
                              </Typography>
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                    );
                  })
                ) : (
                  <Grid item xs={12}>
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          width: "100%",
                          maxWidth: "450px",
                          textAlign: "center",
                        }}
                      >
                        <Box sx={{ width: "100%", height: "auto", mb: 2 }}>
                          <img
                            src="/Loyaltycard.png"
                            alt="No loyalty cards"
                            style={{ width: "100%", height: "auto" }}
                          />
                        </Box>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                          {t("profile.noLCard")}
                        </Typography>
                        <Typography>
                          {t("profile.AddLCard")}
                        </Typography>
                        <Box>
                          <Button
                            variant="contained"
                            sx={{
                              mt: 2,
                              backgroundColor: "#00C29B",
                              color: "#fff",
                              "&:hover": {
                                backgroundColor: "#00C29B",
                              },
                              textTransform: "none",
                            }}
                          >
                            {t("profile.newcardAdd")}
                          </Button>
                        </Box>
                      </Box>
                    </Box>
                  </Grid>
                )}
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

export default LoyaltyCard;
