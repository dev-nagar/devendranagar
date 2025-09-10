import React, { useState, useEffect } from "react";
import { LocationOn, Star } from "@mui/icons-material";
import { Hourglass } from "lucide-react";
import { useRouter } from "next/navigation";
import { Box, Skeleton } from "@mui/material";
import { BsStarFill } from "react-icons/bs";
import { useTranslation } from "react-i18next";

const ArtCultureMusic = ({ productGroup, activeCategory }) => {
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});
  const [activeFilter, setActiveFilter] = useState("Onsite");
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Fake API delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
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
    const subCategorySlugs = item?.subcategory_slug;
    const productId = item?.item_id;

    const routeConfig = {
      art_and_culture: { route: "/Tabbing/artAndCultures" },
      music: {
        concerts: { route: "/Tabbing/musicConsert" },
        music_festivals: { route: "/Tabbing/musicConsert" },
        nightclubs: { route: "/Tabbing/nightClubes" },
      },
    };

    if (!categorySlugs || !routeConfig[categorySlugs]) return;

    let route;
    if (categorySlugs === "music") {
      route = routeConfig.music[subCategorySlugs]?.route;
    } else {
      route = routeConfig[categorySlugs].route;
    }

    if (!route) return;

    const queryParams = new URLSearchParams({
      productId: productId || "",
      categorySlugs: categorySlugs || "",
      subCategorySlugs: subCategorySlugs || "",
    });

    router.push(`${route}?${queryParams.toString()}`);
  };

  const renderStars = (averageRating) => {
    return [...Array(5)].map((_, i) => {
      if (i < averageRating) {
        return <BsStarFill className="text-warning" key={i} />;
      }
      return (
        <span key={i} style={{ display: "none" }}>
          ★
        </span>
      );
    });
  };

  return (
    <>
      <div
        key={`${activeFilter}-${productGroup.subcategory_Id}`}
        className="burger-item-container art-culture"
      >
        {/* Header */}
        <div style={{ display: "flex" }}>
          <Box
            sx={{
              fontSize: { xs: "14px", sm: "18px", md: "20px" },
              fontWeight: "bold",
              margin: { xs: "8px 5px", sm: "10px 8px", md: "12px 10px" },
              width: { xs: "70%", md: "60%" },
              lineHeight: "20px",
            }}
          >
            {loading ? <Skeleton width="40%" /> : productGroup?.subcategory_name}
          </Box>
          <Box
            sx={{
              mt: 0,
              mb: { xs: "5px", sm: "12px" },
              ml: { xs: "5px", sm: "10px" },
              mr: { xs: "5px", sm: "10px" },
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

        {/* Grid */}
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
              // Skeleton Card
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
                  height={230}
                  sx={{ borderRadius: "10px" }}
                />
                <div style={{ width: "60%", padding: "12px" }}>
                  <Skeleton width="60%" height={28} />
                  <Skeleton width="80%" height={22} sx={{ mt: 1 }} />
                  <Skeleton width="50%" height={22} sx={{ mt: 1 }} />
                  <Skeleton width="40%" height={22} sx={{ mt: 1 }} />
                </div>
              </div>
            ) : (
              // Actual Card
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
                    <h5
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        color: "#212529",
                        margin: 0,
                      }}
                    >
                      {item?.item_name}
                    </h5>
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
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "0px", md: "10px" },
                      }}
                    >
                      {item?.company?.total_ratings || "0"}  {t("reservar.reviews")}
                    </Box>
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
                        sx={{ fontSize: { xs: 19, md: 25 }, ml: "-5px" }}
                      />
                      <Box
                        component="span"
                        sx={{
                          ml: { xs: "3px", md: "5px" },
                          display: { xs: "inline-block", md: "block" },
                          overflow: { xs: "hidden", md: "visible" },
                          textOverflow: { xs: "ellipsis", md: "unset" },
                          whiteSpace: { xs: "nowrap", md: "normal" },
                          maxWidth: { xs: "220px", md: "100%" },
                          width: { xs: "200px", md: "auto" },
                        }}
                      >
                        {item?.company?.manual_address?.address1 ||
                          item?.company?.manual_address?.city ||
                          "N/A"}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "3px", md: "10px" },
                        ml: "-3px",
                      }}
                    >
                      <Hourglass size={window.innerWidth <= 768 ? 15 : 20} />{" "}
                      <Box
                        component="span"
                        sx={{ ml: { xs: "3px", md: "5px" } }}
                      >
                        {item?.duration || "N/A"}
                      </Box>
                    </Box>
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
      <style>
        {`
       @media (max-width:599px) {
            .art-culture .responsive-grid {
              grid-template-columns: 1fr !important;
              gap: 8px !important;
              padding: 8px !important;
            }

            .art-culture .responsive-card {
              flex-direction: row !important;
              box-shadow: none !important;
            }

            .art-culture .responsive-image {
            width: 35% !important;
            
            }
             .art-culture .custom-responsive-image{
            max-height: 100px !important
          }

           .art-culture .responsive-content {
              width: 60% !important;
              padding: 2px 8px !important;
            }

            .art-culture .responsive-content h5 {
              font-size: 14px !important;
              line-height: 18px !important;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

           .art-culture .responsive-content div {
              font-size: 12px !important;
              line-height: 16px !important;
            }
          }
        
      `}
      </style>
    </>
  );
};

export default ArtCultureMusic;
