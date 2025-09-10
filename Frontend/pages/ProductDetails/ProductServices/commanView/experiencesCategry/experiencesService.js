import React, { useState } from "react";
import { LocationOn } from "@mui/icons-material";
import { Hourglass } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

const ExperiencesService = ({ products }) => {
  const { t } = useTranslation();
  console.log("productsproducts", products);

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
        route: '/Tabbing/artAndCultures',
      },
      music: {
        route: '/Tabbing/musicConsert',
      }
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
    const group = groups?.find(g => g.subcategory_Id === product?.subCategoryId);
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
                key={item?.item_id}
                className="responsive-card"
                style={{
                  display: "flex",
                  borderRadius: "10px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  boxShadow: "0px 2px 7px 0px #00000036",
                  flexDirection: "row",
                  minHeight: '210px',
                }}
              >
                <div
                  className="responsive-image"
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
                      maxHeight: "210px",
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
                    textAlign: 'left'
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
                        lineHeight: "25px"
                      }}
                    >
                      {item?.productname || ""}
                    </h4>

                    <div style={{ display: "flex", flexWrap: "wrap", lineHeight: "25px" }}>
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#555",
                          margin: "10px 0",

                        }}
                      >
                        <LocationOn style={{ marginRight: "5px" }} />
                        {/* {item?.company?.manual_address?.city || "N/A"} | Show Map */}
                        {item?.startsAddress?.address1?.city || ""} | {t("categoryVideo.showMap")}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: "16px",
                        color: "#555",
                        margin: "0",
                        paddingBottom: "14px",
                      }}
                    >
                      <Hourglass style={{ marginRight: "3px" }} /> {item?.duration || ""} hr
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: 'wrap',
                        paddingTop: "5px",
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
                          paddingLeft: "8px"
                        }}
                      >
                        /{t("categoryVideo.perPerson")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <style>
        {`
            @media (max-width: 768px) {
              .responsive-grid {
                grid-template-columns: 1fr !important;
              }
              .responsive-card {
                flex-direction: column !important;
              }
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
              .salon-rating{
                 padding-bottom: 8px;
              }
          `}
      </style>
    </>
  );
};

export default ExperiencesService;