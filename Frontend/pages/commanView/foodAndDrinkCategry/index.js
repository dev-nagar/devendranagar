import React, { useState, useEffect } from "react";
import { Add } from "@mui/icons-material";
import { Box, IconButton, Typography, Skeleton } from "@mui/material";
import { Heart, Store } from "lucide-react";
import FavoriteIcon from "@mui/icons-material/Favorite"
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import FoodAndDrinkDialog from "../foodAndDrinkCategry/foodAndDrinkDialog/foodAndDrinkDialog";
import { BsStarFill } from "react-icons/bs";
import { folderSelectRequest } from "@/store/folderSelect/action";
import FavoriteDialog from "../favourite";
import { useTranslation } from "react-i18next";

const FoodDrinkCategory = ({ productGroup, activeCategory }) => {
  const [expandedSubcategories, setExpandedSubcategories] = useState({});
  const [activeFilter] = useState("Onsite");
  const [foodDialogOpen, setFoodDialogOpen] = useState(false);
  const [dialogProductData, setDialogProductData] = useState({});
  const [selectedProductId, setSelectedProductId] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const [openFavorite, setOpenFavorite] = useState(false);
  const [selectedReel, setSelectedReel] = useState();
    const [folderResponse, setFolderResponse] = useState();
    const [productGroupData, setProductGroupData] = useState(productGroup || {});
    console.log('productGroup',productGroup)
  const { t } = useTranslation();

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
   //setProductGroupData(productGroup);
  }, []);

  const toggleExpanded = (subcategoryId) => {
    setExpandedSubcategories((prev) => ({
      ...prev,
      [subcategoryId]: !prev[subcategoryId],
    }));
  };

  const hotelsHotels = (item) => {
    const categorySlugs = activeCategory?.slug;
    const productId = item?.item_id;
    const subCategoryslugs = item?.subcategory_slug;
    setDialogProductData({
      productId,
      categorySlugs,
      subCategoryslugs,
      itemData: item,
    });
    setFoodDialogOpen(true);
  };

  const renderStars = (averageRating) =>
    [...Array(5)].map((_, i) =>
      i < averageRating ? <BsStarFill className="text-warning" key={i} /> : null
    );

  const handleSelectHeart = async (item) => {
    console.log("ddddddddddddddd", item);

    setSelectedProductId([item.item_id]);
    setSelectedProduct(item);
    setSelectedReel(item?.item_id);
    setOpenFavorite(true);
  };

  useEffect(() => {
    if (folderResponse?.status) {
      setProductGroupData((prev) => ({
        ...prev,
        items: prev.items.map((item) => {
          // ✅ Case 1: Reel/product saved
          if (folderResponse?.data?.saved_product?.product === item.item_id) {
            return {
              ...item,
              is_saved: folderResponse?.is_saved,
              folder_id: folderResponse?.data?.saved_product?.folder || null,
            };
          }
  
          //  Case 2: data is {} (unliked/unsaved)
          if (
            Object.keys(folderResponse?.data || {}).length === 0 &&
            folderResponse?.is_saved === false &&
            item.item_id === selectedReel // <- ID of the reel/product you just updated
          ) {
            return {
              ...item,
              is_saved: false,
              folder_id: null,
            };
          }
  
          return item; // no changes for other items
        }),
      }));
    }
  }, [folderResponse, selectedReel]);
  return (
    <>
      <div key={`${activeFilter}-${productGroupData.subcategory_Id}`}>
        {/* Subcategory Title & Button */}
        <div style={{ display: "flex" }}>
          <Box
            sx={{
              fontSize: { xs: "14px", sm: "16px", md: "18px" },
              fontWeight: "bold",
              margin: { xs: "6px 4px", sm: "8px 6px", md: "10px 8px" },
              width: "60%",
              lineHeight: "20px",
            }}
          >
            {loading ? <Skeleton width="40%" /> : productGroupData.subcategory_name}
          </Box>
          <div
            style={{ margin: "0 10px 12px", textAlign: "end", width: "40%" }}
          >
            {!loading && productGroupData.items.length > 2 && (
              <button
                style={{
                  padding: window.innerWidth < 600 ? "4px 8px" : "6px 12px",
                  backgroundColor: "#00C29B",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: window.innerWidth < 600 ? "12px" : "14px",
                  cursor: "pointer",
                }}
                onClick={() => toggleExpanded(productGroupData.subcategory_Id)}
              >
                {expandedSubcategories[productGroupData.subcategory_Id]
                  ? t("singleCategory.showLess")
                  : t("singleCategory.showMore")}
              </button>
            )}
          </div>
        </div>
        {/* Cards */}
        <div
          className="responsive-grid"
          style={{
            display: "grid",
            gap: "13px",
            padding: "10px",
          }}
        >
          {(loading
            ? Array.from(new Array(4))
            : expandedSubcategories[productGroupData.subcategory_Id]
              ? productGroupData.items
              : productGroupData.items.slice(0, 4)
          ).map((item, index) =>
            loading ? (
              <div
                key={index}
                className="responsive-card"
                style={{
                  borderRadius: "8px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  minHeight: "210px",
                  width: "100%",
                }}
              >
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={180}
                  sx={{ borderRadius: "12px" }}
                />
                <Box sx={{ p: 1 }}>
                  <Skeleton width="60%" height={24} sx={{ mt: 1 }} />
                  <Skeleton width="40%" height={20} sx={{ mt: 1 }} />
                  <Skeleton width="80%" height={20} sx={{ mt: 1 }} />
                  <Skeleton width="30%" height={20} sx={{ mt: 1 }} />
                </Box>
              </div>
            ) : (
              <div
                key={item.item_id}
                className="responsive-card"
                style={{
                  display: "flex",
                  borderRadius: "8px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  flexDirection: "column",
                  minHeight: "210px",
                  width: "100%",
                }}
              >
                {/* Image */}
                <div
                  className="responsive-image"
                  style={{
                    width: "100%",
                    position: "relative",
                    height: "100%",
                  }}
                >
                  <img
                    src={item.image_url || "/assets/Images/dummy-image.png"}
                    alt={item.item_name}
                    onClick={() => hotelsHotels(item)}
                    style={{
                      width: "100%",
                      maxHeight: "210px",
                      height: "100%",
                      objectFit: "cover",
                      cursor: "pointer",
                      borderRadius: "12px",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleSelectHeart(item)}
                  >
                    {/* {item?.is_saved === "true" ? (
                      <img
                        src="/assets/icons/like-heart.png"
                        style={{ width: "20px", height: "20px" }}
                        alt="like heart"
                      />
                    ) : (
                      <Heart size={25} color="white" />
                    )} */}
                    {item?.is_saved == true ? (
                      <FavoriteIcon sx={{ fill: "#d4111e" }} />
                    ) : (
                      <Heart size={25} color="white" />
                    )}

                  </div>
                  <IconButton
                    size="small"
                    sx={{
                      position: "absolute",
                      bottom: 10,
                      right: 10,
                      backgroundColor: "#fff",
                      borderRadius: "50px",
                      '&.MuiIconButton-root:hover': {
                        backgroundColor: '#fff',
                      }
                    }}
                    onClick={() => hotelsHotels(item)}
                  >
                    {item?.current_quantity == 0 ? (
                      <Add />
                    ) : (
                      <span
                        style={{
                          fontSize: "16px",
                          fontWeight: 600,
                          width: "25px",
                          height: "25px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {item?.current_quantity}
                      </span>
                    )}
                  </IconButton>
                </div>

                {/* Content */}
                <div
                  style={{
                    width: "100%",
                    paddingTop: "5px",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Box
                    sx={{
                      alignItems: "center",
                      gap: 1,
                      overflow: "hidden",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: 600,
                        maxWidth: "230px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {item?.item_name || ""}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: 600,
                        maxWidth: "220px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item?.company?.companyName || ""}
                    </Typography>
                  </Box>

                  {/* Rating */}
                  {item?.company?.average_rating && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: "14px",
                        mt: 0.5,
                      }}
                    >
                      <span style={{ paddingRight: "5px" }}>
                        {item?.company?.average_rating}
                      </span>
                      {renderStars(item?.company?.average_rating)}
                      <span style={{ color: "gray", fontWeight: "100", paddingLeft: "5px" }}>
                        {" "}
                        ({item?.company?.total_ratings})
                      </span>
                    </Box>
                  )}
                  {/* Address */}
                  <Box
                    display="flex"
                    alignItems="center"
                    sx={{ flexWrap: "wrap" }}
                  >
                    <Store size={12} style={{ marginRight: 3 }} />
                    <Typography
                      noWrap
                      sx={{
                        maxWidth: "220px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        fontSize: "14px",
                      }}
                    >
                      {item?.company?.manual_address?.address1}
                    </Typography>
                    <Typography sx={{ fontSize: "14px", marginLeft: 0 }}>
                      • {item?.company?.distance_km || ""}   {t("HomePage.kilomiter")}
                    </Typography>
                  </Box>

                  {/* Price */}
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: "bold",
                        color: "#00C29B",
                      }}
                    >
                      {item?.price || "0"} €
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        color: "gray",
                        textDecoration: "line-through",
                      }}
                    >
                      {item?.main_price || "0"} €
                    </Typography>
                  </Box>
                </div>
              </div>
            )
          )}
        </div>
      </div>
      <style>
        {`
    @media (min-width: 600px) and (max-width: 900px) {
      /* Tablets */
      .responsive-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 901px) and (max-width: 1200px) {
      /* HP Laptops & Similar */
      .responsive-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    @media (min-width: 1201px) {
      /* Large desktops */
      .responsive-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    @media (max-width: 768px) {
      /* Mobile */
      .responsive-card {
        flex-direction: column !important;
      }
      .responsive-image {
        width: 100% !important;
      }
      .responsive-content {
        width: 100% !important;
      }
      .responsive-details {
        text-align: left !important;
        margin-top: 10px;
      }
    }
    .salon-rating {
      padding-bottom: 8px;
    }
  `}
      </style>
      <FoodAndDrinkDialog
        open={foodDialogOpen}
        // onClose={() => setFoodDialogOpen(false)}
        onClose={setFoodDialogOpen}
        productId={dialogProductData?.productId}
        categorySlugs={dialogProductData?.categorySlugs}
        subCategoryslugs={dialogProductData?.subCategoryslugs}
        productData={dialogProductData?.itemData}
      />
      <FavoriteDialog
        openFavorite={openFavorite}
        handleCloseFavorite={() => setOpenFavorite(false)}
        type="product"
        selectedReel={selectedReel}
        setFolderResponse={setFolderResponse}
      />
    </>
  );
};

export default FoodDrinkCategory;
