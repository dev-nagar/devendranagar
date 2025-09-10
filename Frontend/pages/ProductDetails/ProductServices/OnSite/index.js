import React, { useMemo, useRef, useState } from "react";
import { Box, Button, Checkbox } from "@mui/material";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { useRouter, useSearchParams } from "next/navigation";
import FoodDrinkDialog from "../../../foodDrink";
import { useDispatch } from "react-redux";
import CruiseSearchingFilter from "../SearchFilters/CruiseSearchFilter";
import HotelSearchFilter from "../SearchFilters/HotelSearchFilter";
import TravelCruisesProduct from "../commanView/travelCategry/travelCruisesService";
import TravelHotelService from "../commanView/travelCategry/travelHotelService";
import AestheticsRelaxationService from "../commanView/aestheticsRelaxationCategry/aestheticsRelaxationService";
import ArtCultureMusicService from "../commanView/ArtCultureMusicCategry/ArtCultureMusicService";
import ExperiencesService from "../commanView/experiencesCategry/experiencesService";
import ProductPurchaseService from "../commanView/productPurchaseCategry/productPurchase";
import FoodAndDrinkService from "../commanView/foodAndDrinkCategry/foodAndDrink";
import { useTranslation } from "react-i18next";

const OnSite = ({
  products = [],
  loading = false,
  setCruiseProductServiceFilter,
}) => {
  const {t}=useTranslation();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("Click & Collect");
  const categorySlugs = searchParams.get("categorySlugs");
  const subCategoryslugs = searchParams.get("subCategoryslugs");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const dispatch = useDispatch();

  // const filteredByDeliveryMethod = products?.filter((product) => {
  //   switch (activeFilter) {
  //     case "Click & Collect":
  //       return product?.clickandCollect === true;
  //     case "OnDelivery":
  //       return product?.onDelivery === true;
  //     case "OnSite":
  //       return product?.onsite === true;
  //     case "OnHome":
  //       return product?.type === "service" && product?.priceAtHome;
  //     case "Other":
  //       return (
  //         !product?.clickandCollect &&
  //         !product?.onDelivery &&
  //         !product?.onsite &&
  //         !(product?.type === "service" && product?.priceAtHome)
  //       );
  //     default:
  //       return true;
  //   }
  // });
  // const isActiveProduct = (product) => product?.isActive !== false;

  // const matchesSearch = (product, query) => {
  //   const lowerQuery = query.toLowerCase();
  //   return (
  //     product?.productname.toLowerCase().includes(lowerQuery) ||
  //     (product?.description &&
  //       product?.description.toLowerCase().includes(lowerQuery))
  //   );
  // };

  // const filteredProducts = filteredByDeliveryMethod
  //   .filter(isActiveProduct)
  //   .filter((product) => matchesSearch(product, searchQuery));

  const handleAddToCart = () => {
    router.push("/orderShoppingCart");
  };

  // const handleProductSelect = (productId) => {
  //   setSelectedProducts((prev) => {
  //     if (prev.includes(productId)) {
  //       return prev.filter((id) => id !== productId);
  //     } else {
  //       return [...prev, productId];
  //     }
  //   });
  // };

  // const renderStars = (rating) => {
  //   const numericRating = parseFloat(rating) || 0;
  //   return [...Array(5)].map((_, i) => {
  //     if (i + 1 <= Math.floor(numericRating)) {
  //       return <BsStarFill className="text-warning" key={i} />;
  //     } else if (i + 0.5 <= numericRating) {
  //       return <BsStarHalf className="text-warning" key={i} />;
  //     } else {
  //       return <BsStar className="text-warning" key={i} />;
  //     }
  //   });
  // };

  // const handleFilter = (label) => {
  //   setActiveFilter(label);
  // };

  // const getButtonStyle = (label) => ({
  //   background:
  //     activeFilter === label ? "#00C29B !important" : "#D9D9D942 !important",
  //   color: activeFilter === label ? "white !important" : "black !important",
  //   boxShadow: "none",
  //   "&:hover": {
  //     backgroundColor:
  //       activeFilter === label ? "#00C29B !important" : "#D9D9D942 !important",
  //     boxShadow: "none",
  //   },
  //   textTransform: "none",
  //   maxWidth: "200px",
  //   marginRight: " 0px",
  //   height: "auto !important",
  // });

  // const getProductImage = (product) => {
  //   const image =
  //     product.type === "service" ? product?.ServiceImage : product?.ProductImage;
  //   return image || "/assets/Images/dummy-image.png";
  // };

  // const getProductPrice = (product) => {
  //   if (product.type === "service") {
  //     return activeFilter === "OnHome"
  //       ? product?.priceAtHome
  //       : product?.priceOnsite;
  //   }
  //   return product?.priceOnsite;
  // };

  // const handleBookClick = (productId) => {
  //   if (categorySlugs === 'travel' && subCategoryslugs === 'cruises_pleasure_boats') {
  //     router.push(`/Tabbing/travelCruiseDetails?productId=${encodeURIComponent(productId)}&categorySlugs=${encodeURIComponent(categorySlugs)}&subCategoryslug=${encodeURIComponent(subCategoryslugs)}`);
  //   } else if (subCategoryslugs === 'hotels') {
  //     router.push(`/cruiseBooking/cruiseView?productId=${encodeURIComponent(productId)}`);
  //   } else {
  //     router.push(`/cruiseBooking/cruiseView?productId=${encodeURIComponent(productId)}&categorySlugs=${encodeURIComponent(categorySlugs)}&subCategoryslug=${encodeURIComponent(subCategoryslugs)}`);
  //   }
  // }

  // const handlePlusIconClick = (product) => {
  //   const getOrderType = (product, activeFilter) => {
  //     switch (activeFilter) {
  //       case "Click & Collect":
  //         return "Click and Collect";
  //       case "OnDelivery":
  //         return "Delivery";
  //       case "OnSite":
  //         return "Onsite";
  //       case "OnHome":
  //         return "On Home";
  //       case "Other":
  //         return "Onsite";
  //       default:
  //         return "Onsite";
  //     }
  //   };

  //   setSelectedProduct({
  //     ...product,
  //     orderType: getOrderType(product, activeFilter)
  //   })
  //   setDialogOpen(true);
  // };
  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedProduct(null);
  };

  // const availableDeliveryMethods = useMemo(() => {
  //   const methods = new Set();

  //   products.forEach(product => {
  //     if (product?.clickandCollect) methods.add("Click & Collect");
  //     if (product?.onDelivery) methods.add("OnDelivery");
  //     if (product?.onsite) methods.add("OnSite");
  //     if (product?.type === "service" && product?.priceAtHome) methods.add("OnHome");

  //     // Check for "Other" category
  //     if (!product?.clickandCollect &&
  //       !product?.onDelivery &&
  //       !product?.onsite &&
  //       !(product?.type === "service" && product?.priceAtHome)) {
  //       methods.add("Other");
  //     }
  //   });

  //   return Array.from(methods);
  // }, [products]);

  return (
    <>
      <div className="width-products">
        <div className="search-bar">
          {categorySlugs === "travel" ||
            (subCategoryslugs === "cruises_pleasure_boats" && (
              <CruiseSearchingFilter
                setCruiseProductServiceFilter={setCruiseProductServiceFilter}
              />
            ))}

          {categorySlugs === "travel" ||
            ([
              "hotels",
              "guest_houses",
              "camping",
              "inns_lodges",
              "chalets_cabins",
              "unusual_accommodation",
            ].includes(subCategoryslugs) && <HotelSearchFilter />)}
        </div>

        <div className="promotions-section">
          <Box
            sx={{
              fontWeight: 700,
              fontSize: { xs: "14px", sm: "16px", md: "18px" },
              lineHeight: "20px",
              pb: { xs: "0px", sm: "5px" },
            }}
          >
            {t("dashboard.promotions")}
          </Box>
          {/* <Box display="flex" flexWrap="wrap">
            {products?.map((product, index) => (
              <Box
                sx={{
                  fontSize: { xs: "16px", sm: "18px", md: "20px" },
                  fontWeight: "bold",
                  m: { xs: "0px 6px", sm: "0px 8px", md: "0px 10px" },
                  width: { xs: "100%", sm: "50%" },
                }}
                key={index}
              >
                {product?.subcategory_name}
              </Box>
            ))}
          </Box> */}
          {categorySlugs === "travel" &&
          subCategoryslugs === "cruises_pleasure_boats" ? (
            <TravelCruisesProduct products={products} />
          ) : (
            categorySlugs === "travel" &&
            subCategoryslugs !== "cruises_pleasure_boats" && (
              <TravelHotelService products={products} />
            )
          )}
          {(categorySlugs === "aesthetics" ||
            categorySlugs === "relaxation") && (
            <AestheticsRelaxationService products={products} />
          )}
          {(categorySlugs === "art_and_culture" ||
            categorySlugs === "music") && (
            <ArtCultureMusicService products={products} />
          )}

          {categorySlugs === "experiences" && (
            <ExperiencesService products={products} />
          )}

          {categorySlugs === "product_purchase" && (
            <ProductPurchaseService products={products} />
          )}
          {categorySlugs === "food_drink" && (
            <FoodAndDrinkService products={products} />
          )}
          {categorySlugs === "food_drink" && (
            <Box
              sx={{
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Button
                variant="contained"
                type="submit"
                onClick={handleAddToCart}
                sx={{
                  fontWeight: 600,
                  // lineHeight: "28px",
                  height: "40px",
                  borderRadius: "8px",
                  backgroundColor: "#00C29B !important",
                  color: "#ffffff",
                  cursor: "pointer",
                  width: {
                    xs: "140px",
                    sm: "150px",
                    md: "150px",
                  },
                  fontSize: {
                    xs: "14px",
                    sm: "16px",
                    md: "18px",
                  },
                  textTransform: "none",
                  "&:hover": {
                    //backgroundColor: "#00a582 !important",
                    boxShadow:"none"
                  },
                  boxShadow:"none"
                }}
              >
                {t("reservar.viewCart")}
              </Button>
            </Box>
          )}
        </div>
      </div>
      <style jsx>{`
        .plus-icon-container {
          position: absolute;
          bottom: 5px;
          right: 5px;
          background-color: #fff;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }
        .plus-icon {
          color: white;
          font-size: 8px;
        }
        .discount-badge {
          position: absolute;
          top: 6px;
          left: -4px;
          background-color: #ffc107;
          color: white;
          padding: 3px 6px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: bold;
          z-index: 2;
          transform: rotate(-30deg);
        }
        .product-image {
          width: 100%;
          height: 100%;
          border-radius: 14px;
          object-fit: cover;
        }
        .progress-bar {
          background-color: #f39c12;
        }
        .text-warning {
          color: #ffc107 !important;
          width: 35px;
          height: 50px;
        }
        .text-secondary {
          color: #6c757d !important;
          width: 41px !important;
          height: 39px !important;
        }
        .stars {
          gap: 3px;
          display: flex;
        }
        .width-products {
          width: 100%;
        }
        .rating-section {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 14px;
          color: #666;
        }
        .search-img {
          position: absolute;
          right: 25px;
          transform: translateY(63%);
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        .filter-button {
          margin-left: 8px;
          background: #00c29b;
          width: 57px;
          height: 58px;
          border-radius: 7.1px;
        }
        .onsite-footer {
          justify-content: space-around;
          display: flex;
          flex-direction: column;
          width: 117px;
        }
        .onsite-details {
          line-height: 23px;
          margin: 10px 15px 10px 15px;
        }
        .onsite-image {
          position: relative;
          margin-right: 20px;
          width: 122px;
          height: 114px;
        }

        .product-price {
          font-weight: bold;
          display: block;
          margin: 5px 0;
        }
        .promotional-price {
          font-weight: bold;
          text-decoration: line-through;
          margin-left: 5px;
        }
      `}</style>

      <FoodDrinkDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        product={selectedProduct}
      />
    </>
  );
};

export default OnSite;
