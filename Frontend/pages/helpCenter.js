import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Tab,
  Tabs,
  Typography,
  TextField,
  InputAdornment,
  useMediaQuery,
  useTheme,
  CircularProgress,
  Alert,
  Card,
} from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import Layout from "@/components/layout/Layout";
import AccountProfiles from "@/components/helpSupport/AccountProfiles";
import OrdersPayments from "@/components/helpSupport/OrersPayments";
import Contact from "@/components/helpSupport/Contact";
import { getHelpSupport } from "@/store/helpSupport/action";
import { useDispatch, useSelector } from "react-redux";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import PageHead from "@/components/layout/PageHead";
// const AccountProfiles = React.lazy(() => import('@/components/helpSupport/AccountProfiles'));
// const OrdersPayments = React.lazy(() => import('@/components/helpSupport/OrdersPayments'));
// const Contact = React.lazy(() => import('@/components/helpSupport/Contact'));

const HelpCenter = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [value, setValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();
  const { helpSupport, loading, error } = useSelector(
    (state) => state.helpSupport
  );
  const [activeTab, setActiveTab] = useState(false);

  useEffect(() => {
    dispatch(getHelpSupport());
  }, [dispatch]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setActiveTab(newValue);
  };

  const categories = helpSupport?.categories || [];

  const tabComponents = categories.map((category) => {
    let Component;
    switch (category.id) {
      case 1:
        Component = AccountProfiles;
        break;
      case 2:
        Component = Contact;
        break;
      case 4:
        Component = OrdersPayments;
        break;
      default:
        Component = () => <Typography>Content not available</Typography>;
    }

    return {
      id: category.id,
      label: category.title,
      faqs: Array.isArray(category.faqs) ? category.faqs : [],
      Component,
    };
  });

  const styles = {
    container: {
      maxWidth: "100%",
      margin: "3rem auto",
      padding: "1rem",
      fontFamily: "Roboto, sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      width: { xs: "100%", sm: "80%", md: "60%" },
      maxWidth: "800px",
      padding: "1rem",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.15)",
    },
  };

  return (
    <>
      <PageHead headTitle={"Help Center"} />
      <Typography
        fontWeight="bold"
        sx={{ textAlign: "center", pb: 3, fontSize: { xs: "16px", md: "18px" } }}
      >
        What issue are you facing ?
      </Typography>
      <Container fluid className="container mt-0" style={styles.container}>
        <Card sx={styles.card}>
          <Box sx={{ width: "100%" }}>
            {tabComponents.length > 0 ? (
              <>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs
                    value={value}
                    onChange={handleChange}
                    variant={isMobile ? "scrollable" : "standard"}
                    scrollButtons="auto"
                    allowScrollButtonsMobile
                    aria-label="help center tabs"
                    textColor="inherit"
                    TabIndicatorProps={{
                      style: {
                        backgroundColor: theme.palette.success.main,
                        height: 4,
                        fontSize: "20px",
                        fontWeight: 700,
                        marginTop: "10px",
                        marginBottom: "15px",
                        marginLeft: "10px",
                      },
                    }}
                    
                  >
                    {tabComponents.map((tab, index) => (
                      <Tab
                        key={tab?.id}
                        label={tab?.label}
                        iconPosition="start"
                        sx={{
                          minHeight: 60,
                          margin: 0,
                          fontWeight: value === index ? 700 : 500,
                          fontSize: { xs: "16px", md: "18px" } ,
                          color:
                            value === index
                              ? theme.palette.success.main
                              : "black",
                          transition: "color 0.3s",
                          fontWeight: 700,
                          marginTop: "10px",
                          marginBottom: "15px",
                          marginLeft: "10px",
                          textTransform: "none",
                        }}
                      />
                    ))}
                  </Tabs>
                </Box>
                <Box sx={{ pt: 3 }}>
                  <Typography
                    gutterBottom
                    sx={{
                      mb: 0,
                      ml: 2.5,
                      fontWeight: 700,
                      fontSize: { xs: "16px", md: "18px" } 
                    }}
                  >
                    {tabComponents[value]?.label}
                  </Typography>
                  {(() => {
                    const SelectedComponent = tabComponents[value]?.Component;
                    return SelectedComponent ? (
                      <SelectedComponent faqs={tabComponents[value].faqs} />
                    ) : null;
                  })()}
                </Box>
              </>
            ) : (
              <Typography variant="body1" sx={{ textAlign: "center", py: 4 }}>
                No help content available
              </Typography>
            )}
          </Box>
        </Card>
      </Container>
    </>
  );
};

export default HelpCenter;
