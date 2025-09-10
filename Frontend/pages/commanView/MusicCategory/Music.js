import React, { useState, useEffect } from "react";
import { LocationOn } from "@mui/icons-material";
import { CalendarDays, Hourglass } from "lucide-react";
import { useRouter } from "next/navigation";
import { Box, Skeleton } from "@mui/material";
import { useTranslation } from "react-i18next";

const Music = ({ productGroup, activeCategory }) => {
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});
  const [activeFilter, setActiveFilter] = useState("Onsite");
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Simulate API call delay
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

  const formatDateTime = (dateTime) => {
    if (!dateTime) return { date: "N/A", time: "N/A" };
    const dateObj = new Date(dateTime);
    const date = dateObj.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const time = dateObj.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return { date, time };
  };

  return (
    <>
      <div
        key={`${activeFilter}-${productGroup.subcategory_Id}`}
        className="burger-item-container music-page-categry"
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
            {loading ? <Skeleton width="40%" /> : productGroup.subcategory_name}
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
                    textAlign: "left",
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
                        mt: { xs: "3px", md: "10px" },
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
                          ""}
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
                      <CalendarDays
                        height={window.innerWidth <= 700 ? 16 : 22}
                        width={window.innerWidth <= 700 ? 16 : 22}
                      />
                      <Box
                        component="span"
                        sx={{ ml: { xs: "3px", md: "5px" } }}
                      >
                        {formatDateTime(item.availabilityDateTime).date ||
                          ""}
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
                      <Hourglass size={window.innerWidth <= 768 ? 15 : 20} />
                      <Box
                        component="span"
                        sx={{ ml: { xs: "3px", md: "5px" } }}
                      >
                        {item?.availabilityTime}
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
            .music-page-categry .responsive-grid {
              grid-template-columns: 1fr !important;
              gap: 8px !important;
              padding: 8px !important;
            }

            .music-page-categry .responsive-card {
              flex-direction: row !important;
              box-shadow: none !important;
            }

            .music-page-categry .responsive-image {
            width: 35% !important;
            
            }
             .music-page-categry .custom-responsive-image{
            max-height: 100px !important
          }

           .music-page-categry .responsive-content {
              width: 60% !important;
              padding: 2px 8px !important;
            }

            .music-page-categry .responsive-content h5 {
              font-size: 14px !important;
              line-height: 18px !important;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

           .music-page-categry .responsive-content div {
              font-size: 12px !important;
              line-height: 16px !important;
            }
          }
          `}
      </style>
    </>
  );
};

export default Music;
