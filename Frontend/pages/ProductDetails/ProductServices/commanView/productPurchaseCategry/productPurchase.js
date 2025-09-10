import React, { useState } from "react";
import { Add, LocationOn, Star } from "@mui/icons-material";
import { Hourglass } from "lucide-react";
import { useRouter } from "next/navigation";
import { IconButton } from "@mui/material";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import { useTranslation } from "react-i18next";

const ProductPurchaseService = ({ products }) => {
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
      product_purchase: {
        route: '/Tabbing/productPurchase',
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
    const group = groups.find(g => g.subcategory_Id === product?.subCategoryId);
    if (group) {
      group.items.push(product);
    } else {
      groups.push({
        subcategory_Id: product?.subCategoryId,
        subcategory_name: product?.SubcategoryName,
        items: [product]
      });
    }
    return groups;
  }, []);
  console.log("productGroupsproductGroups", productGroups);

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
      return <span key={i} style={{ display: "none" }}>★</span>;
    });
  };

  return (
    <>
      {productGroups?.map((productGroup) => (
        <div
          key={productGroup?.subcategory_Id}
          className="burger-item-container"
        >
          <div style={{ display: "flex" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                margin: "12px 10px",
                width: "50%",
              }}
            >
              {productGroup?.subcategory_name}
            </div>
            <div
              style={{ margin: "0 10px 12px", textAlign: "end", width: "50%" }}
            >
              {productGroup?.items?.length > 2 && (
                <button
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#00C29B",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                  onClick={() => toggleExpanded(productGroup?.subcategory_Id)}
                >
                  {expandedSubcategories[productGroup?.subcategory_Id]
                    ? t("singleCategory.showLess")
                    : t("singleCategory.showMore")}
                </button>
              )}
            </div>
          </div>
          <div
            className="responsive-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "13px",
              padding: "10px",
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
                  boxShadow: "0px 2px 7px 0px #00000036",
                  flexDirection: "column",
                  minHeight: '210px',
                  width: "100%",
                  padding: "8px"
                }}
              >
                <div
                  className="responsive-image"
                  style={{
                    width: "100%",
                    position: "relative",
                  }}
                >
                  <img
                    src={item?.ProductImage || "/assets/Images/dummy-image.png"}
                    alt={item?.productname}
                    onClick={() => hotelsHotels(item)}
                    style={{
                      width: "100%",
                      maxHeight: "210px",
                      height: "100%",
                      objectFit: "cover",
                      cursor: "pointer",
                      borderRadius: "10px",
                    }}
                  />
                  <IconButton
                    size="small"
                    sx={{
                      position: 'absolute', bottom: 10, right: 10, backgroundColor: '#fff', borderRadius: "50px", WebkitTapHighlightColor: '#fff !important',
                      "& .MuiIconButton-root": {
                        WebkitTapHighlightColor: '#fff ',
                      }
                    }}
                  >
                    <Add />
                  </IconButton>
                </div>
                <div
                  className="responsive-content"
                  style={{
                    width: "100%",
                    paddingTop: "8px",
                    display: "flex",
                    flexDirection: "column",
                    textAlign: 'left',
                    minHeight: "150px",
                  }}
                >
                  <div>
                    <h4
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        color: "#212529",
                        margin: 0,
                        paddingLeft: "5px",
                        display: "flex",
                        flexWrap: "wrap",
                        lineHeight: "22px",
                      }}
                    >
                      {item?.productname || ""}
                    </h4>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: 'wrap',
                        lineHeight: "28px",
                        paddingLeft: "5px"
                      }}
                    >
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#00C29B",
                          margin: "0",
                          fontWeight: "bold",
                        }}
                      >
                        {item?.promotionalPrice || "0"} €
                      </div>
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#555",
                          margin: "0",
                          paddingLeft: "8px",
                          color: "gray",
                          textDecoration: "line-through",
                        }}
                      >
                        {item?.basePrice || "0"} €
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: "16px",
                        color: "#555",
                        margin: "0",

                        lineHeight: "25px",
                        paddingLeft: "5px",
                      }}
                    >
                      {item?.description}
                    </div>
                    {item?.company?.average_rating ? (
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#555",
                          margin: "0",
                          lineHeight: "35px",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {renderStars(item?.company?.average_rating)}
                        <div style={{ paddingLeft: "5px" }}>
                          {item?.company?.average_rating}
                        </div>
                      </div>
                    ) : (
                      ""
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", lineHeight: "25px", paddingLeft: "5px", alignItems: "center" }}>
                      <div
                        style={{
                          fontSize: "16px",
                          color: "rgb(33, 37, 41)",
                          fontWeight: "bold",
                          fontSize: "18px",
                          display: "flex",
                          flexWrap: "wrap",
                          lineHeight: "35px"

                        }}
                      >
                        {item?.store_Name || ""}
                      </div>
                      <div>
                        {item?.company?.distance_km || ""}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <style jsx>{`
      @media (max-width: 690px) {
        .responsive-grid {
          grid-template-columns: repeat(3, 1fr) !important;
        }
        // .responsive-card {
        //   flex-direction: column !important;
        // }
        .responsive-image {
          width: 100% !important;
        }
        .responsive-content {
          width: 100% !important;
        }
        .responsive-details {
          text-align: left !important;
          margin-top: 10px;
        }
      }
      @media (max-width: 600px) {
      .responsive-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
      }
      .salon-rating {
        padding-bottom: 8px;
      }
    `}</style>
    </>
  );
};

export default ProductPurchaseService;