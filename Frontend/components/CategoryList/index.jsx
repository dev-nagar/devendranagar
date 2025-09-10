import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import {
  Tabs,
  Tab,
  Box,
  Grid,
  useTheme,
  Typography,
  Button,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
// new code
import { useDispatch } from "react-redux";
import { getSubCategoryListByCategory } from "@/store/master/action";
import { ChevronLeft, ChevronRight } from "lucide-react";
const CategoryList = ({
  activeTab,
  activeCategory,
  onCategoryChange = () => {},
  selectedSubCategories,
  onSubCategoryChange = () => {},
  onSubCategoryStoreAll = () => {},
}) => {
 
  const theme = useTheme();
  const dispatch = useDispatch();
  const isSmallScreen = useMediaQuery("(max-width: 768px)");
  const sliderRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const settings = {
    dots: false,
    infinite: false,
  };
  const [valueActiveTab, setValueActiveTab] = useState(0);

  const [subcategories, setSubcategories] = useState([]);
  const [isLanguageToggled, setIsLanguageToggled] = useState(false);

  const [storeSelectedSubCategry, setStoreSelectedSubCategry] = useState([]);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Set initial width
    setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchCategories = async () => {
    if (categories.length > 0) return;

    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        "https://api.pealrstreet.com/api/v1/admin/categories-list/"
      );

      let categoriesData = [];
      if (Array.isArray(response.data)) {
        categoriesData = response.data;
      } else if (response.data?.data && Array.isArray(response.data.data)) {
        categoriesData = response.data.data;
      } else {
        throw new Error("Unexpected API response format");
      }

      const formattedCategories = categoriesData.map((category) => ({
        id:
          category.id ||
          category._id ||
          Math.random().toString(36).substr(2, 9),
        name: category.name || category.title || "Unnamed Category",
        categoriesImage: category.categoriesImage || "",
        slug: category.slug || "",
      }));
      setCategories(formattedCategories);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();

  }, []);

  const handleCategoryClick = (category) => {
    onSubCategoryChange([]);
    setStoreSelectedSubCategry([]);
    onCategoryChange({
      name: category.name,
      id: category.id,
      categoriesImage: category.categoriesImage,
      slug: category.slug,
    });
  };
  const handleChange = (event, newValue) => {
    setValueActiveTab(newValue);
  };

  useEffect(() => {
    try {
      if (activeCategory?.id) {
        dispatch(
          getSubCategoryListByCategory(
            { parentCategoryIds: [activeCategory?.id] },
            (response, error) => {
              if (response?.statusCode === 200) {
                setSubcategories(response?.data);
                onSubCategoryStoreAll(response?.data[0]?.subcategories);
              } else {
                console.error("Failed to fetch subcategories:", error);
              }
            }
          )
        );
      }
    } catch (err) {
      console.error("An unexpected error occurred:", err);
      // toast.error("An unexpected error occurred while fetching subcategories.");
    }

  
  }, [activeCategory?.id, dispatch]);

  const handleSubCategorySelect = (categoryId) => {
    onSubCategoryChange((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
    setStoreSelectedSubCategry((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };
  const handleSelectAll = () => {
    if (
      storeSelectedSubCategry?.length ===
      subcategories[0]?.subcategories?.length
    ) {
      onSubCategoryChange([]);
      setStoreSelectedSubCategry([]);
    } else {
      const allIds =
        subcategories[0]?.subcategories?.map((item) => item.id) || [];
      onSubCategoryChange(allIds);
      setStoreSelectedSubCategry(allIds);
    }
  };
  const handleCloseBtn = () => {
    setStoreSelectedSubCategry([]);
    onSubCategoryChange([]);
  };
  const handleSubmitBtn = () => {
    onSubCategoryChange(storeSelectedSubCategry);
  };
  const scrollTabs = (direction) => {
    const tabsContainer = document.querySelector(
      ".slidar-sub-categry .MuiTabs-scroller"
    );
    if (tabsContainer) {
      const scrollAmount = 200; // adjust scroll speed
      if (direction === "left") {
        tabsContainer.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else if (direction === "right") {
        tabsContainer.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  // useEffect(() => {
  // if (activeTab) {
  //   // console.log('hhhhhhhhhhhhhhhhhhhhhh',categories,categories[valueActiveTab]?.slug)

  //   //   if (
  //   //     activeTab == "products" &&
  //   //     categories[valueActiveTab]?.slug !== "food_drink"
  //   //   ) {
  //   //     if (
  //   //       categories[valueActiveTab]?.slug !== "travel" ||
  //   //       categories[valueActiveTab]?.slug !== "art_and_culture" ||
  //   //       categories[valueActiveTab]?.slug !== "music" ||
  //   //       categories[valueActiveTab]?.slug !== "relaxation" ||
  //   //       categories[valueActiveTab]?.slug !== "aesthetics" ||
  //   //       categories[valueActiveTab]?.slug !== "experiences"
  //   //     ) {
  //   //     } else {
  //   //       const result = categories.find((item) => item.slug === "food_drink");
  //   //       // index find karo
  //   //       const index = categories.findIndex(
  //   //         (item) => item.slug === "food_drink"
  //   //       );
  //   //       handleCategoryClick(result);
  //   //       setValueActiveTab(index);
  //   //     }
  //   //   } else if (
  //   //     activeTab == "service" &&
  //   //     categories[valueActiveTab]?.slug !== "travel"
  //   //   ) {
  //   //     if (
  //   //       categories[valueActiveTab]?.slug !== "food_drink" ||
  //   //       categories[valueActiveTab]?.slug !== "product_purchase"
  //   //     ) {
  //   //       const result = categories.find(
  //   //         (item) => item.slug === categories[valueActiveTab]?.slug
  //   //       );
  //   //       const index = categories.findIndex(
  //   //         (item) => item.slug === categories[valueActiveTab]?.slug
  //   //       );
  //   //       handleCategoryClick(result);
  //   //       setValueActiveTab(index);
  //   //     } else {
  //   //       const result = categories.find((item) => item.slug === "travel");
  //   //       const index = categories.findIndex((item) => item.slug === "travel");
  //   //       handleCategoryClick(result);
  //   //       setValueActiveTab(index);
  //   //     }
  //   //  }

  //   // else if(activeTab == "products" && categories[valueActiveTab]?.slug == "product_purchase"){
  //   //   console.log('2222222',categories,categories[valueActiveTab]?.slug)
  //   // }
  //   // else {
  //   //   console.log('33333333333333',categories,categories[valueActiveTab]?.slug)
  //   // }

  //   if (
  //     activeTab == "products" &&
  //     categories[valueActiveTab]?.slug != "food_drink"
  //   ) {
  //     const result = categories.find(
  //       (item) => item.slug === categories[valueActiveTab]?.slug
  //     );
  //     const index = categories.findIndex(
  //       (item) => item.slug === categories[valueActiveTab]?.slug
  //     );
  //     console.log('aaaaaaaaaaaaaaaaaaaaaaaaa',result,index)
  //       const aaaa = {
  //         id: 1,
  //         name: "Food & Drink",
  //         categoriesImage:
  //           "https://markerplacemobileapp.s3.us-east-1.amazonaws.com/uploads/1_Food__Drink_OREE9OT.jpg",
  //         slug: "food_drink",
  //       };
  //       handleCategoryClick(aaaa);
  //       setValueActiveTab(0);
  //   } else if (
  //     activeTab == "service" &&
  //     categories[valueActiveTab]?.slug != "travel"
  //   ) {
  //     const result = categories.find(
  //       (item) => item.slug === categories[valueActiveTab]?.slug
  //     );
  //     const index = categories.findIndex(
  //       (item) => item.slug === categories[valueActiveTab]?.slug
  //     );
  //     console.log('aaaaaaaaaaaaaaaaaaaaaaaaa',result,index)
  //       const bbbbbbbbbbb = {
  //         name: "Travel",
  //         id: 2,
  //         categoriesImage:
  //           "https://markerplacemobileapp.s3.us-east-1.amazonaws.com/uploads/2_Travel_7OSf1X7.jpg",
  //         slug: "travel",
  //       };
  //       handleCategoryClick(bbbbbbbbbbb);
  //       setValueActiveTab(1);
  //   }

  //   // if (activeTab == "products" && valueActiveTab != 0) {
  //   //   const aaaa = {
  //   //     id: 1,
  //   //     name: "Food & Drink",
  //   //     categoriesImage:
  //   //       "https://markerplacemobileapp.s3.us-east-1.amazonaws.com/uploads/1_Food__Drink_OREE9OT.jpg",
  //   //     slug: "food_drink",
  //   //   };
  //   //   handleCategoryClick(aaaa);
  //   //   setValueActiveTab(0);
  //   // }{
  //   //   if (activeTab == "service" && valueActiveTab != 1) {
  //   //     const bbbbbbbbbbb = {
  //   //       "name": "Travel",
  //   //       "id": 2,
  //   //       "categoriesImage": "https://markerplacemobileapp.s3.us-east-1.amazonaws.com/uploads/2_Travel_7OSf1X7.jpg",
  //   //       "slug": "travel"
  //   //   }
  //   //     handleCategoryClick(bbbbbbbbbbb);
  //   //     setValueActiveTab(1);
  //   //   }
  //   // }
  // }
  //   }, [activeTab]);
  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Tabs
          value={valueActiveTab}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="category tabs category-tabs"
          sx={{
            // borderBottom: "2px solid #ddd",
            "& .MuiTab-root": {
              fontWeight: 600,
              fontSize: {
                xs: "14px", // smaller font on mobile
                sm: "14px", // slightly larger on small screens
                md: "16px", // default on medium and up
              },
              textTransform: "none",
              padding: "10px 2px",
              // marginRight: {xs: "3px", sm: "25px",md: "32px"},
              //md: "16px",xl:"23px"
              marginRight: { xs: "1%", sm: "1.9%", md: "1.9%", xl: "3.8%" },
            },
            "& .Mui-selected": {
              color: "#00C29B !important",
              borderBottom: "5px solid #00C29B",
            },
            "& .MuiTabs-indicator": {
              backgroundColor: " #00C29B",
            },
            // "& .MuiTabs-flexContainer": {
            //     gap: { xs: "0px", sm: "5px", md: "38px" },
            //   },
          }}
          className="slidar-categry"
        >
          {categories.map((category, idx) => (
            <Tab
              key={category.id}
              label={category.name}
              onClick={() => handleCategoryClick(category)}
            />
          ))}
        </Tabs>
      </Box>
      <Box sx={{ width: "100%" }}>
        {/* <Grid container spacing={1} mb={0}>
          {subcategories[0]?.subcategories?.map((subcategory) => (
            <Grid
              item
              key={subcategory.id}
              sx={{ paddingLeft: "0px", alignItems: "center" }}
            >
              <Box
                onClick={() => handleSubCategorySelect(subcategory.id)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  padding: 1,
                  cursor: "pointer",
                  height: "100%",
                }}
              >
                <Box
                  component="img"
                  src={subcategory.image || "/placeholder-image.jpg"}
                  alt={subcategory.name}
                  sx={{
                    width: "100%",
                    height: "90px",
                    maxWidth: "140px",
                    objectFit: "cover",
                    borderRadius: 5,
                    mb: 1,
                    backgroundColor: theme.palette.grey[200],
                    border: storeSelectedSubCategry?.includes(subcategory.id)
                      ? "3px solid #00C29B"
                      : "2px solid transparent",
                    boxSizing: "border-box",
                  }}
                />
                <Typography
                  variant="subtitle1"
                  textAlign="center"
                  sx={{
                    wordBreak: "break-word",
                    fontWeight: 500,
                    fontSize: "14px",
                    lineHeight: "100%",
                  }}
                >
                  {subcategory.name}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid> */}

        <Box
          display="flex"
          flexDirection={{ xs: "row", sm: "row", md: "row" }}
          sx={{ mt: 0.5 }}
          gap={1}
          position="relative"
          width="100%"
        >
          <Box
            display="flex"
            justifyContent={{
              sm: "flex-start",
              xs: "flex-start",
              md: "flex-start",
            }}
            alignItems="flex-end"
            width={{ xs: "50%", md: "50%" }}
          >
            <Button
              onClick={handleSelectAll}
              sx={{
                textDecoration: "underline",
                color: "#000",
                fontWeight: 600,
                fontSize:{
                  xs:"0.9rem",sm:"1rem"
                },
                textTransform: "none",
              }}
            >
              {storeSelectedSubCategry?.length ===
              subcategories[0]?.subcategories?.length
                ? "All Selected"
                : "All Select"}
            </Button>
            <IconButton onClick={handleCloseBtn} aria-label="close">
              <CloseIcon
                sx={{
                  // fontSize: {
                  //   xs: 20,
                  //   sm: 30,
                  // },
                  color:"#000",
                  fontSize: {
                    xs: 20,   
                    sm: 22,   
                    md: 22, 
                    lg: 22,
                    xl: 22, 
                  },
                }}
              />
            </IconButton>
          </Box>
          <Box
            display="flex"
            justifyContent={{ xs: "flex-end", md: "flex-end" }}
            alignItems="flex-end"
            gap={1}
            width={{ xs: "50%", md: "50%" }}
          >
           
            {/* <Box
              sx={{
                position: "absolute",
                top: "50%",
                right: 0,
                transform: "translateY(-50%)",
                display: "flex",
                gap: "6px",
              }}
            >
              <IconButton
                sx={{
                  border: "1px solid #e0e0e0",
                  borderRadius: "50%",
                  backgroundColor: "#fff",
                  width: 32,
                  height: 32,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                }}
                onClick={() => scrollTabs("left")}
              >
                <ChevronLeft fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  border: "1px solid #e0e0e0",
                  borderRadius: "50%",
                  backgroundColor: "#fff",
                  width: 32,
                  height: 32,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                }}
                onClick={() => scrollTabs("right")}
              >
                <ChevronRight fontSize="small" />
              </IconButton>
            </Box> */}
          </Box>
        </Box>

        <Box sx={{ position: "relative" }}>
          <Tabs
            value={storeSelectedSubCategry}
            onChange={handleSubCategorySelect}
            variant="scrollable"
            // scrollButtons="auto"
            aria-label="subcategory tabs"
            className="slidar-sub-categry"
            scrollButtons={false} // hide MUI's default buttons
            TabIndicatorProps={{ style: { display: "none" } }}
            sx={{
              "& .MuiTabs-flexContainer": {
                gap: { xs: "0px", sm: "15px", md: "16px", xl: "23px" },
              },
              "& .MuiTab-root": {
                minWidth: "unset",
                padding: 0,
              },
            }}
          >
            {subcategories[0]?.subcategories?.map((subcategory, index) => (
              <Tab
                key={subcategory.id}
                label={
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      mb: "10px", // marginBottom
                      // Uncomment or adjust if needed:
                      // maxWidth: "140px",
                      // minWidth: "140px",
                      // minWidth: "110px",
                      // maxWidth: "120px",
                      // height: "100%",
                      minWidth: { xs: "110px", md: "auto" },
                      // maxWidth: { xs: "120px", md: "none" },
                      maxWidth: { xs: "120px", md: "130px" },
                      height: "100%",
                    }}
                  >
                    <Box
                      component="img"
                      src={subcategory.image || "/placeholder-image.jpg"}
                      alt={subcategory.name}
                      sx={{
                        height: "90px",
                        width: "130px",
                        objectFit: "cover",
                        borderRadius: 5,
                        mb: 0.5,
                        backgroundColor: theme.palette.grey[200],
                        border: storeSelectedSubCategry?.includes(
                          subcategory.id
                        )
                          ? "5px solid #00C29B"
                          : "5px solid transparent",
                        boxSizing: "border-box",
                      }}
                    />
                    <Typography
                      variant="subtitle1"
                      textAlign="center"
                      sx={{
                        fontWeight: 500,
                        fontSize: "14px",
                        wordBreak: "break-word",
                        lineHeight: 1.2,
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        textAlign: "center",
                        justifyContent: "center",
                        // width:"100px"
                      }}
                    >
                      {subcategory.name}
                    </Typography>
                  </Box>
                }
                onClick={() => handleSubCategorySelect(subcategory.id)}
              />
            ))}
          </Tabs>
        </Box>
      </Box>
    </>
  );
};

export default CategoryList;
