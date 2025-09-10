import React, { useState } from "react";
import { LocationOn, Check } from "@mui/icons-material";
import { BedDouble, Calendar, Shrink } from "lucide-react";
import { useRouter } from "next/navigation";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

const TravelHotelService = ({ products = [] }) => {
  const {t}=useTranslation();
  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});

  const toggleExpanded = (subcategoryId) => {
    setExpandedSubcategories((prev) => ({
      ...prev,
      [subcategoryId]: !prev[subcategoryId],
    }));
  };

  const handleShowDetails = (item) => {
    const productId = item?.id;
    const categorySlugs = item?.category_slug;
    const subCategoryslugs = item?.subcategory_slug;
    const companyID = item?.company;

    router.push(
      `/Tabbing/travelHotelDetails?productId=${encodeURIComponent(
        productId
      )}&categorySlugs=${encodeURIComponent(
        categorySlugs
      )}&subCategoryslugs=${encodeURIComponent(subCategoryslugs)}&companyID=${encodeURIComponent(companyID)}`
    );
  };

  // Group products by subcategory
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
  // console.log("returnreturnreturn",productGroups);

  return (
    <>
      {productGroups?.map((productGroup) => (
        <div
          key={productGroup?.subcategory_Id}
          className="burger-item-container"
        >
          {/* <div style={{ display: "flex" }}>
            <div
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                margin: "12px 10px",
                width: "50%",
              }}
            >
              {productGroup?.subcategory_name} ssss
            </div>
          </div> */}
          <Box display="flex" flexWrap="wrap">
            <Box
              sx={{
                fontSize: { xs: "16px", sm: "18px", md: "20px" },
                fontWeight: "bold",
                m: { xs: "0px 6px", sm: "0px 8px", md: "0px 10px" },
                width: { xs: "100%", sm: "50%" },
              }}
            >
              {productGroup?.subcategory_name}
            </Box>
          </Box>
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
                  className="responsive-image"
                  style={{
                    width: "40%",
                    padding: "0px",
                  }}
                >
                  <img
                    src={item?.ProductImage}
                    alt={item?.productname}
                    onClick={() => handleShowDetails(item)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      cursor: "pointer",
                      borderRadius: "15px",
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
                    <h4
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        color: "#212529",
                        margin: 0,
                      }}
                    >
                      {item?.productname}
                    </h4>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#555",
                          margin: { sm: "10px 0", xs: "10px 0", md: "0px 0", sm: "10px 0" },
                        }}
                      >
                        <BedDouble style={{ marginRight: "10px" }} />
                        {item?.noofMembers || 1} {item?.bedType || "bed"}
                      </div>
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#555",
                          // margin: "10px 0",
                          margin: { sm: "10px 0", xs: "10px 0", md: "0px 0", sm: "10px 0" },
                          marginLeft: "20px",
                        }}
                      >
                        <Shrink style={{ marginRight: "10px" }} />
                        {t("singleCategory.roomSize")}: {item?.roomSize || "18"}
                      </div>
                    </div>
                    <div style={{ fontSize: "16px", color: "#555" }}>
                      <Calendar style={{ marginRight: "10px" }} />
                      {item?.availabilityDateTime || "30 June"}
                    </div>
                    <div
                      style={{
                        fontSize: "16px",
                        color: "#555",
                        margin: "10px 0",
                      }}
                    >
                      <LocationOn style={{ marginRight: "10px" }} />{" "}
                      {item?.startAddress?.address1?.city ||
                        item?.store_Name ||
                        "Pearl Streets"}
                    </div>
                    <div
                      style={{
                        fontSize: "16px",
                        color: "#00C29B",
                        margin: "5px 0",
                        fontWeight: "bold",
                        marginTop: "15px",
                      }}
                    >
                      {item?.promotionalPrice || item?.basePrice}€
                    </div>
                    <div
                      style={{
                        fontSize: "16px",
                        color: "#555",
                        margin: "5px 0",
                      }}
                    >
                      {t("HomePage.priceoneNight")}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      marginTop: "10px",
                    }}
                  >
                    {item?.roomFacility?.length > 0 && (
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "8px",
                        }}
                      >
                        {item?.roomFacility?.map((facility, index) => (
                          <div
                            key={index}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              color: "#333",
                              fontSize: "14px",
                            }}
                          >
                            <Check fontSize="small" />
                            <span style={{ marginLeft: "6px" }}>
                              {facility?.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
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
          }
        `}
      </style>
    </>
  );
};

export default TravelHotelService;
