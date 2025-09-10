import React, { useState, useEffect } from "react";
import { GoDotFill } from "react-icons/go";
import { BsStar, BsStarFill, BsStarHalf } from "react-icons/bs";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

const Images = ({ imageData, activeCategory, selectedSubCategoriesNew }) => {
  const router = useRouter();
  const [companies, setCompanies] = useState([]);
  const { t } = useTranslation();
  useEffect(() => {
    if (imageData && imageData.data && imageData.data.companies) {
      setCompanies(imageData.data.companies);
    }
  }, [imageData]);
  console.log("companies", companies);
  const renderStars = (rating) => {
    const numericRating = parseFloat(rating);
    return [...Array(5)].map((_, i) => {
      if (i < rating) {
        return <BsStarFill className="text-warning" key={i} />;
      }
      return <span key={i} style={{ display: "none" }}>★</span>;
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return "";
    return timeString.split(":").slice(0, 2).join(":");
  };

  const redirectProductDetailsAccordingToCompany = (company) => {
    const subcategorySlugs = Array.isArray(selectedSubCategoriesNew)
      ? selectedSubCategoriesNew.map((item) => item.slug).join(",")
      : selectedSubCategoriesNew;
    const basePath =
      activeCategory.slug === "food_drink"
        ? "/ProductDetails/foodDrinkProductDetail"
        : "/ProductDetails";
    const queryParams = `companyId=${encodeURIComponent(company?.companyID)}&categorySlugs=${encodeURIComponent(
      activeCategory.slug
    )}&subCategoryslugs=${encodeURIComponent(subcategorySlugs)}`;
    router.push(`${basePath}?${queryParams}`);
  };

  return (
    <>
      {(!companies || companies.length === 0) ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "400px",
          }}
        >
          <img
            src="/establishment.jpeg"
            alt="Media"
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      ) : (
        <div className="images-main-container">
          {companies.map((company) => (
            <div key={company?.companyID} className="service-item-container">
              <div className="service-item">
                <div className="service-item-card">
                  <div
                    className="image-container cursor-pointer"
                    onClick={() => redirectProductDetailsAccordingToCompany(company)}
                  >
                    {company?.profilePhoto != null ? (
                      <img
                        src={company?.profilePhoto}
                        alt={company.companyName}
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
                  </div>
                  <div className="service-item-info">
                    <div className="service-item-info-1">
                      <div className="spacecontent">
                        {company.companyName}
                        <p className="ratingspan">
                          {company.opening_status === "open" ? (
                            <>
                              <GoDotFill
                                className="icone-status"
                                style={{ color: "#3CB14F" }}
                              />
                              <span className="open-status">
                                {formatTime(company.end_time || "00")}
                              </span>
                            </>
                          ) : (
                            <>
                              <GoDotFill
                                className="icone-status"
                                style={{ color: "#FF0004" }}
                              />
                              <span className="closed-status">
                                {formatTime(company.start_time || "00")}
                              </span>
                            </>
                          )}
                        </p>
                      </div>
                      <div className="spacecontent">
                        <span className="ratingspan">
                          {company?.average_rating && company?.total_ratings ? (
                            <>
                              {company?.average_rating || "N/A"}
                              {company?.average_rating &&
                                <>
                                  {renderStars(company?.average_rating)}
                                  <span style={{ color: "gray", fontWeight: "100" }} >({company?.total_ratings})</span>
                                </>
                              }
                            </>
                          ) : (
                            ""
                          )
                          }
                          {company?.distance_km && (
                            <span className="distancespan" style={{ color: "gray" }}>
                              {parseFloat(company.distance_km).toFixed(1)}  {t("HomePage.kilomiter")}
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="responsiveAddress">
                        {company?.automatic_address?.city && company?.automatic_address?.country ? (
                          <>
                            {company?.automatic_address?.city},
                            {company?.automatic_address?.country}
                          </>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Images;
