import React, { useState, useEffect } from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Container,
  Grid,
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { getToken } from "@/Services/authService";
import { updateCategory } from "@/store/master/action";
import { toast } from "react-toastify";
import PageHead from "@/components/layout/PageHead";
import HeaderUser from "./header/Header";
import SidebarUser from "./sidebarUser";
import UserFooter from "./footer/Footer";
import { useTranslation } from "react-i18next";

const UpdateCategory = () => {
  const { t } = useTranslation();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState({});
  const [category, setCategory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const token =
    typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          "https://api.pealrstreet.com/api/v1/admin/categories-list/"
        );
        if (Array.isArray(response.data)) {
          setCategory(response.data); // Set country list from API
        } else if (response.data && Array.isArray(response.data.data)) {
          setCategory(response.data.data); // Adjust based on API response structure
        } else {
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories(); // Call the function to fetch the country list
    const UserData = JSON.parse(localStorage.getItem("Authuserdetails"));
    const categoriesOld = UserData?.user?.categories;
    setSelectedCategories(categoriesOld);
  }, []);

  const handleCategorySelect = (category) => {
    if (selectedCategories.includes(category.id)) {
      setSelectedCategories(
        selectedCategories.filter((id) => id !== category.id)
      );
      setSelectedSubcategories((prev) => {
        const updatedSubcategories = { ...prev };
        delete updatedSubcategories[category.id];
        return updatedSubcategories;
      });
    } else {
      setSelectedCategories([...selectedCategories, category.id]);
      setSelectedSubcategories((prev) => ({
        ...prev,
        [category.id]: [],
      }));
    }
  };

  const handleSubcategorySelect = (categoryId, subcategory) => {
    setSelectedSubcategories((prev) => ({
      ...prev,
      [categoryId]: [...(prev[categoryId] || []), subcategory.id],
    }));
  };

  const handleContinue = () => {
    setLoading(true);
    const registerUser = JSON.parse(localStorage.getItem("Authuserdetails"));
    const userID = registerUser?.user?.id;
    const payload = { category: selectedCategories };
    console.log("gggggggggggggggg", selectedCategories);
    return;
    dispatch(
      updateCategory(userID, payload, (response, error) => {
        setLoading(false);
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);

          //   if (userData && userData.user) {
          //     userData.user.categories = selected;
          //     localStorage.setItem("Authuserdetails", JSON.stringify(userData));
          //   }
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/foods.css" />
      </Head>
      <PageHead headTitle={"Update Language"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <Box
            className="category-container"
            sx={{
              mt: 0.5,
              mb: 2.5,
              textAlign: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", fontSize: { xs: "16px", sm: "18px" } }}
            >
              {t("favouriteCategories.title")}
            </Typography>
            <Typography sx={{ fontSize: { xs: "14px", sm: "16px" } }}>
              {t("favouriteCategories.minSelect")}
            </Typography>
            <Grid
              container
              spacing={3}
              sx={{
                mt: { xs: 0.5, sm: 1 },
                "& > .MuiGrid-item": {
                  // pl: "15px",
                  pt: "0px",
                },
              }}
            >
              {category.map((category) => (
                <Grid
                  item
                  xs={6}
                  sm={4}
                  md={3}
                  key={category.id}
                  sx={{ mb: { xs: 0, sm: 2 }, mt: 1 }}
                >
                  <Box
                    onClick={() => handleCategorySelect(category)}
                    sx={{
                      position: "relative",
                      borderRadius: "8px",
                      overflow: "hidden",
                      textAlign: "center",
                      maxHeight: "250px",

                      cursor: "pointer",
                      // border: selectedCategories.includes(category.id)
                      //     ? "2px solid #00C29B"
                      //     : "2px solid #DBDBDB",
                      p: 2,
                      transition: "0.3s",
                      "&:hover": {
                        boxShadow: "none",
                      },
                      padding: "0px",
                      boxShadow: "none",
                    }}
                  >
                    <Box
                      component="img"
                      src={category.categoriesImage}
                      alt={category.name}
                      sx={{
                        width: "100%",
                        height: "150px",
                        objectFit: "cover",
                        borderRadius: "30px",
                        mb: 0.4,
                        border: selectedCategories.includes(category.id)
                          ? "4px solid #00C29B"
                          : "4px solid #DBDBDB",
                      }}
                    />
                    <Typography
                      variant="h6"
                      className="widthposition"
                      sx={{ fontSize: "14px", fontWeight: "bold" }}
                    >
                      {category.name}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Box display="flex" justifyContent="center" sx={{ mt: 2 }}>
              <Button
                onClick={handleContinue}
                variant="contained"
                sx={{
                  textTransform: "none",
                  borderRadius: "8px",
                  backgroundColor: "#00C29B",
                  "&:hover": {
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
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default UpdateCategory;
