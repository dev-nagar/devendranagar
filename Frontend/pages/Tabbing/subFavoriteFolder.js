import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSubFavoriteFolderRequest } from "@/store/favorites/action";
import { Box, Typography, Container, Skeleton } from "@mui/material";
import { GoDotFill } from "react-icons/go";
import { FaPlayCircle } from "react-icons/fa";
import { BsStarFill } from "react-icons/bs";
import { useRouter } from "next/router";
import HeaderUser from "../header/Header";
import SidebarUser from "../sidebarUser";
import UserFooter from "../footer/Footer";
import { ChevronLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

const SubFavoriteFolder = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { id, content_type } = router.query;

  const { favoriteSubFolderList, favoriteloading, error } = useSelector(
    (state) => state.favoritesLike
  );

  useEffect(() => {
    if (id && content_type) {
      dispatch(getSubFavoriteFolderRequest(id, content_type));
    }
  }, [dispatch, id, content_type]);

  console.log("API Response:", favoriteSubFolderList);

  const renderStars = (rating) => {
    const numericRating = parseFloat(rating);
    return [...Array(5)].map((_, i) => {
      if (i < numericRating) {
        return <BsStarFill className="text-warning" key={i} />;
      }
      return (
        <span key={i} style={{ display: "none" }}>
          ★
        </span>
      );
    });
  };

  const toCamelCase = (str) => {
    if (!str) return "Unknown";
    return str
      .toLowerCase()
      .replace(/(^\w|_\w)/g, (match) => match.replace("_", "").toUpperCase());
  };

  const handleItemClick = (item) => {
    const { storeId, companyId, category, subcategory } = item;

    let route = "";

    if (content_type === "reel" || content_type === "video") {
      route = `/reels`;
    } else if (content_type === "establishment") {
      if (category === "food_drink") {
        route = `/ProductDetails/foodDrinkProductDetail?companyId=${encodeURIComponent(
          storeId
        )}&categorySlugs=${encodeURIComponent(category)}`;
      } else {
        route = `/ProductDetails?companyId=${encodeURIComponent(
          storeId
        )}&categorySlugs=${encodeURIComponent(
          category
        )}&subCategoryslugs=${encodeURIComponent(subcategory)}`;
      }
    } else if (content_type === "Product/Service") {
      // Mapping subcategory to correct route
      const subcategoryRoutes = {
        // food_drink: "",
        travel: "travelHotelDetails",
        travel: "travelCruiseDetails",
        art_and_culture: "artAndCultures",
        relaxation: "relaxationDetails",
        aesthetics: "aestheticsDetails",
        product_purchase: "productPurchase",
        music: "musicConsert",
        music: "nightClubes",
        experiences:"experiencesCategory/amusementParks",
        experiences:"experiencesCategory/activitiesForChildren",
        experiences:"experiencesCategory/sports",
        experiences:"experiencesCategory/events",
        experiences:"experiencesCategory/workshops",
        experiences:"experiencesCategory/guidedTours",
        experiences:"experiencesCategory/nauticalActivity",
        experiences:"experiencesCategory/personalizedCourse",
        experiences:"experiencesCategory/experiences",
        experiences:"experiencesCategory/animalEncounters"
      };
      const tabbingPage = subcategoryRoutes[category];
      if (tabbingPage) {
        route = `/Tabbing/${tabbingPage}?productId=${encodeURIComponent(
          item.id
        )}&categorySlugs=${encodeURIComponent(
          category
        )}&subCategoryslugs=${encodeURIComponent(subcategory)}`;
      } else {
        route = `/reels`;
      }
    } else {
      route = `/reels`;
    }
    router.push(route);
  };

  // Skeleton loader for cards
  const renderSkeletons = () => {
    return [...Array(4)].map((_, i) => (
      <div
        key={i}
        className="service-item-container"
        style={{ marginRight: "18px" }}
      >
        <div className="service-item">
          <div className="service-item-card">
            <Skeleton variant="text" width="40%" height={24} sx={{ mb: 1 }} />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={160}
              sx={{ borderRadius: "15px", mb: 1 }}
            />
            <Skeleton variant="text" width="60%" height={20} />
            <Skeleton variant="text" width="80%" height={20} />
            <Skeleton variant="text" width="50%" height={20} />
          </div>
        </div>
      </div>
    ));
  };

  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container className="container-main">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              position: "relative",
              mt: 2,
              mb: 2,
            }}
          >
            <ChevronLeft
              onClick={() => router.push(`/Tabbing/favoriteFolder?id=${id}`)}
              style={{
                cursor: "pointer",
                fontSize: "28px",
                position: "absolute",
                left: 0,
              }}
            />
            <Typography
              fontWeight={600}
              sx={{
                flex: 1,
                textAlign: "center",
                fontSize: { md: "20px", sm: "18px", xs: "18px" },
              }}
            >
              {t("favorites.favorite")}{" "}
              {toCamelCase(content_type) || t("favorites.folder")}
            </Typography>
          </Box>
          {favoriteloading ? (
            <div className="images-main-container">{renderSkeletons()}</div>
          ) : error ? (
            <Typography color="error" sx={{ textAlign: "center", mt: 4 }}>
              {t("favorites.error")}: {error}
            </Typography>
          ) : !favoriteSubFolderList?.length ? (
            <Box
              sx={{
                maxWidth: "450px",
                height: "450px",
                margin: "40px auto 0",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src="/Favorites.png"
                alt="No Favorites folder available"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  marginBottom: "24px",
                }}
              />
              <Typography variant="h6" color="text.secondary">
                {t("favorites.noItemsInFolder")}
              </Typography>
            </Box>
          ) : (
            <div className="images-main-container">
              {favoriteSubFolderList.map((item) => (
                <div key={item.id} className="service-item-container">
                  <div className="service-item">
                    <div className="service-item-card">
                      <div
                        className="image-container cursor-pointer"
                        onClick={() => handleItemClick(item)}
                        style={{ position: "relative" }}
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="service-image"
                          />
                        ) : (
                          <div
                            style={{
                              width: "100%",
                              height: "100%",
                              borderRadius: "15px",
                              background: "#b0b0b0",
                            }}
                          ></div>
                        )}

                        {(content_type === "reel" ||
                          content_type === "video") && (
                          <FaPlayCircle
                            size={50}
                            color="white"
                            style={{
                              position: "absolute",
                              top: "50%",
                              left: "50%",
                              transform: "translate(-50%, -50%)",
                              opacity: 0.8,
                              pointerEvents: "none",
                            }}
                          />
                        )}
                      </div>

                      <div className="service-item-info">
                        <div className="service-item-info-1">
                          <div className="spacecontent">
                            {item.store_name}{" "}
                            <span>
                              {" "}
                              <p className="ratingspan">
                                {item.store_status === "open" ? (
                                  <GoDotFill
                                    className="icone-status"
                                    style={{ color: "#3CB14F" }}
                                  />
                                ) : item.store_status === "closed" ? (
                                  <GoDotFill
                                    className="icone-status"
                                    style={{ color: "#FF0004" }}
                                  />
                                ) : item.store_status === "opening_soon" ||
                                  "closing_soon" ? (
                                  <GoDotFill
                                    className="icone-status"
                                    style={{ color: "orange" }}
                                  />
                                ) : null}
                              </p>{" "}
                            </span>
                          </div>

                          <div
                            style={{ fontSize: "15px" }}
                            className="responsiveAddress"
                          >
                            {item.store_address}
                          </div>

                          <div className="spacecontent">
                            <span className="ratingspan">
                              {item.store_rating && (
                                <>
                                  {item.store_rating}
                                  {renderStars(item.store_rating)}
                                </>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
      <style jsx>{`
        .spacecontent {
          justify-content: flex-start !important;
        }
        .responsiveAddress {
          font-size: 15px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          width: 220px;
          max-width: 90%;
          display: block;
        }
        @media (max-width: 600px) {
          .images-main-container {
            padding-bottom: 60px;
          }
        }
      `}</style>
    </>
  );
};

export default SubFavoriteFolder;
