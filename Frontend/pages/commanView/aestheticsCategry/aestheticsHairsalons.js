import React, { useState, useEffect } from "react";
import { Box, Skeleton, Typography } from "@mui/material";
import { LocationOn } from "@mui/icons-material";
import { Hourglass } from "lucide-react";
import { useRouter } from "next/navigation";
import { BsStarFill } from "react-icons/bs";
import { useTranslation } from "react-i18next";

const AestheticsHairsalon = ({ productGroup, activeCategory }) => {
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});
  const [activeFilter, setActiveFilter] = useState("Onsite");
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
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
      aesthetics: { route: "/Tabbing/aestheticsDetails" },
      relaxation: { route: "/Tabbing/relaxationDetails" },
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

  const renderStars = (averageRating) =>
    [...Array(5)].map((_, i) =>
      i < averageRating ? <BsStarFill className="text-warning" key={i} /> : null
    );

  return (
    <>
      <div
        key={`${activeFilter}-${productGroup.subcategory_Id}`}
        className="burger-item-container aesthetics-relection"
      >
        {/* Title + Show More button */}
        <div style={{ display: "flex" }}>
          <Box
            sx={{
              fontSize: { xs: "14px", sm: "16px", md: "18px" },
              fontWeight: "bold",
              margin: { xs: "8px 5px", sm: "10px 8px", md: "12px 10px" },
              width: { xs: "70%", md: "60%" },
              lineHeight: "20px",
            }}
          >
            {loading ? <Skeleton width="30%" /> : productGroup.subcategory_name}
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
                  padding:
                    typeof window !== "undefined" && window.innerWidth < 600
                      ? "4px 8px"
                      : "6px 12px",
                  backgroundColor: "#00C29B",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  fontSize:
                    typeof window !== "undefined" && window.innerWidth < 600
                      ? "10px"
                      : "14px",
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

        {/* Cards */}
        <div
          className="responsive-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "13px",
            padding: "10px",
          }}
        >
          {(loading
            ? Array.from(new Array(2))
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
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                  flexDirection: "row",
                }}
              >
                <Skeleton
                  variant="rectangular"
                  width="50%"
                  height={220}
                  sx={{ borderRadius: "10px" }}
                />
                <div style={{ width: "60%", padding: "12px" }}>
                  <Skeleton width="70%" height={28} />
                  <Skeleton width="40%" height={24} sx={{ mt: 1 }} />
                  <Skeleton width="50%" height={24} sx={{ mt: 1 }} />
                  <Skeleton width="60%" height={24} sx={{ mt: 1 }} />
                  <Skeleton width="30%" height={24} sx={{ mt: 1 }} />
                </div>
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
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                  flexDirection: "row",
                }}
              >
                <div className="responsive-image">
                  <img
                    className="custom-responsive-image"
                    src={item.image_url || "/assets/Images/dummy-image.png"}
                    alt={item.item_name}
                    onClick={() => hotelsHotels(item)}
                    style={{
                      width: "100%",
                      maxHeight: "250px",
                      height: "100%",
                      objectFit: "cover",
                      cursor: "pointer",
                      borderRadius: "10px",
                    }}
                  />
                </div>

                <div
                  className="responsive-content"
                  style={{
                    width: "60%",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      component="h5"
                      sx={{
                        fontWeight: "bold",
                        color: "#212529",
                        m: 0,
                        fontSize: { xs: "14px", sm: "16px", md: "18px" },
                      }}
                    >
                      {item?.item_name}
                    </Typography>

                    {/* Rating */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "0px", md: "10px" },
                      }}
                    >
                      {renderStars(item?.company?.average_rating)}
                      <Box component="span">
                        {item?.company?.average_rating}
                      </Box>
                    </Box>

                    {/* Reviews */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "0px", md: "10px" },
                      }}
                    >
                      {item?.company?.total_ratings || "0"} {t("reservar.reviews")}
                    </Box>

                    {/* Address */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "0px", md: "10px" },
                      }}
                    >
                      <LocationOn
                        sx={{ fontSize: { xs: 19, md: 25 }, ml: -0.5 }}
                      />
                      <Box
                        component="span"
                        sx={{
                          ml: { xs: "3px", md: "5px" },
                          maxWidth: { xs: "220px", md: "100%" },
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item?.company?.manual_address?.address1 ||
                          item?.company?.manual_address?.city ||
                          ""}
                      </Box>
                    </Box>

                    {/* Duration */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "3px", md: "10px" },
                      }}
                    >
                      <Hourglass size={20} />
                      <Box component="span" sx={{ ml: 1 }}>
                        {item?.duration || ""}
                      </Box>
                    </Box>

                    {/* Price */}
                    <Box
                      sx={{
                        fontSize: { xs: "14px", md: "16px" },
                        fontWeight: "bold",
                        color: "#00C29B",
                        mt: { xs: "3px", md: "10px" },
                      }}
                    >
                      {isNaN(Number(item?.price))
                        ? "0.00"
                        : Number(item.price).toFixed(2)}{" "}
                      €
                    </Box>
                  </Box>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width:599px) {
          .aesthetics-relection .responsive-grid {
            grid-template-columns: 1fr !important;
            gap: 8px !important;
            padding: 8px !important;
          }

          .aesthetics-relection .responsive-card {
            flex-direction: row !important;
            box-shadow: none !important;
          }

          .aesthetics-relection .responsive-image {
            width: 35% !important;
          }

          .aesthetics-relection .custom-responsive-image {
            max-height: 100px !important;
          }

          .aesthetics-relection .responsive-content {
            width: 60% !important;
            padding: 2px 8px !important;
          }

          .aesthetics-relection .responsive-content h5 {
            font-size: 14px !important;
            line-height: 18px !important;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .aesthetics-relection .responsive-content div {
            font-size: 12px !important;
            line-height: 16px !important;
          }
        }
      `}</style>
    </>
  );
};

export default AestheticsHairsalon;
