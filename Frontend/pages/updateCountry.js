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
import { useDispatch } from "react-redux";
import axios from "axios";
import { updateCountry } from "@/store/master/action";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import UserFooter from "./footer/Footer";
import HeaderUser from "./header/Header";
import SidebarUser from "./sidebarUser";
import { Search as SearchIcon } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const UpdateCountry = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState("");
  const userdetails = JSON.parse(localStorage.getItem("Authuserdetails"));
  const [isActive, setIsActive] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCountrySelect = (country) => {
    console.log('gggggggggggggggggggggg', country)
    setSelected(country.dialCodes[0]);
  };

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContinue = () => {
    setLoading(true);
    const userData = JSON.parse(localStorage.getItem("Authuserdetails"));
    const userID = userData?.user?.id;
    const payload = { country: selected };
    dispatch(
      updateCountry(userID, payload, (response, error) => {
        setLoading(false);
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  useEffect(() => {
    const fetchCountries = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          "https://api.pealrstreet.com/api/v1/admin/country-list/"
        );
        if (Array.isArray(response.data)) {
          if (userData && userData.user) {
            userData.user.countryCode = selected;
            localStorage.setItem("Authuserdetails", JSON.stringify(userData));
          }
          setCountries(response.data);
        } else if (response.data && Array.isArray(response.data.data)) {
          setCountries(response.data.data);
        } else {
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };
    fetchCountries();
    setSelected(userdetails?.user?.countryCode);
  }, []);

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
                // alignItems: "center",
                // minHeight: "100vh", // better than fixed height
                px: { xs: 2, sm: 4 }, // padding for small screens
              }}
            >
              <Box
                className="dropdowns"
                sx={{
                  width: "100%",
                  maxWidth: { xs: "100%", sm: "400px" }, // responsive max width
                }}
              >
                {/* Title */}
                <Box sx={{ mb: 1 }}>
                  <Typography
                    variant="h5"
                    className="color-brand-1"
                    sx={{
                      textAlign: "center",
                      fontSize: { xs: "16px", sm: "18px" },
                      fontWeight: "bold",
                    }}
                  >
                    {t("sidebar.Country")}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: "14px", sm: "16px" },
                      lineHeight: 1.6,
                      textAlign: "center",
                      mt: 0.5,
                      color: "text.secondary",
                    }}
                  >
                    {t("countrySelect.title")}
                  </Typography>
                </Box>

                {/* Search Input */}
                <Box sx={{ position: "relative", mb: 2 }}>
                  <input
                    type="text"
                    placeholder={t("countrySelect.searchPlaceholder")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      fontWeight: 500,
                      fontSize: "16px",
                      height: "40px",
                      color: "#000",
                      borderRadius: "10px",
                      border: "1px solid #00C29B",
                      padding: "5px 40px 5px 14px",
                      width: "100%",
                    }}
                  />
                  <SearchIcon
                    sx={{
                      color: "#7f7e7e",
                      position: "absolute",
                      right: 10,
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                </Box>

                {/* Country List */}
                <Box
                  className="dropdown-content"
                  sx={{
                    maxHeight: {
                      xs: "250px",
                      sm: "400px",
                      md: "400px",
                      lg: "400px",
                      xl: "500px",
                    },
                    overflowY: "auto",
                    borderRadius: "8px",
                    border: "1px solid #e0e0e0",
                    p: 1,
                    mb: 2,
                    scrollbarWidth: "thin",
                    "&::-webkit-scrollbar": {
                      width: "4px",
                    },
                    "&::-webkit-scrollbar-thumb": {
                      backgroundColor: "#ccc",
                      borderRadius: "8px",
                    },
                  }}
                >
                  <Box className="custom-language-design">
                    {filteredCountries.map((country) => (
                      <Box
                        key={country.id}
                        className={`dropdown-items ${selected === country.dialCodes.includes(selected) ? "active" : ""
                          }`}
                        onClick={() => handleCountrySelect(country)}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          cursor: "pointer",
                          p: 1,
                          borderRadius: "6px",
                          transition: "background 0.2s",
                        }}
                      >
                        <img
                          src={country.image}
                          alt={`Flag of ${country.name}`}
                          style={{
                            width: 28,
                            height: 20,
                            objectFit: "cover",
                            borderRadius: "4px",
                          }}
                        />
                        {/* <Typography
                          className="font_design"
                          sx={{ fontSize: { xs: "13px", sm: "14px" } }}
                        >
                          {country.dialCodes[0]}
                        </Typography> */}
                        <Typography
                          className="font_design"
                          sx={{ fontSize: { xs: "13px", sm: "14px" } }}
                        >
                          {country.name}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                {/* Continue Button */}
                <Box display="flex" justifyContent="center">
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={handleContinue}
                    disabled={loading}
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
                      maxWidth: { xs: "100px", sm: "140px" },
                      fontSize: { xs: "14px", sm: "16px" },
                      py: 1,
                      boxShadow: "none",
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

export default UpdateCountry;
