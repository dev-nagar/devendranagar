import React, { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import { Button, CircularProgress } from "@mui/material";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import axios from "axios";
import { updateLanguage } from "@/store/master/action";
import { ToastContainer, toast } from "react-toastify";
import { ChevronLeft } from "lucide-react";

const SelectLanguage = () => {
  const router = useRouter();
  const [selected, setSelectedLanguages] = useState([]);
  const [selectedID, setSelectedLanguagesID] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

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
  }, []);
  const filteredLanguages = languages.filter((language) =>
    language.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLanguageSelect = (language) => {
    setSelectedLanguages(language.name);
    setSelectedLanguagesID(language.id);
    const lID = language.id;
  };

  const handleLanguageChange = (languageId) => {
    setLoading(true);
    const registerUser = JSON.parse(localStorage.getItem("registeruser"));
    const userID = registerUser?.user?.id;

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
          router.push("/category");
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  const handleButtonClick = () => {
    router.push("/register");
  };

  return (
    <>
      <Layout>
        <PageHead headTitle={"Select Language"} />
        <div className="row">
          <section className="banner-register">
            <div className="mobile-hide-image">
              <div className="marketplace-logo-language">
                <img
                  src="/assets/Images/market-place-logo-new.png"
                  alt="Logo"
                  width={200}
                />
              </div>
              <div className="bottom-left-image-language">
                <img
                  src="images/Vector2.png"
                  alt="Vector2"
                  style={{
                    marginBottom: "-5px",
                    width: "40%",
                    maxWidth: "50%",
                  }}
                />
              </div>
              <div className="top-right-image">
                <img
                  src="images/Vector2.png"
                  alt="Vector2"
                  style={{
                    maxWidth: "30%",
                    transform: "rotate(180deg)",
                  }}
                />
              </div>
            </div>

            <div
              className=" main-language-section col-md-6"
              style={{
                display: "flex",
                justifyContent: "center",
                height: "100vh",
              }}
            >
              <div className="dropdowns">
                <div
                  style={{
                    position: "relative",
                    height: "10%",
                  }}
                >
                  <ChevronLeft
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      zIndex: 1,
                    }}
                    onClick={handleButtonClick}
                  />
                  <h3
                    className="color-brand-1"
                    style={{
                      textAlign: "center",
                      margin: 0,
                      position: "absolute",
                      width: "100%",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 0,
                    }}
                  >
                    Language
                  </h3>
                </div>
                <p
                  style={{
                    fontSize: "20px",
                    lineHeight: "26.82px",
                    textAlign: "center",
                    paddingBottom: "5px",
                  }}
                >
                  Please select your language
                </p>
                <div className="dropdown-content">
                  <div className="custom-language-design">
                    {filteredLanguages.map((language) => (
                      <div
                        key={language.id}
                        className={`dropdown-items ${
                          selected === language.name ? "active" : ""
                        }`}
                        onClick={() => handleLanguageSelect(language)}
                      >
                        <img
                          src={language.image}
                          alt={`Flag of ${language.name}`}
                          className="flag-icon"
                        />
                        <span className="font_design">{language.name}</span>
                        <span className="native-name">
                          {language.translateName}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="align-items-center">
                  <div
                    className=" text-center"
                    style={{
                      marginTop: "20px",
                      position: "sticky",
                      bottom: "20px",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      onClick={handleLanguageChange}
                      className="btn btn-brand-lg font-md-bold"
                      style={{
                        fontSize: "20px",
                        height: "45px",
                        textAlign: "center",
                        display: "flex",
                        backgroundColor: "#000 !important",
                        textTransform: "none",
                      }}
                      disabled={loading}
                    >
                      {loading ? (
                        <CircularProgress size={24} sx={{ color: "#fff" }} />
                      ) : (
                        "Continue"
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

export default SelectLanguage;
