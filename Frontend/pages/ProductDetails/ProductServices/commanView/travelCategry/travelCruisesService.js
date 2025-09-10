import React, { useState } from "react";
import {
  BedDouble,
  Calendar,
  Shrink,
  CalendarDays,
  Ship,
  BellElectric,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

const TravelCruisesProduct = ({ products = [] }) => {
  const {t}=useTranslation();

  const router = useRouter();
  const [expandedSubcategories, setExpandedSubcategories] = useState({});

  const handleShowDetails = (item) => {
    const productId = item?.id;
    const categorySlugs = item?.category_slug;
    const subCategoryslugs = item?.subcategory_slug;
    const companyID = item?.company;
    router.push(
      `/Tabbing/travelCruiseDetails?productId=${encodeURIComponent(
        productId
      )}&categorySlugs=${encodeURIComponent(
        categorySlugs
      )}&subCategoryslugs=${encodeURIComponent(subCategoryslugs)}&companyID=${encodeURIComponent(companyID)}`
    );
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
        items: [product]
      });
    }
    return groups;
  }, []);
  // console.log("rrrrrrrrrrrrrrr", productGroups);

  return (
    <>
      {productGroups?.map((productGroup) => (
        <div
          key={productGroup?.subcategory_Id}
          className="travel-crusees-service"
        >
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
                      maxHeight: "250px",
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
                  <Box>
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
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "3px", md: "10px" },
                      }}
                    >
                      <Ship
                        height={window.innerWidth <= 700 ? 16 : 22}
                        width={window.innerWidth <= 700 ? 16 : 22}
                      />
                      <Box
                        component="span"
                        sx={{ ml: { xs: "3px", md: "8px" } }}
                      >
                        {item?.cruiseName}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "3px", md: "10px" },
                      }}
                    >
                      <CalendarDays
                        height={window.innerWidth <= 700 ? 16 : 22}
                        width={window.innerWidth <= 700 ? 16 : 22}
                      />
                      <Box
                        component="span"
                        sx={{ ml: { xs: "3px", md: "8px" } }}
                      >
                        {item?.availabilityDateTime &&
                          new Date(
                            item.availabilityDateTime
                          ).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        {" - "}
                        {item?.preparationDateTime &&
                          new Date(item.preparationDateTime).toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: { xs: "14px", md: "16px" },
                        color: "#555",
                        mt: { xs: "3px", md: "10px" },
                      }}
                    >
                      <BellElectric
                        height={window.innerWidth <= 700 ? 16 : 22}
                        width={window.innerWidth <= 700 ? 16 : 22}
                      />
                      <Box
                        component="span"
                        sx={{ ml: { xs: "3px", md: "8px" } }}
                      >
                        {item?.startPort}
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
                      {item?.promotionalPrice || item?.priceOnsite} € Classic
                    </Box>
                  </Box>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <style>
        {`
          @media (max-width: 599px) {
            .travel-crusees-service .responsive-grid {
              grid-template-columns: 1fr !important;
              gap: 8px !important;
              padding: 8px !important;
            }
            .travel-crusees-service .responsive-card {
              flex-direction: row !important;
              background-color: transparent !important;
              box-shadow: none !important;
            }
            .travel-crusees-service .responsive-image {
              width: 35% !important;
            }
            .travel-crusees-service .responsive-image img {
              max-height: 100px !important;
            }
            .travel-crusees-service .responsive-content {
              width: 60% !important;
              padding: 2px 8px !important;
            }
            .travel-crusees-service .responsive-content h4 {
              font-size: 14px !important;
              line-height: 18px !important;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .travel-crusees-service .responsive-content div {
              font-size: 12px !important;
              line-height: 16px !important;
              margin-top: 2px !important;
            }
            .travel-crusees-service .responsive-content div div {
              font-size: 12px !important;
              line-height: 16px !important;
              margin-bottom: 2px !important;
            }
            .travel-crusees-service .responsive-details {
              text-align: left !important;
              font-size: 13px !important;
              margin-top: 8px !important;
            }
          }
          @media (max-width: 768px) {
            .responsive-grid {
              grid-template-columns: 1fr !important;
            }
            .responsive-card {
              flex-direction: column;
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
        `}
      </style>
    </>
  );
};

export default TravelCruisesProduct;
