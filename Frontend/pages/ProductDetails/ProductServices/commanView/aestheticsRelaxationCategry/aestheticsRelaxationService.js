import React, { useState } from "react";
import { LocationOn, Star } from "@mui/icons-material";
import { Hourglass } from "lucide-react";
import { useRouter } from "next/navigation";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import { Box, Skeleton,Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
const AestheticsRelaxationService = ({ products }) => {
  const {t}=useTranslation();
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
      aesthetics: {
        route: "/Tabbing/aestheticsDetails",
      },
      relaxation: {
        route: "/Tabbing/relaxationDetails",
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

  const productGroups = products?.reduce((groups, product) => {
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

  const renderStars = (averageRating) => {
    const rating = Math.round(parseFloat(averageRating) || 0);
    const stars = [];

    // for (let i = 1; i <= 5; i++) {
    //   stars.push(
    //     i <= rating ? (
    //       <Star
    //         key={i}
    //         style={{
    //           color: "#FFCE31",
    //           fontSize: "25px"
    //         }}
    //       />
    //     ) : (
    //       <Star
    //         key={i}
    //         style={{
    //           color: "#D9D9D9",
    //           fontSize: "25px"
    //         }}
    //       />
    //     )
    //   );
    // }
    // return stars;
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
      {productGroups?.map((productGroup) => (
        <div
          key={productGroup?.subcategory_Id}
          className="burger-item-container aesthetics-relection-single"
        >
          <div style={{ display: "flex" }}>
            <Box
              sx={{
                fontSize: { xs: "14px", sm: "16px", md: "18px" },
                fontWeight: "bold",
                margin: { xs: "2px 2px", sm: "5px 5px", md: "5px 5px" },
                width: { xs: "100%", md: "100%" },
                lineHeight: "18px",
              }}
            >
              {productGroup?.subcategory_name}
            </Box>
          </div>
          <Box
            className="responsive-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "13px",
              padding: "10px",
            }}
          >
            {(expandedSubcategories[productGroup?.subcategory_Id]
              ? productGroup?.items
              : productGroup?.items?.slice(0, 200)
            )?.map((item) => (
              <div
                key={item?.id}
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
                <div
                  className="responsive-imagee"
                  style={{
                    width: "40%",
                  }}
                >
                  <img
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
                  <div>
                    
                    <Typography
                      component="h5"
                      sx={{
                        fontWeight: "bold",
                        color: "#212529",
                        m: 0,
                        fontSize: { xs: "13px", sm: "14px", md: "16px" },
                      }}
                    >
                      {item?.productname}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", sm: "16px",md: "16px" },
                        color: "#555",
                        mt: { xs: "0px", sm: "0px",md: "0px" },
                      }}
                    >
                      {item?.average_rating ? (
                        <Box component="span">
                          {renderStars(item?.average_rating)}
                        </Box>
                      ) : (
                        ""
                      )}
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
                      {item?.total_ratings || "0"} {t("singleCategory.reviews")}
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "0px", md: "5px" },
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
                        {item?.startsAddress?.address1 ||
                          item?.startsAddress?.city ||
                          "N/A"}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "3px", md: "5px" },
                      }}
                    >
                      <Hourglass size={20} />
                      <Box component="span" sx={{ ml: 1 }}>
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
                      {isNaN(Number(item?.priceOnsite))
                        ? "0.00"
                        : Number(item.priceOnsite).toFixed(2)}{" "}
                      €
                    </Box>
                  </div>
                </div>
              </div>
            ))}
          </Box>
        </div>
      ))}
      <style>
        {`
             @media (max-width:599px) {
          .aesthetics-relection-single .responsive-grid {
            grid-template-columns: 1fr !important;
            gap: 8px !important;
            padding: 8px !important;
          }

          .aesthetics-relection-single .responsive-card {
            flex-direction: row !important;
            box-shadow: none !important;
          }

          .aesthetics-relection-single .responsive-image {
            width: 35% !important;
          }

          .aesthetics-relection-single .custom-responsive-image {
            max-height: 100px !important;
          }

          .aesthetics-relection-single .responsive-content {
            width: 60% !important;
            padding: 2px 8px !important;
          }

          .aesthetics-relection-single .responsive-content h5 {
            font-size: 14px !important;
            line-height: 18px !important;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .aesthetics-relection-single .responsive-content div {
            font-size: 12px !important;
            line-height: 16px !important;
          }
        }
          `}
      </style>
    </>
  );
};

export default AestheticsRelaxationService;
