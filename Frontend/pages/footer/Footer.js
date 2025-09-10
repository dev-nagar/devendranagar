import Link from "next/link";
import React from "react";
import { Globe } from "lucide-react";

import {
  Box,
  Container,
  Grid,
  Typography,

  Divider,
  Stack,
} from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import { useTranslation } from "react-i18next";

const UserFooter = () => {
  const { t } = useTranslation();
  return (
    <>
      <Box
        component="footer"
        sx={{ backgroundColor: "#f7f7f7", pt: 4, pb: 2 }}
      >
        <Container maxWidth="xl" sx={{ maxWidth: '100%' }}>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" gutterBottom>
                {t("footer.support")}
              </Typography>
              <Stack spacing={1} className="menu-heading">
                <Link href="/" underline="hover">
                  {t("footer.helpCentre")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.airCover")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.antiDiscrimination")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.pressSupport")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.cancellationOptions")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.reportNeighbourhood")}
                </Link>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" gutterBottom>
                {t("footer.hosting")}
              </Typography>
              <Stack spacing={1} className="menu-heading">
                <Link href="/" underline="hover">
                  {t("footer.yourHome")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.airCoverHosts")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.hostingResources")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.communityForum")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.hostingResponsibly")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.freeHostingClass")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.findCoHost")}
                </Link>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" gutterBottom>
                {t("footer.pearlStreets")}
              </Typography>
              <Stack spacing={1} className="menu-heading">
                <Link href="/" underline="hover">
                  {t("footer.summerRelease")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.newsroom")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.newFeatures")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.careers")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.investors")}
                </Link>
                <Link href="/" underline="hover">
                  {t("footer.emergencyStays")}

                </Link>
              </Stack>
            </Grid>
          </Grid>
          <Divider sx={{ my: 4 }} />
          <Grid
            container
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
          >
            <Grid item xs={12} md={6}>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                justifyContent={{ md: "flex-start" }}
                flexWrap="wrap" className="menu-heading"
              >
                <Link
                  href="/"
                  variant="body2"
                  color="textSecondary"
                >
                 {t("footer.copyright")}
                </Link>

                <Link
                  href="/privacy"
                  variant="body2"
                  color="textSecondary"
                >
                  {t("footer.privacy")}
                </Link>

                <Link
                  href="/term-conditions"
                  variant="body2"
                  color="textSecondary"
                >
                   {t("footer.terms")} {t("footer.sitemap")} {t("footer.howItWorks")} {t("footer.companyInfo")}
                </Link>

                {/* <Link
                  href="/"
                  variant="body2"
                  color="textSecondary"
                >
                  Sitemap
                </Link>
                <Link
                  href="/"
                  variant="body2"
                  color="textSecondary"
                >
                  Company details
                </Link> */}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6} >
              <Stack
                direction="row" className="menu-bottom "
                spacing={2}
                alignItems="center"

                justifyContent={{ md: "flex-end" }}
                flexWrap="wrap"
              >
                <Stack direction="row" alignItems="center" spacing={1}>
                  <LanguageIcon
                    sx={{ color: "black", width: 20, height: 20 }}
                  />
                  <Typography variant="body2" color="textPrimary">
                    {t("footer.language")}
                  </Typography>
                </Stack>
                <Typography variant="body2" color="textPrimary">
                  ₹
                </Typography>
                <Typography variant="body2" color="textPrimary">
                  {t("footer.currency")}
                </Typography>

                {/* Replace with actual icons */}
                <Link href="/" sx={{ ml: 1 }}>
                  <i className="icon-socials icon-facebook" />
                </Link>
                <Link href="/" sx={{ ml: 1 }}>
                  <i className="icon-socials icon-instagram" />
                </Link>
                <Link href="/" sx={{ ml: 1 }}>
                  <i className="icon-socials icon-twitter" />
                </Link>
                <Link href="/" sx={{ ml: 1 }}>
                  <i className="icon-socials icon-linkedin" />
                </Link>
                <Link href="/" sx={{ ml: 1 }}>
                  <i className="icon-socials icon-youtube" />
                </Link>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default UserFooter;
