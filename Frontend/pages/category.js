import React, { useState, useEffect } from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { Button, CircularProgress } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { getToken } from "@/Services/authService";
import { updateCategory } from "@/store/master/action";
import { toast } from "react-toastify";

const Category = () => {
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
    } else if (selectedCategories.length < 3) {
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
    const registerUser = JSON.parse(localStorage.getItem("registeruser"));
    const userID = registerUser?.user?.id;
    const payload = { category: selectedCategories };
    dispatch(
      updateCategory(userID, payload, (response, error) => {
        setLoading(false);
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          router.push("/reels");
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
      <Layout>
        <div className="category-container mt-50 text-center mb-20">
          <h4 className="category-heading">Favorite Category</h4>
          <p className="fontheightwidth">Please select 3 favorite Categories</p>
          <div className="category-item-container mt-30">
            <div className="category-items">
              {category.map((category) => (
                <div
                  key={category.id}
                  className={`category-item-card ${selectedCategories.includes(category.id) ? "selected" : ""
                    }`}
                  onClick={() => handleCategorySelect(category)}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={category.categoriesImage}
                    alt={category.name}
                    key={category.id}
                    className={`category-image ${selectedCategories.includes(category.id) ? "selected" : ""
                      }`}
                    onClick={() => handleCategorySelect(category)}
                  />
                  <div
                    className="category-item-info"
                    style={{
                      padding: "0px 0px 0px 0px",
                      borderRadius: "25px",
                    }}
                  >
                    <h5 className="widthposition">{category.name}</h5>
                  </div>
                </div>
              ))}
            </div>
            {/* <div className="align-items-center"> */}
              <div className="d-inline-block align-middle color-white ml-3">
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  // disabled={selectedCategories.length !== 3 || loading}
                  onClick={handleContinue}
                  className="btn btn-brand-lg font-md-bold mt-30"
                  style={{ padding: "10px 40px 10px 40px",
                     fontSize: "16px", 
                     backgroundColor: "#00C29B !important",
                     width:"100%",
                     boxShadow:"none",
                     display:"block",
                     textTransform:"none",
                    height:"auto !important",

                    }}
                >
                  {loading ? (
                    <CircularProgress size={24} sx={{ color: "#fff" }} />
                  ) : (
                    "Continue"
                  )}

                </Button>
              </div>
            {/* </div> */}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Category;
