import Link from "next/link";
import Head from "next/head";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTermsRequest } from "../store/termConditions/action";
import HeaderUser from "./header/Header";
import SidebarUser from "./sidebarUser";
import {
  Box,
  Typography,
  Breadcrumbs,
  CircularProgress,
  Alert,
  Paper,
  useTheme,
  useMediaQuery,
  Container,
} from "@mui/material";

import UserFooter from "./footer/Footer";
import PageHead from "@/components/layout/PageHead";

const PageTerm = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { loading, data, error } = useSelector((state) => state.terms);
  console.log("937459375jfehgegh", data);

  useEffect(() => {
    dispatch(getTermsRequest());
  }, [dispatch]);

  //   if (loading) {
  //     return (
  //       <p style={{ padding: "40px", textAlign: "center" }}>
  //         <CircularProgress size={40} sx={{ color: "#00C29B" }} />
  //       </p>
  //     );
  //   }

  //   if (error) {
  //     return (
  //       <p style={{ padding: "40px", color: "red", textAlign: "center" }}>
  //         Error loading data: {error}
  //       </p>
  //     );
  //   }

  // const termsOnly = Array.isArray(terms) ? terms?.data?.filter(item => item.title.toLowerCase() === "terms") : [];
  const termsOnly = Array.isArray(data)
    ? data.filter((item) => item.title.toLowerCase() === "terms")
    : [];
  console.log("termsOnlytermsOnly", termsOnly);
  return (
    <>
      <PageHead headTitle={"Terms and Conditions | Airbnb"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              backgroundColor: theme.palette.background.default,
              py: 8,
              px: isMobile ? 2 : 4,
            }}
          >
            <Box
              sx={{ width: "100%", maxWidth: "800px", color: "text.primary" }}
            >
              <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4 }}>
                <Link href="/" passHref>
                  <Typography
                    component="a"
                    color="inherit"
                    sx={{
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    Home
                  </Typography>
                </Link>
                <Typography color="text.primary">
                  Terms and Conditions
                </Typography>
              </Breadcrumbs>

              {loading ? (
                <Typography textAlign="center">
                  <CircularProgress size={40} sx={{ color: "#00C29B" }} />
                </Typography>
              ) : termsOnly.length === 0 ? (
                <Paper elevation={0} sx={{ p: 3, textAlign: "center" }}>
                  <Typography variant="body1">
                    No Terms & Conditions data available.
                  </Typography>
                </Paper>
              ) : (
                termsOnly.map((term) => (
                  <Paper
                    key={term.id}
                    elevation={0}
                    sx={{
                      mb: 4,
                      p: isMobile ? 2 : 3,
                      backgroundColor: theme.palette.background.paper,
                    }}
                  >
                    <Typography
                      variant="h4"
                      component="h1"
                      sx={{
                        fontWeight: 700,
                        mb: 2,
                        fontSize: isMobile ? "1.5rem" : "1.75rem",
                      }}
                    >
                      {term.title}
                    </Typography>

                    <Box
                      sx={{
                        whiteSpace: "pre-wrap",
                        fontSize: isMobile ? "14px" : "16px",
                        color: theme.palette.text.primary,
                        lineHeight: 1.6,
                        fontWeight: 400,
                        padding: theme.spacing(2),
                        borderRadius: theme.shape.borderRadius,
                        backgroundColor: theme.palette.background.default,
                        overflowX: "auto",
                        fontFamily: theme.typography.fontFamily,
                      }}
                      dangerouslySetInnerHTML={{ __html: term.content }}
                    />

                    <Typography
                      variant="body2"
                      sx={{
                        mt: 2,
                        color: "text.secondary",
                        fontSize: "18px",
                        fontWeight: "500",
                      }}
                    >
                      Last Updated:{" "}
                      {new Date(term.updated_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </Typography>
                  </Paper>
                ))
              )}
            </Box>
          </Box>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default PageTerm;
