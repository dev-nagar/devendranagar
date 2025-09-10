import React, { useState, useEffect } from "react";
import { LocationOn } from "@mui/icons-material";
import { CalendarDays, Hourglass } from "lucide-react";
import { useRouter } from "next/navigation";
import { Box, Skeleton } from "@mui/material";
import { useTranslation } from "react-i18next";

const ExperiencesCategory = ({ productGroup, activeCategory }) => {
  const {t}=useTranslation();
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});
  const [activeFilter] = useState("Onsite");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fake API delay for Skeleton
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
      experiences: {
        amusement_parks: {
          route: "/Tabbing/experiencesCategory/amusementParks",
        },
        activities_for_children: {
          route: "/Tabbing/experiencesCategory/activitiesForChildren",
        },
        animal_encounters: {
          route: "/Tabbing/experiencesCategory/animalEncounters",
        },
        events: { route: "/Tabbing/experiencesCategory/events" },
        experiences: { route: "/Tabbing/experiencesCategory/experiences" },
        guided_tours: { route: "/Tabbing/experiencesCategory/guidedTours" },
        nautical_activity: {
          route: "/Tabbing/experiencesCategory/nauticalActivity",
        },
        personalized_course: {
          route: "/Tabbing/experiencesCategory/personalizedCourse",
        },
        sport: { route: "/Tabbing/experiencesCategory/sports" },
        workshops: { route: "/Tabbing/experiencesCategory/workshops" },
      },
    };

    if (!categorySlugs || !routeConfig[categorySlugs]) return;
    const route = routeConfig[categorySlugs][subCategorySlugs]?.route;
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
        className="burger-item-container experiences-categry"
      >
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

        <Box
          className="responsive-grid"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
            },
            gap: "13px",
            p: { xs: "5px", sm: "10px" },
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
                  width="40%"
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
                <div className="responsive-image" style={{ width: "40%" }}>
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
                        sx={{
                          fontSize: { xs: 19, md: 25 },
                          ml: "-5px",
                        }}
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
                        {formatDateTime(item.availabilityDateTime).date}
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
                      <Hourglass
                        size={window.innerWidth <= 768 ? 15 : 20}
                        sx={{ mr: { xs: "3px", md: "10px" } }}
                      />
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
        </Box>
      </div>
      <style>{`
      @media (max-width:599px) {
            .experiences-categry .responsive-grid {
              grid-template-columns: 1fr !important;
              gap: 8px !important;
              padding: 8px !important;
            }

            .experiences-categry .responsive-card {
              flex-direction: row !important;
              box-shadow: none !important;
            }

            .experiences-categry .responsive-image {
            width: 35% !important;
            
            }
             .experiences-categry .custom-responsive-image{
            max-height: 100px !important
          }

           .experiences-categry .responsive-content {
              width: 60% !important;
              padding: 2px 8px !important;
            }

            .experiences-categry .responsive-content h5 {
              font-size: 14px !important;
              line-height: 18px !important;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

           .experiences-categry .responsive-content div {
              font-size: 12px !important;
              line-height: 16px !important;
            }
          }
      `}</style>
    </>
  );
};

export default ExperiencesCategory;
