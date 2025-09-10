import React, { useState, useEffect } from "react";
import PageHead from "@/components/layout/PageHead";
import {
  Button,
  CircularProgress,
  Container,
  Box,
  Typography,
  Grid,
} from "@mui/material";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import axios from "axios";
import { updateLanguage } from "@/store/master/action";
import HeaderUser from "./header/Header";
import SidebarUser from "./sidebarUser";
import UserFooter from "./footer/Footer";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const UpdateLanguage = () => {
  const router = useRouter();
  const {t}=useTranslation();
  const [selected, setSelectedLanguages] = useState("");
  const [selectedID, setSelectedLanguagesID] = useState("");
  const [languages, setLanguages] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const userdetails = JSON.parse(localStorage.getItem("Authuserdetails"));

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await axios.get(
          "https://api.pealrstreet.com/api/v1/admin/languages-list/"
        );
        if (Array.isArray(response.data)) {
          setLanguages(response.data);
        } else if (response.data && Array.isArray(response.data.data)) {
          setLanguages(response.data.data);
        } else {
        }
      } catch (error) {
      } finally {
      }
    };
    fetchLanguages();
    setSelectedLanguages(userdetails?.user?.languageCode);
  }, []);
  const filteredLanguages = languages.filter((language) =>
    language.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const handleLanguageSelect = (language) => {
    setSelectedLanguages(language.code);
    setSelectedLanguagesID(language.id);
  };
  const handleLanguageChange = () => {
    setLoading(true);
    const userData = JSON.parse(localStorage.getItem("Authuserdetails"));
    const userID = userData?.user?.id;

    if (!userID) {
      toast.error("User ID not found. Please log in again.");
      return;
    }
    const payload = {
      language: selectedID,
    };
    dispatch(
      updateLanguage(userID, payload, (response, error) => {
        setLoading(false);
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          if (userData && userData.user) {
            userData.user.languageCode = selected;
            localStorage.setItem("Authuserdetails", JSON.stringify(userData));
          }
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  return (
    <>
      <PageHead headTitle={"Update Language"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <Grid container justifyContent="center">
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: "flex",
                justifyContent: "center",
                // height: "100vh",
              }}
            >
              <Box className="dropdowns" sx={{ width: "100%" }}>
                <Box sx={{ position: "relative", height: "50px" }}>
                  <Typography
                    variant="h5"
                    className="color-brand-1"
                    sx={{
                      textAlign: "center",
                      margin: 0,
                      position: "absolute",
                      width: "100%",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 0,
                      fontSize: { xs: "16px", sm: "18px" },
                      fontWeight: "bold",
                    }}
                  >
                    {t("sidebar.Language")}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontSize: { xs: "14px", sm: "16px" },
                    // lineHeight: "26.82px",
                    textAlign: "center",
                    paddingBottom: "5px",
                  }}
                >
                  {t("languageSelect.title")}
                </Typography>

                <Box
                  sx={{
                    border: "1px solid #00000038",
                    p: { xs: 2, sm: 1 },
                    borderRadius: "12px",
                    maxWidth: { xs: "100%", sm: "400px",md: "420px",lg:"480px" },
                    mx: "auto",
                  }}
                >
                  <Box
                    sx={{
                      overflowY: "auto",
                      borderRadius: "10px",
                      p: 2,
                      scrollbarWidth: "none",
                      height: { xs: "300px", sm: "400px",md: "400px",lg:"400px" }, 
                      maxHeight: { xs: "400px", sm: "580px" },
                      "&::-webkit-scrollbar": {
                        display: "none",
                      },
                    }}
                  >
                    {filteredLanguages.map((language) => (
                      <Box
                        key={language.id}
                        className={`dropdown-items ${
                          selected === language.code ? "active" : ""
                        }`}
                        onClick={() => handleLanguageSelect(language)}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          cursor: "pointer",
                          p: 1,
                          justifyContent: "space-between",
                          borderRadius: "8px",
                          transition: "background 0.2s",
                        //   "&:hover": {
                        //     backgroundColor: "#f5f5f5",
                        //   },
                        }}
                      >
                        <img
                          src={language.image}
                          alt={`Flag of ${language.name}`}
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                        />
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flex: 1,
                          }}
                        >
                          <Typography
                            className="font_design"
                            sx={{ fontSize: { xs: "13px", sm: "14px" } }}
                          >
                            {language.name}
                          </Typography>
                          <Typography
                            className="native-name"
                            sx={{
                              fontSize: { xs: "12px", sm: "14px" },
                              color: "text.secondary",
                            }}
                          >
                            {language.translateName}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>

                  {/* Save Button */}
                  <Box display="flex" justifyContent="center" sx={{ mt: 2 }}>
                    <Button
                      onClick={handleLanguageChange}
                      variant="contained"
                      sx={{
                        textTransform: "none",
                        borderRadius: "8px",
                        backgroundColor: "#00C29B",
                        "&:hover": {
                        //   backgroundColor: "#00a985",
                          boxShadow: "none",
                        },
                        fontWeight: "bold",
                        boxShadow: "none",
                        minWidth: { xs: "90px", sm: "120px" },
                        fontSize: { xs: "14px", sm: "16px" },
                        py: 1,
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={22} sx={{ color: "#fff" }} />
                      ) : (
                         t("buttons.save")
                      )}
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default UpdateLanguage;
