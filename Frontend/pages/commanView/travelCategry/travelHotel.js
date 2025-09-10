import React, { useState, useEffect } from "react";
import { LocationOn, Check } from "@mui/icons-material";
import { BedDouble } from "lucide-react";
import { useRouter } from "next/navigation";
import { Box, Skeleton } from "@mui/material";
import { useTranslation } from "react-i18next";

const TravelHotel = ({ productGroup, activeCategory }) => {
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});
  const [activeFilter, setActiveFilter] = useState("Onsite");
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  useEffect(() => {
    // Simulate API call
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
    if (
      activeCategory?.slug === "travel" &&
      item?.subcategory_slug !== "cruises_pleasure_boats"
    ) {
      const productId = item?.item_id;
      const categorySlugs = activeCategory?.slug;
      const subCategoryslugs = item?.subcategory_slug;
      const companyID = item?.company?.companyID;
      router.push(
        `/Tabbing/travelHotelDetails?productId=${encodeURIComponent(
          productId
        )}&categorySlugs=${encodeURIComponent(
          categorySlugs
        )}&subCategoryslugs=${encodeURIComponent(
          subCategoryslugs
        )}&companyID=${encodeURIComponent(companyID)}`
      );
    }
  };

  return (
    <>
      <div
        key={`${activeFilter}-${productGroup.subcategory_Id}`}
        className="burger-item-container travel-hotel"
      >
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
                  height={230}
                  sx={{ borderRadius: "10px" }}
                />
                <div style={{ width: "60%", padding: "12px" }}>
                  <Skeleton width="60%" height={28} />
                  <Skeleton width="80%" height={28} sx={{ mt: 1 }} />
                  <Skeleton width="40%" height={28} sx={{ mt: 1 }} />
                  <Skeleton width="70%" height={28} sx={{ mt: 1 }} />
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
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          fontSize: { xs: "14px", md: "16px" },
                          color: "#555",
                          mt: { xs: "3px", md: "10px" },
                        }}
                      >
                        <BedDouble
                          height={window.innerWidth <= 700 ? 16 : 22}
                          width={window.innerWidth <= 700 ? 16 : 22}
                        />
                        <Box
                          component="span"
                          sx={{ ml: { xs: "3px", md: "8px" } }}
                        >
                          {item?.bedType && item.bedType.length > 0
                            ? `${item.bedType[0].bed_number} ${item.bedType[0].bed_type}`
                            : "No bed info"}
                        </Box>
                      </Box>
                    </div>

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
                        sx={{
                          fontSize: { xs: 19, md: 25 },
                          ml: "-3px",
                        }}
                      />
                      <Box
                        component="span"
                        sx={{ ml: { xs: "3px", md: "8px" } }}
                      >
                        {item?.company?.companyName}
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#00C29B",
                        fontWeight: "bold",
                        mt: { xs: "2px", md: "10px" },
                      }}
                    >
                      {isNaN(Number(item?.price))
                        ? "0.00"
                        : Number(item.price).toFixed(2)}{" "}
                      €
                    </Box>
                    <Box
                      sx={{
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        my: { xs: "2px", md: "6px" },
                      }}
                    >
                      {t("profile.priceoneNight")}
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      mt: { xs: "0px", md: "10px" },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: { xs: "0px", md: "8px" },
                      }}
                    >
                      {Array.isArray(item?.roomFacility) &&
                        item.roomFacility.length > 0 ? (
                        item.roomFacility.map((facility, index) => (
                          <Box
                            key={index}
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              color: "#333",
                              fontSize: { xs: "12px", md: "14px" },
                            }}
                          >
                            <Check fontSize="small" />
                            <Box
                              component="span"
                              sx={{ ml: { xs: "3px", md: "6px" } }}
                            >
                              {facility?.name}
                            </Box>
                          </Box>
                        ))
                      ) : (
                        <Box
                          sx={{
                            color: "#999",
                            fontSize: { xs: "12px", md: "14px" },
                          }}
                        />
                      )}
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
          @media (max-width: 599px) {
            .travel-hotel .responsive-grid {
              grid-template-columns: 1fr !important;
               gap: 8px !important;
              padding: 8px !important;
            }

            .travel-hotel .responsive-card {
              box-shadow: none !important;
            }

            // .travel-hotel .custom-responsive-image {
            //   max-height: 100px !important;
            // }

            .travel-hotel .responsive-content {
              width: 60% !important;
              padding: 2px 8px !important;
            }

            .travel-hotel .responsive-details {
              text-align: left !important;
              margin-top: 10px;
            }

            .travel-hotel .responsive-content h5 {
              font-size: 14px !important;
              line-height: 18px !important;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .travel-hotel .responsive-image {
              width: 35% !important;
            }

            .travel-hotel .responsive-content div {
              font-size: 12px !important;
              line-height: 16px !important;
            }
          }
        `}
      </style>
    </>
  );
};

export default TravelHotel;
