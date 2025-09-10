import React, { useState, useEffect } from "react";
import { Add, Star } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { IconButton, Typography, Box, Skeleton } from "@mui/material";
import { useTranslation } from "react-i18next";

const ProductPurchaseCategory = ({ productGroup, activeCategory }) => {
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});
  const [activeFilter, setActiveFilter] = useState("Onsite");
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleExpanded = (subcategoryId) => {
    setExpandedSubcategories((prev) => ({
      ...prev,
      [subcategoryId]: !prev[subcategoryId],
    }));
  };

  const hotelsHotels = (item) => {
    const categorySlugs = activeCategory?.slug;
    const validCategories = {
      product_purchase: {
        route: "/Tabbing/productPurchase",
      },
    };

    if (categorySlugs && validCategories[categorySlugs]) {
      const { route } = validCategories[categorySlugs];
      const productId = item?.item_id;
      const subCategoryslugs = item?.subcategory_slug;

      router.push(
        `${route}?productId=${encodeURIComponent(productId)}` +
        `&categorySlugs=${encodeURIComponent(categorySlugs)}` +
        `&subCategoryslugs=${encodeURIComponent(subCategoryslugs)}`
      );
    }
  };

  const renderStars = (averageRating) => {
    const rating = Math.round(parseFloat(averageRating) || 0);
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        style={{
          color: i < rating ? "#FFCE31" : "#D9D9D9",
          fontSize: "20px",
        }}
      />
    ));
  };

  return (
    <>
      <div
        key={`${activeFilter}-${productGroup.subcategory_Id}`}
        className="product-purchase"
      >
        {/* Subcategory Title + Button */}
        <div style={{ display: "flex" }}>
          <Box
            sx={{
              fontSize: { xs: "16px", sm: "18px", md: "20px" },
              fontWeight: "bold",
              margin: { xs: "8px 5px", sm: "10px 8px", md: "12px 10px" },
              width: { xs: "70%", md: "60%" },
              lineHeight: "20px",
            }}
          >
            {loading ? <Skeleton width="40%" /> : productGroup.subcategory_name}
          </Box>
          <Box
            sx={{
              margin: "0 10px 12px",
              textAlign: "end",
              width: { xs: "30%", md: "40%" },
            }}
          >
            {!loading && productGroup.items.length > 2 && (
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
                onClick={() => toggleExpanded(productGroup.subcategory_Id)}
              >
                {expandedSubcategories[productGroup.subcategory_Id]
                  ? t("singleCategory.showLess")
                  : t("singleCategory.showMore")}
              </button>
            )}
          </Box>
        </div>

        {/* Grid */}
        <div
          className="responsive-grid"
          style={{
            display: "grid",
            gap: "13px",
            padding: "10px",
          }}
        >
          {(loading
            ? Array.from(new Array(2)) // show 2 skeletons
            : expandedSubcategories[productGroup.subcategory_Id]
              ? productGroup.items
              : productGroup.items.slice(0, 2)
          ).map((item, index) =>
            loading ? (
              <div
                key={index}
                className="responsive-card"
                style={{
                  display: "flex",
                  borderRadius: "10px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  boxShadow: "0px 2px 7px 0px #00000036",
                  flexDirection: "column",
                  minHeight: "210px",
                  width: "100%",
                }}
              >
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={200}
                  sx={{
                    borderTopLeftRadius: "10px",
                    borderTopRightRadius: "10px",
                  }}
                />
                <Box sx={{ p: 2 }}>
                  <Skeleton width="70%" height={25} sx={{ mt: 1 }} />
                  <Skeleton width="50%" height={20} sx={{ mt: 1 }} />
                  <Skeleton width="90%" height={20} sx={{ mt: 1 }} />
                  <Skeleton width="60%" height={20} sx={{ mt: 1 }} />
                  <Skeleton width="40%" height={20} sx={{ mt: 1 }} />
                </Box>
              </div>
            ) : (
              <div
                key={item.item_id}
                className="responsive-card"
                style={{
                  display: "flex",
                  borderRadius: "10px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  boxShadow: "0px 2px 7px 0px #00000036",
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
                      borderTopLeftRadius: "10px",
                      borderTopRightRadius: "10px",
                    }}
                  />
                  <IconButton
                    size="small"
                    sx={{
                      position: "absolute",
                      bottom: 10,
                      right: 10,
                      backgroundColor: "#fff",
                      borderRadius: "50px",
                      "&:hover": { backgroundColor: "#f0f0f0" },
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
                  className="responsive-content"
                  style={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    textAlign: "left",
                    minHeight: "125px",
                    padding: "8px",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold", fontSize: "16px", pl: 1 }}
                  >
                    {item?.item_name || "N/A"}
                  </Typography>

                  {/* Price */}
                  <Box sx={{ display: "flex", pl: 1, mt: 0.5 }}>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: "bold",
                        color: "#00C29B",
                      }}
                    >
                      {isNaN(Number(item?.price))
                        ? "0.00"
                        : Number(item.price).toFixed(2)}{" "}
                      €
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        color: "gray",
                        textDecoration: "line-through",
                        ml: 1,
                      }}
                    >
                      {isNaN(Number(item?.main_price))
                        ? "0.00"
                        : Number(item.main_price).toFixed(2)}{" "}
                      €
                    </Typography>
                  </Box>

                  {/* Description */}
                  <Typography
                    sx={{ fontSize: "13px", color: "#555", pl: 1, mt: 0.5 }}
                  >
                    {item?.description}
                  </Typography>

                  {/* Rating */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      pl: 1,
                      mt: 0.5,
                    }}
                  >
                    {renderStars(item?.company?.average_rating)}
                    <Typography sx={{ fontSize: "13px", ml: 1 }}>
                      {item?.company?.average_rating}
                    </Typography>
                  </Box>

                  {/* Company Info */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      pl: 1,
                      mt: 1,
                    }}
                  >
                    <Typography sx={{ fontSize: "14px", fontWeight: "bold" }}>
                      {item?.company?.companyName || "N/A"}
                    </Typography>
                    <Typography sx={{ fontSize: "13px", color: "gray" }}>
                      {item?.company?.distance_km || "N/A"} {t("HomePage.kilomiter")}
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
          /* Mobile (max-width: 599px) */
          @media (max-width: 599px) {
            .product-purchase .responsive-grid {
              // grid-template-columns: 1fr !important;
              grid-template-columns: repeat(2, 1fr);
              gap: 5px !important;
              padding: 2px !important;
            }

            .product-purchase .responsive-content h5 {
              font-size: 14px !important;
              line-height: 20px !important;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .product-purchase .responsive-content div {
              font-size: 12px !important;
              line-height: 20px !important;
            }
          }

          /* Small tablets (600px - 899px) */
          @media (min-width: 600px) and (max-width: 899px) {
            .product-purchase .responsive-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          /* Tablets & small desktops (900px - 1359px) */
          @media (min-width: 900px) and (max-width: 1359px) {
            .product-purchase .responsive-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          /* Medium to large desktops (1360px - 1535px) */
          @media (min-width: 1360px) and (max-width: 1535px) {
            .product-purchase .responsive-grid {
              grid-template-columns: repeat(4, 1fr);
            }
          }

          /* Extra large screens (1536px and up) */
          @media (min-width: 1536px) {
            .product-purchase .responsive-grid {
              grid-template-columns: repeat(5, 1fr); /* upgraded for big screens */
            }
          }

          /* Responsive card adjustments (for devices up to tablets) */
          @media (max-width: 768px) {
            .product-purchase .responsive-card {
              flex-direction: column !important;
            }
            .product-purchase .responsive-image {
              width: 100% !important;
            }
            .product-purchase .responsive-content {
              width: 100% !important;
            }
          }
        `}
      </style>
    </>
  );
};

export default ProductPurchaseCategory;
