import React, { useState } from "react";
import { LocationOn } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { Box, Skeleton } from "@mui/material";
import { BsStarFill } from "react-icons/bs";
import { CalendarDays, Hourglass } from "lucide-react";
import { useTranslation } from "react-i18next";
const ArtCultureMusicService = ({ products }) => {

  const { t } = useTranslation();
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});

  const toggleExpanded = (subcategoryId) => {
    setExpandedSubcategories((prev) => ({
      ...prev,
      [subcategoryId]: !prev[subcategoryId],
    }));
  };

  const hotelsHotels = (item) => {
    const categorySlugs = item?.category_slug;
    const validCategories = {
      art_and_culture: {
        route: "/Tabbing/artAndCultures",
      },
      music: {
        route: "/Tabbing/musicConsert",
      },
    };

    if (categorySlugs && validCategories[categorySlugs]) {
      const { route } = validCategories[categorySlugs];
      const productId = item?.id;
      const subCategoryslugs = item?.subcategory_slug;

      router.push(
        `${route}?productId=${encodeURIComponent(productId)}` +
        `&categorySlugs=${encodeURIComponent(categorySlugs)}` +
        `&subCategoryslugs=${encodeURIComponent(subCategoryslugs)}`
      );
    }
  };

  const productGroups = products.reduce((groups, product) => {
    const group = groups.find(
      (g) => g.subcategory_Id === product?.subCategoryId
    );
    if (group) {
      group.items.push(product);
    } else {
      groups.push({
        subcategory_Id: product?.subCategoryId,
        subcategory_name: product?.SubcategoryName,
        items: [product],
      });
    }
    return groups;
  }, []);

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
      {productGroups?.map((productGroup) => (
        <div
          key={productGroup?.subcategory_Id}
          className="burger-item-container art-culture-single"
        >
          <div style={{ display: "flex" }}>
            <Box
              sx={{
                fontSize: { xs: "14px", sm: "16px", md: "16px", lg: "18px" },
                fontWeight: "bold",
                margin: { xs: "2px 2px", sm: "5px 4px", md: "8px 5px" },
                width: { xs: "70%", md: "60%" },
                lineHeight: "20px",
              }}
            >
              {productGroup?.subcategory_name}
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
              {productGroup?.items?.length > 2 && (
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
              padding: "5px",
            }}
          >
            {(expandedSubcategories[productGroup?.subcategory_Id]
              ? productGroup?.items
              : productGroup?.items?.slice(0, 200)
            )?.map((item) => (
              <div
                key={item?.item_id}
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
                    src={item?.ProductImage || "/assets/Images/dummy-image.png"}
                    alt={item?.productname}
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
                      {item?.productname}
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
                        {item?.startsAddress?.address1 || "N/A"}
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
                        {item?.availabilityTime || "N/A"}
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
                      {isNaN(Number(item?.promotionalPrice))
                        ? "0.00"
                        : Number(item?.promotionalPrice).toFixed(2)}{" "}
                      €
                    </Box>
                  </Box>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <style>
        {` @media (max-width:599px) {
            .art-culture-single .responsive-grid {
              grid-template-columns: 1fr !important;
              gap: 8px !important;
              padding: 8px !important;
            }

            .art-culture-single .responsive-card {
              flex-direction: row !important;
              box-shadow: none !important;
            }

            .art-culture-single .responsive-image {
            width: 35% !important;
            
            }
             .art-culture-single .custom-responsive-image{
            max-height: 100px !important
          }

           .art-culture-single .responsive-content {
              width: 60% !important;
              padding: 2px 8px !important;
            }

            .art-culture-single .responsive-content h5 {
              font-size: 14px !important;
              line-height: 18px !important;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

           .art-culture-single .responsive-content div {
              font-size: 12px !important;
              line-height: 16px !important;
            }
          }
        
      `}
      </style>
    </>
  );
};

export default ArtCultureMusicService;
