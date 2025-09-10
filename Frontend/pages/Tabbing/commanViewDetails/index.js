import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  CardMedia,
  Grid,
  IconButton,
  Button,
  Paper,
  Card,
  CardContent,
  Avatar,
  Rating,
} from "@mui/material";
import { useMediaQuery } from "@mui/material";
import { Star } from "@mui/icons-material";
import StarIcon from "@mui/icons-material/Star";
import { MapPin, ChevronRightIcon, ChevronLeftIcon } from "lucide-react";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { useRouter } from "next/navigation";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import { useTranslation } from "react-i18next";
const CommanViewDetails = ({
  companyData,
  policyData,
  reviewsUserData,
  rulesAndRegulations,
  howToGetThere,
  other_category_products,
  recommended,
}) => {
  const {t}=useTranslation();
  const router = useRouter();
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [restaurantIndex, setRestaurantIndex] = useState(0);
  const isMobile = useMediaQuery("(max-width:600px)");
  const isTablet = useMediaQuery("(min-width:769px) and (max-width:1025px)");
  const itemsPerPage = 4;
  let initialVisibleCount = 3;
  if (isMobile) {
    initialVisibleCount = 1;
  } else if (isTablet) {
    initialVisibleCount = 2;
  }
  const [showMoreMetros, setShowMoreMetros] = useState(false);
  const [showMoreRules, setShowMoreRules] = useState(false);
  const [showMorePolicies, setShowMorePolicies] = useState(false);
  const handleRestaurantNext = (categoryName) => {
    setRestaurantIndex((prev) => {
      const restaurantItems =
        other_category_products?.find((cat) => cat.name === categoryName)
          ?.data || [];
      const currentIndex = prev[categoryName] || 0;
      return {
        ...prev,
        [categoryName]:
          currentIndex >= restaurantItems.length - itemsPerPage
            ? 0
            : currentIndex + 1,
      };
    });
  };
  const handleRestaurantPrev = (categoryName) => {
    setRestaurantIndex((prev) => {
      const restaurantItems =
        other_category_products?.find((cat) => cat.name === categoryName)
          ?.data || [];
      const currentIndex = prev[categoryName] || 0;
      return {
        ...prev,
        [categoryName]:
          currentIndex <= 0
            ? restaurantItems.length - itemsPerPage
            : currentIndex - 1,
      };
    });
  };

    const renderStars = (rating) => {
      return [...Array(5)].map((_, i) => {
        if (i < rating) {
          return <BsStarFill className="text-warning" key={i} />;
        }
        return (
          <span key={i} style={{ display: "none" }}>
            ★
          </span>
        );
      });
    };

  const mapContainerStyle = {
    width: "100%",
    height: "500px",
    borderRadius: "8px",
    marginTop: "16px",
  };
  const center = {
    lat: parseFloat(companyData?.company_lat),
    lng: parseFloat(companyData?.company_lang),
  };

  const handleMetroToggle = () => {
    setShowMoreMetros((prev) => !prev);
  };

  const handleRulesToggle = () => {
    setShowMoreRules((prev) => !prev);
  };

  // Mapping for dynamic page routes based on category or subcategory
  const pageRouteMap = {
    travel: {
      hotel: "/Tabbing/travelHotelDetails",
      cruises_pleasure_boats: "/Tabbing/travelCruiseDetails",
      _default: "/Tabbing/travelOtherDetails",
    },
    aesthetics: "/Tabbing/aestheticsDetails",
    relaxation: "/Tabbing/relaxationDetails",
    art_and_culture: "/Tabbing/artAndCultures",
    music: {
      concerts: "/Tabbing/musicConsert",
      nightclubs: "Tabbing/nightClubes",
    },
    product_purchase: "/Tabbing/productPurchase",
    experiences: {
      amusement_parks: "/Tabbing/experiencesCategory/amusementParks",
      sport: "/Tabbing/experiencesCategory/sports",
      events: "/Tabbing/experiencesCategory/events",
      workshops: "/Tabbing/experiencesCategory/workshops",
      activities_for_children:
        "/Tabbing/experiencesCategory/activitiesForChildren",
      guided_tours: "/Tabbing/experiencesCategory/guidedTours",
      nautical_activity: "/Tabbing/experiencesCategory/nauticalActivity",
      animal_encounters: "/Tabbing/experiencesCategory/animalEncounters",
      personalized_course: "/Tabbing/experiencesCategory/personalizedCourse",
      experiences: "/Tabbing/experiencesCategory/experiences",
    },
  };

  const redirectSinglePageDetiels = (item) => {
    const category = item?.categorySlug;
    const subCategory = item?.subCategorySlug;

    let pageRoute;

    if (typeof pageRouteMap[category] === "string") {
      pageRoute = pageRouteMap[category]; // simple category-based route
    } else if (
      typeof pageRouteMap[category] === "object" &&
      subCategory &&
      pageRouteMap[category][subCategory]
    ) {
      pageRoute = pageRouteMap[category][subCategory]; // nested category + subCategory
    } else {
      pageRoute = pageRouteMap.hotels; // fallback route
    }

    router.push(
      `${pageRoute}?productId=${encodeURIComponent(
        item.id
      )}&categorySlugs=${encodeURIComponent(
        item.categorySlug
      )}&subCategoryslugs=${encodeURIComponent(item.subCategorySlug)}`
    );
  };

  return (
    <>
      {/* Hotel Restaurants */}
      {other_category_products?.map((category) => {
        const restaurantItems =
          category?.data?.map((item) => ({
            id: item.id,
            title: item.title,
            price: item.price_text,
            image: item.image,
            alt: item.title,
          })) || [];
        const visibleRestaurantItems = restaurantItems.slice(
          restaurantIndex[category.name] || 0,
          (restaurantIndex[category.name] || 0) + itemsPerPage
        );

        return (
          <Box
            key={category.name}
            sx={{ mt: { xs: 1, sm: 4, md: 4, lg: 4 }, mb: 2 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                fontSize: {
                  xs: "1rem",
                  sm: "1rem",
                  md: "1.2rem",
                  lg: "1.2rem",
                },
                mt: {xs:1,sm:1.5},
                mb:{xs:1,sm:2},
              }}
            >
              {category?.name}
            </Typography>
            <Box
              sx={{
                position: "relative",
              }}
            >
              {/* Left Arrow */}
              <IconButton
                onClick={() => handleRestaurantPrev(category.name)}
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: { xs: "-15px", sm: "-15px", md: "-15px" },
                  transform: "translateY(-50%)",
                  zIndex: 2,
                  color: "#000",
                  p: 0,
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
                disabled={restaurantIndex[category.name] === 0}
              >
                <ChevronLeftIcon />
              </IconButton>
              <Grid container spacing={0}>
                {visibleRestaurantItems.length > 0 ? (
                  visibleRestaurantItems.map((item, index) => (
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      md={3}
                      lg={3}
                      key={item?.id}
                      sx={{
                        display: {
                          xs: index < 1 ? "block" : "none",
                          sm: index < 2 ? "block" : "none",
                          md: "block",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          borderRadius: "10px",
                          overflow: "hidden",
                          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                          backgroundColor: "#fff",
                          width: { xs: "85%", sm: "85%", md: "85%" },
                          // minHeight: "250px",
                          maxHeight: "250px",
                          mx: "auto",
                        }}
                      >
                        {item.image ? (
                          <CardMedia
                            component="img"
                            height="140"
                            image={item.image}
                            alt={item.alt || item.title}
                            sx={{
                              width: "100%",
                              objectFit: "cover",
                              minHeight: "140px",
                              maxHeight: "140px",
                            }}
                          />
                        ) : (
                          <Box
                            height="140px"
                            sx={{
                              backgroundColor: "#f0f0f0",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "#888",
                              fontSize: "14px",
                            }}
                          ></Box>
                        )}
                        <Paper elevation={0} sx={{ p: 1.2, textAlign: "left" }}>
                          <Typography
                            variant="body2"
                            sx={{
                              mt: 0.5,
                              mb: 0.5,
                              fontWeight: 600,
                              fontSize: "0.95rem",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              color: "#666",
                              fontSize: "0.85rem",
                              fontWeight: 400,
                            }}
                          >
                            {item.price}
                          </Typography>
                        </Paper>
                      </Box>
                    </Grid>
                  ))
                ) : (
                  <Typography variant="body2" sx={{ mx: "auto" }}>
                    {t("singleCategory.noItemsAvailable")}
                  </Typography>
                )}
              </Grid>
              <IconButton
                onClick={() => handleRestaurantNext(category.name)}
                sx={{
                  position: "absolute",
                  top: "50%",
                  right: { xs: "-15px", sm: "-15px", md: "-15px", lg: "-15px" },
                  transform: "translateY(-50%)",
                  zIndex: 1,
                  color: "#000",
                  p: 0,
                  backgroundColor: "transparent",
                  boxShadow: "none",
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
                disabled={
                  (restaurantIndex[category.name] || 0) >=
                  restaurantItems.length - itemsPerPage
                }
              >
                <ChevronRightIcon />
              </IconButton>
            </Box>
          </Box>
        );
      })}
      {/* map section */}
      <Box
        sx={{
          width: "100%",
          mt: { xs: 0.5, sm: 6, md: 6, lg: 6 },
          mb: { xs: 0.5, sm: 4, md: 4, lg: 4 },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontSize: {
              xs: "0.9rem",  // mobile
              sm: "1rem",    // tablet
              md: "1rem",  // desktop
              lg: "1rem",  // large screens
            },
            mb: { xs: 1, sm: 2, md: 2, lg: 2 },
          }}
        >
          <MapPin /> {companyData?.company_address}
        </Typography>
        <Box
          sx={{
            position: "relative",
            height: "500px",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={15}
            options={{
              streetViewControl: true,
              mapTypeControl: true,
              fullscreenControl: true,
              zoomControl: true,
            }}
          >
            <Marker position={center} />
          </GoogleMap>
        </Box>
      </Box>
      <Grid container spacing={4} sx={{ mt: { xs: 1, sm: 2, md: 2, lg: 2 } }}>
        {/* How to get there */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" fontWeight="bold" gutterBottom sx={{fontSize: {
              xs: "1rem", 
              sm: "1.2rem", 
              md: "1.3rem", 
              lg: "1.3rem",
            }}}>
            {t("singleCategory.howToGetThere")}
          </Typography>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
            sx={{ mb: { xs: 1, sm: 2 } }}
          >
            <Typography
              variant="body1"
              sx={{ color: "#333", fontSize: "1.1rem" }}
            >
              {(Array.isArray(howToGetThere)
                ? howToGetThere.slice(
                    0,
                    showMoreMetros ? howToGetThere.length : 2
                  )
                : []
              ).map((station) => (
                <React.Fragment key={station.id}>
                  {station.title}
                  <br />
                </React.Fragment>
              ))}
            </Typography>
            <IconButton
              onClick={handleMetroToggle}
              sx={{
                color: "#000000",
                "&:hover": { backgroundColor: "rgb(228, 225, 225)" },
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </Box>
        </Grid>
        {/* Venue rules */}
        <Grid item xs={12} md={6}>
          {/* Title Row with Icon */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{
              mb: {
                xs: 0.5,
                sm: 1,
              },
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{
                fontSize: {
                  xs: "1rem",
                  sm: "1.2rem",
                  md: "1.3rem",
                  lg: "1.3rem",
                },
              }}
            >
               {t("singleCategory.venueRules")}
            </Typography>
            <IconButton
              onClick={handleRulesToggle}
              sx={{
                top: "46px",
                color: "#000000",
                "&:hover": { backgroundColor: "rgb(228, 225, 225)" },
                transform: showMoreRules ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </Box>
          <Box>
            <Box
              display="flex"
              flexWrap="wrap"
              gap={0}
              mb={{
                xs: 0.5,
                sm: 1.2,
                md: 2,
                lg: 2,
              }}
            >
              {Array.isArray(rulesAndRegulations)
                ? rulesAndRegulations
                    .slice(0, initialVisibleCount)
                    .map((item) => (
                      <Box
                        key={item?.id}
                        sx={{
                          padding: "4px 10px",
                          borderRadius: "8px",
                          minWidth: "20%",
                          flex: "1 1 30%",
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#333",
                            fontSize: {
                              xs: "0.8rem",
                              sm: "1rem",
                              md: "1.2rem",
                              lg: "1.2rem",
                            },
                          }}
                        >
                          {item?.title}
                        </Typography>
                      </Box>
                    ))
                : null}
            </Box>
            {/* Toggle section */}
            {showMoreRules && Array.isArray(rulesAndRegulations) && (
              <Box
                display="flex"
                flexWrap="wrap"
                gap={0}
                mb={{
                  xs: 1,
                  sm: 1.5,
                  md: 2,
                  lg: 2,
                }}
              >
                {rulesAndRegulations.slice(initialVisibleCount).map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      padding: {
                        xs: "0px 6px",
                        sm: "4px 10px",
                      },
                      borderRadius: "8px",
                      minWidth: "20%",
                      flex: "1 1 30%",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ color: "#333", fontSize: {
                        xs: "0.8rem",
                        sm: "1rem",
                        md: "1.2rem",
                        lg: "1.2rem",
                      } }}
                    >
                      {item?.title}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Grid>
      </Grid>

      {/* Cancellation Policy */}
      <Grid container spacing={4} sx={{ mt: { xs: 1, sm: 2, md: 2, lg: 2 } }}>
        <Grid item xs={12} md={12}>
          <Typography
            variant="h6"
            fontWeight="bold"
            gutterBottom
            sx={{
              fontSize: {
                xs: "1rem",
                sm: "1.2rem",
                md: "1.3rem",
                lg: "1.3rem",
              },
            }}
          >
            {t("singleCategory.cancellationPolicy")}
          </Typography>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
            mb={{
              xs: 1,
              sm: 2,
              md: 2,
            }}
          >
            <Box>
              {policyData
                ?.slice(0, showMorePolicies ? policyData?.length : 1)
                .map((item) => (
                  <Box
                    key={item.id}
                    mb={{
                      xs: 1,
                      sm: 2,
                      md: 2,
                    }}
                  >
                    <Typography
                      variant="body1"
                      fontWeight="bold"
                      sx={{ color: "#555" }}
                    >
                      {item?.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#555" }}>
                      {item?.description}
                    </Typography>
                  </Box>
                ))}
            </Box>
            {policyData?.length > 1 && (
              <IconButton
                onClick={() => setShowMorePolicies((prev) => !prev)}
                sx={{
                  color: "#000000",
                  "&:hover": { backgroundColor: "rgb(228, 225, 225)" },
                  transform: showMorePolicies
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                <ChevronRightIcon />
              </IconButton>
            )}
          </Box>
        </Grid>
      </Grid>
      {/* review section */}
      <Box
        sx={{
          mt: { xs: 1, sm: 4 },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: {
              xs: "1rem", // extra-small devices (mobile)
              sm: "1.2rem", // small devices (tablets)
              md: "1.3rem", // medium devices (desktop)
              lg: "1.3rem", // large screens
            },
            mb: { xs: 0.5, sm: 1 },
          }}
        >
          {companyData?.company_name} {t("singleCategory.reviews")}
        </Typography>
        <Box textAlign="center" mb={{ xs: 1.5, sm: 5 }}>
          <Typography
            variant="h6"
            sx={{
              fontSize: {
                xs: "1rem", // mobile
                sm: "1.2rem", // tablet
                md: "1.3rem", // desktop
                lg: "1.3rem", // large screens
              },
              fontWeight: "bold",
            }}
          >
            <StarIcon
              sx={{
                color: "#FFD700",
                fontSize: { xs: 20, sm: 24, md: 25, lg: 25 },
              }}
            />
            {companyData?.company_ratings
              ? `${companyData.company_ratings}/5`
              : "No rating available"}{" "}
            <StarIcon
              sx={{
                color: "#FFD700",
                fontSize: { xs: 20, sm: 24, md: 25, lg: 25 },
              }}
            />
          </Typography>
        </Box>
        <Grid container spacing={3} justifyContent="start" alignItems="stretch">
          {Array.isArray(reviewsUserData) &&
            (showAllReviews
              ? reviewsUserData
              : reviewsUserData.slice(0, 2)
            ).map((review, idx) => (
              <React.Fragment key={idx}>
                <Grid item xs={12} md={5.8}>
                  <Card
                    elevation={2}
                    sx={{ boxShadow: "none", height: "100%" }}
                  >
                    <>
                      {/* Avatar and user info */}
                      <Box display="flex" alignItems="center" mb={1}>
                        <Avatar
                          src={review?.user_image}
                          alt={review?.user_name}
                          sx={{ width: 50, height: 50, mr: 1 }}
                        />
                        <Box>
                          <Typography variant="body1" fontWeight="bold">
                            {review.user_name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {/* {review.yearsAgo} years on */}
                            {review.date}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Rating and Date */}
                      <Box display="flex" alignItems="center" mb={1}>
                        <Rating
                          value={review.rating}
                          readOnly
                          size="small"
                          precision={0.5}
                        />
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ ml: 1 }}
                        >
                          {review.date}
                        </Typography>
                      </Box>

                      {/* Review Text */}
                      <Typography
                        variant="body2"
                        sx={{ mb: 1, whiteSpace: "pre-line" }}
                      >
                        {review?.comment.length > 150
                          ? `${review?.comment.slice(0, 150)}...`
                          : review?.comment}
                      </Typography>
                      {review?.comment.length > 150 && (
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#000",
                            cursor: "pointer",
                            fontWeight: 500,
                          }}
                        >
                          {t("singleCategory.showMore")}
                        </Typography>
                      )}
                    </>
                  </Card>
                </Grid>
                {/* Vertical divider between the two cards */}
                {idx % 2 === 0 && (
                  <div
                    item
                    md={0.4}
                    sx={{ display: { xs: "none", md: "block" } }}
                  >
                    <Box
                      sx={{
                        width: "1px",
                        height: "100%",
                        backgroundColor: "#ccc",
                        margin: "auto",
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
        </Grid>
        {!showAllReviews && reviewsUserData?.length > 1 && (
          <Box textAlign="center" sx={{ mt: { xs: 0, sm: 2, md: 2 } }}>
            <Button
              variant="contained"
              disableElevation
              size="large"
              sx={{
                backgroundColor: "#f5f5f5",
                color: "#000",
                borderRadius: "20px",
                px: { xs: 2, sm: 3, md: 4 }, // horizontal padding adjusts
                py: { xs: 1, sm: 1.2, md: 1.5 }, // vertical padding adjusts
                fontWeight: 500,
                boxShadow: "none",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#e0e0e0",
                  boxShadow: "none",
                },
              }}
              onClick={() => setShowAllReviews(true)}
            >
              {t("singleCategory.showAll")} {reviewsUserData?.length} {t("singleCategory.reviews")}
            </Button>
          </Box>
        )}
        {showAllReviews && reviewsUserData?.length > 1 && (
          <Box textAlign="center" sx={{ mt: { xs: 0, sm: 2, md: 2 } }}>
            <Button
              variant="text"
              onClick={() => setShowAllReviews(false)}
              sx={{
                backgroundColor: "#f5f5f5",
                color: "#000",
                borderRadius: "20px",
                px: { xs: 2, sm: 3, md: 4 }, // horizontal padding adjusts
                py: { xs: 1, sm: 1.2, md: 1.5 }, // vertical padding adjusts
                fontWeight: 500,
                boxShadow: "none",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#e0e0e0",
                  boxShadow: "none",
                },
              }}
            >
              {t("singleCategory.showLess")}
            </Button>
          </Box>
        )}
      </Box>
      {/* You might also like... */}
      <Box
        sx={{
          mt: { xs: 2, sm: 3, md: 4 },
          mb: { xs: 1, sm: 1, md: 2 },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: {
              xs: "1rem", // extra-small devices (mobile)
              sm: "1.2rem", // small devices (tablets)
              md: "1.3rem", // medium devices (desktop)
              lg: "1.3rem", // large screens
            },
          }}
        >
          {t("singleCategory.youMightAlsoLike")}
        </Typography>
        <Grid container spacing={2} sx={{ py: { xs: 1, sm: 3 } }}>
          {recommended?.map((item) => (
            <Grid item xs={12} sm={4} key={item.id}>
              <Card
                sx={{
                  borderRadius: 2,
                  height: "100%",
                  position: "relative",
                }}
                onClick={() => redirectSinglePageDetiels(item)}
              >
                {item?.image != "" ? (
                  <CardMedia
                    component="img"
                    image={item.image}
                    alt={item.title}
                    sx={{
                      width: "100%",
                      height: 180,
                      objectFit: "cover",
                    }}
                    onError={(e) => (e.target.src = "")}
                  />
                ) : (
                  <Box
                    sx={{
                      backgroundColor: "#f0f0f0",
                      width: "100%",
                      height: 180,
                    }}
                  ></Box>
                )}
                <CardContent sx={{ p: 2 }}>
                  <Typography variant="h6" fontWeight="500" sx={{ mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                    {item.company || "Unknown Company"}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 1,
                      mt: 0,
                    }}
                  >
                    {renderStars(item?.rating)}
                    <Typography variant="body2" sx={{ ml: 1, color: "#999" }}>
                      {item?.rating} ({item?.totalRatings})
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ mb: 1, color: "#666" }}>
                    {item?.address}
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight="100"
                    sx={{ color: "#000" }}
                  >
                    {isNaN(Number(item?.price_per_night))
                      ? "0.00"
                      : Number(item.price_per_night).toFixed(2)}{" "}
                    € {t("singleCategory.perNight")}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};
export default CommanViewDetails;
