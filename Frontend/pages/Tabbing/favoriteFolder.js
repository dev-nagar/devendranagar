import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getFavoriteFolderRequest } from "@/store/favorites/action";
import { Box, Typography, Container, Skeleton } from "@mui/material";
import { GoDotFill } from "react-icons/go";
import { BsStarFill } from "react-icons/bs";
import { FaPlayCircle } from "react-icons/fa";
import { useRouter } from "next/router";
import HeaderUser from "../header/Header";
import SidebarUser from "../sidebarUser";
import UserFooter from "../footer/Footer";
import { ChevronLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

const FavoriteFolder = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { id } = router.query;

  const { favoriteFolderList, favoriteloading, error } = useSelector(
    (state) => state.favoritesLike
  );

  useEffect(() => {
    if (id) {
      dispatch(getFavoriteFolderRequest(id));
    }
  }, [dispatch, id]);

  const handleBoxClick = (folderId, contentType) => {
    router.push(
      `/Tabbing/subFavoriteFolder?id=${folderId}&content_type=${contentType}`
    );
  };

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

  // Skeleton loader for cards
  const renderSkeletons = () => {
    return [...Array(3)].map((_, i) => (
      <div key={i} className="service-item-container" style={{marginRight:'18px'}}>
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
              onClick={() => router.push("/Tabbing/favorites")}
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
              {t("favorites.favoriteFolder")}
            </Typography>
          </Box>

          {favoriteloading ? (
            <div className="images-main-container">{renderSkeletons()}</div>
          ) : error ? (
            <Typography color="error" sx={{ textAlign: "center", mt: 4 }}>
              {t("favorites.error")}: {error}
            </Typography>
          ) : !favoriteFolderList?.items?.length ? (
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
              {favoriteFolderList.items.map((item) => (
                <div key={item.id} className="service-item-container">
                  <div className="service-item">
                    <div className="service-item-card">
                      <div
                        className="image-container cursor-pointer"
                        style={{ position: "relative" }}
                        onClick={() =>
                          handleBoxClick(
                            favoriteFolderList.id,
                            item.type || "reel" || "video"
                          )
                        }
                      >
                        <Typography
                          sx={{ textAlign: "start", fontWeight: "bold", mb: 1 }}
                        >
                          {toCamelCase(item.type) || "Unknown"}
                        </Typography>

                        {item.thumbnail ? (
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="service-image"
                            style={{
                              borderRadius: "15px",
                              width: "100%",
                              height: "158px",
                              maxHeight: "190px",
                            }}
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

                        {(item.type === "reel" || item.type === "video") && (
                          <FaPlayCircle
                            size={50}
                            color="white"
                            style={{
                              position: "absolute",
                              top: "60%",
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
                                ) : item.store_status === "opening_soon" || "closing_soon" ? (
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
                              {item.store_distance && (
                                <span
                                  className="distancespan"
                                  style={{
                                    marginLeft: "6px",
                                    fontSize: "13px",
                                  }}
                                >
                                  {parseFloat(item.store_distance).toFixed(1)}{" "}
                                  {t("HomePage.kilomiter")}
                                </span>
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
        .images-main-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          justify-content: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 16px;
        }
        .service-item-container {
          display: flex;
          justify-content: center;
        }
        .service-item {
          width: 100%;
          max-width: 360px;
        }
        .spacecontent {
          justify-content: flex-start !important;
        }
        @media (max-width: 900px) {
          .images-main-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .images-main-container {
            grid-template-columns: 1fr;
            padding-bottom: 60px;
            padding-left: 0px !important;
            padding-right: 0px !important;
          }
          .service-item-info-1 {
            padding-bottom: 0px !important;
          }
          .image-container {
            padding: 0px !important;
            height: 190px !important;
          }
        }
      `}</style>
    </>
  );
};

export default FavoriteFolder;
