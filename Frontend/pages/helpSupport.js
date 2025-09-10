import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
} from "@mui/material";
import ContactSupportPage from "./contactSupport";
import TicketManagement from "./ticketManagement";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import PageHead from "@/components/layout/PageHead";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import ContactEmergencyOutlinedIcon from "@mui/icons-material/ContactEmergencyOutlined";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useTranslation } from "react-i18next";

const HelpSupportUser = () => {
  const {t}=useTranslation();
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [selectedSubTab, setSelectedSubTab] = useState(0);

  const menuItems = [
    { id: 0, label: t("helpAndSupport.helpCenter"), icon: <HelpOutlineOutlinedIcon fontSize="small" /> },
    { id: 1, label: t("helpAndSupport.contactSupport"), icon: <ContactEmergencyOutlinedIcon fontSize="small" /> },
    { id: 2, label: t("helpAndSupport.ticketManagement"), icon: <ConfirmationNumberOutlinedIcon fontSize="small" /> },
  ];

  const subTabs = [t("helpAndSupport.contactSupport"), t("helpAndSupport.accountManagement"), t("helpAndSupport.faqs")];

  // Example Q&A data for each sub-tab
  const tabContent = {
    0: {
      question: t("helpCenter.faqTitle"),
      answer:
        t("helpAndSupport.supportInfo"),
    },
    1: {
      question:  t("helpAndSupport.changeAccountDetailsQ"),
      answer:
        t("helpAndSupport.changeAccountDetailsA"),
    },
    2: {
      question: t("helpAndSupport.findAnswersQ"),
      answer:
        t("helpAndSupport.findAnswersA"),
    },
  };

  const renderRightContent = () => {
    if (selectedMenu === 0) {
      return (
        <>
          {/* Sub Tabs */}
          <Box sx={{ display: "flex", gap: 4, mb: 3 }}>
            {subTabs.map((tab, index) => (
              <Typography
                key={index}
                onClick={() => setSelectedSubTab(index)}
                sx={{
                  cursor: "pointer",
                  fontWeight: selectedSubTab === index ? 600 : 400,
                  borderBottom: selectedSubTab === index ? "2px solid #00C29B" : "none",
                  pb: 0.5,
                  color: selectedSubTab === index ? "#00C29B" : "#000",
                }}
              >
                {tab}
              </Typography>
            ))}
          </Box>

          {/* Q&A Card */}
          <Box
            sx={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              p: 2,
              backgroundColor: "#fff",
              width: "100%",
              maxWidth: 600,
            }}
          >
            <Typography sx={{ fontWeight: 500, mb: 1 }}>
              {tabContent[selectedSubTab].question}
            </Typography>
            <Typography sx={{ fontSize: "14px", color: "#555" }}>
              {tabContent[selectedSubTab].answer}
            </Typography>
          </Box>
        </>
      );
    } else if (selectedMenu === 1) {
      return <ContactSupportPage />;
    } else if (selectedMenu === 2) {
      return <TicketManagement />;
    }
  };

  return (
    <>
      <PageHead headTitle={"Help and Support"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container maxWidth="xl" className="container-main" sx={{ display: "flex", gap: 4, pt: "40px !important" }}>
          
          {/* Left Sidebar Box */}
          <Box
            sx={{
              width: 280,
              border: "1px solid #ddd",
              borderRadius: "12px",
              backgroundColor: "#fff",
              p: 1,
              height: "fit-content",
            }}
          >
            {menuItems.map((item) => (
              <Box
                key={item.id}
                onClick={() => setSelectedMenu(item.id)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 1.5,
                  mb: 0.5,
                  borderRadius: "8px",
                  cursor: "pointer",
                  backgroundColor:
                    selectedMenu === item.id ? "rgba(0,194,155,0.1)" : "transparent",
                  "&:hover": {
                    backgroundColor:
                      selectedMenu === item.id ? "rgba(0,194,155,0.1)" : "rgba(0,0,0,0.03)",
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  {item.icon}
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: "14px",
                      color: selectedMenu === item.id ? "#00C29B" : "#000",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
                <ChevronRightIcon
                  sx={{
                    fontSize: "18px",
                    color: selectedMenu === item.id ? "#00C29B" : "#aaa",
                  }}
                />
              </Box>
            ))}
          </Box>
          {/* Right Content */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
             {t("helpAndSupport.issueFacing")}
            </Typography>
            {renderRightContent()}
          </Box>
        </Container>
      </div>
    </>
  );
};

export default HelpSupportUser;
