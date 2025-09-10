import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
} from "@mui/material";
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { useDispatch } from "react-redux";
import { getAdvertismentRequest } from "../store/advertisment/action";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import PageHead from "@/components/layout/PageHead";
import { useTranslation } from "react-i18next";

const AdvertisementPage = () => {
  const {t}=useTranslation();
  const router = useRouter();
  const { id } = router.query;
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(false);
  console.log("dddddddddd", router.state?.adData);
  useEffect(() => {
    const savedAd = localStorage.getItem('currentAd');
    if (savedAd) {
      setAd(JSON.parse(savedAd));
      localStorage.removeItem('currentAd');
    }
  }, [id]);

  return (
    <>
      <PageHead headTitle={`Advertisement - ${ad?.title}`} />
      <div style={{ display: "flex" }}>
        <HeaderUser />
        <SidebarUser />
        <Container
          maxWidth="lg"
          className="container-main"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box mt={2} sx={{
            overflow: "auto",
            width: "100%",
            maxWidth: { xs: "100%", sm: "600px", md: "800px", lg: "800px" },
            mx: "auto",
          }}>
            <Box sx={{ position: "relative", mb: 1 }}>

              <Typography
                fontWeight={600}
                sx={{
                  fontSize: { md: "20px", sm: "18px", xs: "18px" },
                  textAlign: "center",
                }}
              >
                {ad?.title}
              </Typography>
            </Box>

            <Card elevation={0} sx={{ boxShadow: 'none' }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary" fontWeight="bold"
                  sx={{ fontSize: { md: "14px", sm: "14px", xs: "14px" } }}>
                  {ad?.description}
                </Typography>

                {ad?.image && (
                  <Box mt={2} sx={{ width: "100%", maxWidth: "400px", height: "auto" }}>
                    <CardMedia
                      component="img"
                      image={ad?.image}
                      alt={ad?.title}
                      sx={{
                        borderRadius: "15px",
                        border: "1px solid #00000038",
                        width: "100%",
                        height: "100px"
                      }}
                    />
                  </Box>
                )}
                {ad?.instructions?.map((instruction) => (
                  <Box key={instruction?.id} mt={2}>
                    <Typography sx={{
                      fontSize: { md: "16px", sm: "16px", xs: "14px" },
                      fontWeight: 600
                    }}>
                      {instruction?.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary"
                      sx={{ fontSize: { md: "14px", sm: "14px", xs: "14px" } }}>
                      {instruction.description}
                    </Typography>
                  </Box>
                ))}
                <Box
                  onClick={() => ad?.url && window.open(ad?.url, '_blank')}
                  sx={{
                    my: 2,
                    p: 2,
                    backgroundColor: "#f5f5f5",
                    borderRadius: "12px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    '&:hover': { backgroundColor: "#e0e0e0" },
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      textAlign: 'center',
                      fontSize: { md: "16px", sm: "16px", xs: "14px" }
                    }}
                  >
                    {ad?.price}€ {t("dateTime.offeredaccountCreate")}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Container>
      </div>
    </>
  );
};

export default AdvertisementPage;