import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CardMedia,
  Container,
  IconButton,
  Button,
  Grid,
  Paper,
  Chip,
  Divider,
  CircularProgress,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import UserFooter from "@/pages/footer/Footer";
import StraightenIcon from '@mui/icons-material/Straighten';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductPurchaseData,
  addCardData,
} from "../../../store/productPurchase/action";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import CommanViewDetails from "../commanViewDetails";
import TopBreadcrumb from "../commonNavigation/TopBreadcrumb";
import { useTranslation } from "react-i18next";

const ProductPurchase = () => {
  const {t}=useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [count, setCount] = useState(1);
  const dispatch = useDispatch();
  const productId = searchParams.get("productId");
  const { productDetails } = useSelector((state) => state.productDetails);
  // const productData = productDetails?.data;
  const dummyImage = "/dummy.png";
  const [productData, setProductData] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);
  const [imageData, setImageData] = useState({
    main: dummyImage,
    vertical: Array.from({ length: 5 }, () => dummyImage),
  });
  // console.log("productDetails",productDetails?.data?.colorVariants?.[0]?.price);
  const [selectedSize, setSelectedSize] = useState({});
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState({});
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedMainImageIndex, setSelectedMainImageIndex] = useState(0);
  const [loadingAddCard, setLoadingAddCard] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const getValidImage = (img) => {
    if (
      !img ||
      typeof img !== "string" ||
      img.includes("null") ||
      img.includes("undefined")
    ) {
      return dummyImage;
    }
    return img;
  };

  useEffect(() => {
    if (productId) {
      dispatch(
        fetchProductPurchaseData({
          productID: productId,
          key: 1,
        })
      );
    }
  }, []);

  useEffect(() => {
    if (productDetails?.data) {
      setProductData(productDetails?.data);
      // setTotalPrice(productDetails?.data?.price);
      if (
        productDetails?.data?.colorVariants &&
        productDetails?.data?.colorVariants?.length > 0
      ) {
        setSelectedColor(productDetails?.data?.colorVariants[0]);
        setTotalPrice(productDetails?.data?.colorVariants?.[0]?.price);
        if (
          productDetails?.data?.colorVariants[0]?.sizeVariants &&
          productDetails?.data?.colorVariants[0]?.sizeVariants.length > 0
        ) {
          setSelectedSize(
            productDetails?.data?.colorVariants[0]?.sizeVariants[0]
          );
        }
      }
      // const galleryImages = Array.isArray(productDetails?.data?.gallery_images)
      //   ? productDetails?.data.gallery_images
      //   : [];
      // const updatedImageData = {
      //   main: productDetails?.data?.image
      //     ? getValidImage(productDetails?.data.image)
      //     : dummyImage,
      //   vertical:
      //     galleryImages && galleryImages.length > 0
      //       ? galleryImages.slice(0, 5).map(getValidImage)
      //       : Array.from({ length: 5 }, () => dummyImage),
      // };
      const colorVariants = productDetails?.data?.colorVariants;
      const firstColorVariant = Array.isArray(colorVariants) && colorVariants.length > 0 ? colorVariants[0] : null;

      const galleryImages = Array.isArray(firstColorVariant?.image)
        ? firstColorVariant.image
        : [];

      const updatedImageData = {
        main: firstColorVariant?.image?.[0]
          ? getValidImage(firstColorVariant.image[0])
          : dummyImage,
        vertical: galleryImages.length > 0
          ? galleryImages.slice(0, 5).map(getValidImage)
          : Array.from({ length: 0 }, () => dummyImage),
      };

      setImageData(updatedImageData);
    }
  }, [productDetails?.data]);

  const handleSizeChange = (variant, index) => {
    setSelectedSize(variant);
    setSelectedSizeIndex(index);
  };
  const handleColorChange = (color, index) => {
    setSelectedColor(color);
    setSelectedColorIndex(index);
    const updatedImageData = {
      main: color?.image[0] ? getValidImage(color?.image[0]) : dummyImage,
      vertical:
        color?.image && color?.image.length > 0
          ? color?.image.slice(0, 5).map(getValidImage)
          : Array.from({ length: 5 }, () => dummyImage),
    };
    setImageData(updatedImageData);
    setSelectedMainImageIndex(0);
    setSelectedSize(color?.sizeVariants[0]);
    setTotalPrice(color?.price);
    setQuantity(0);
  };

  const handleChangeMainImage = (index) => {
    setSelectedMainImageIndex(index);
    const updatedImageData = {
      main: selectedColor?.image[index]
        ? getValidImage(selectedColor?.image[index])
        : dummyImage,
      vertical:
        selectedColor?.image && selectedColor?.image.length > 0
          ? selectedColor?.image.slice(0, 5).map(getValidImage)
          : Array.from({ length: 5 }, () => dummyImage),
    };
    setImageData(updatedImageData);
  };

  const handleQuantityChange = (newQuantity) => {
    setQuantity(newQuantity);
    const basePrice = selectedSize?.price || selectedColor?.price || 0;
    setTotalPrice(basePrice * newQuantity);
  };

  const handleAddToCart = () => {
    if (quantity == 0) {
      toast.error(t("singleCategory.pleaseSelectQuantity"), {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    setLoadingAddCard(true);
    const sendPayload = {
      product_id: productData?.item_id,
      company_id: productData?.company?.company_id,
      quantity: quantity,
      order_type_key: productData?.key,
      product_size_id: selectedSize.id,
      color_variant_id: selectedColor.id,
    };

    dispatch(
      addCardData(sendPayload, (response) => {
        if (response?.statusCode === 200) {
          toast.success(response?.message);
          setLoadingAddCard(false);
          setQuantity(0);
          dispatch(fetchProductPurchaseData({ productID: productId, key: 1 }));
        } else {
          setLoadingAddCard(false);
          toast.error(response?.message);
        }
      })
    );
  };
  const handleCartClick = () => {
    router.push("/orderShoppingCart");
  };
  const handleCountChange = (action) => {
    // setCount((prev) => {
    //   const newCount =
    //     action === "increment" ? prev + 1 : Math.max(1, prev - 1);
    //   dispatch(
    //     addCardData(
    //       {
    //         product_id: productData?.item_id,
    //         company_id: productData?.company?.id,
    //         quantity: newCount,
    //         order_type_key: productData?.key,
    //      product_size_id:1,
    //       color_variant_id:1,
    //         action,
    //       },
    //       (res) => {
    //         if (res?.statusCode === 200) {
    //           toast.success(`Product ${action}ed successfully`);
    //         }
    //       }
    //     )
    //   );
    //   return newCount;
    // });
  };

  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container className="container-main" sx={{ px: { xs: 0.5, sm: 2 } }}>
          <Container maxWidth="xl">
            <TopBreadcrumb categoryLicationData={productDetails?.data} />
            <Grid container spacing={2} mt={2}>
              {/* Left Side: Images */}
              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 2,
                    width: "100%",
                  }}
                >
                  {/* Thumbnails */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "row", md: "column" },
                      gap: 1,
                      order: { xs: 2, md: 1 },
                    }}
                  >
                    {imageData.vertical.map((img, i) => (
                      <CardMedia
                        key={i}
                        component="img"
                        image={img}
                        alt={`thumb-${i}`}
                        sx={{
                          width: { xs: 55, md: 65 },
                          height: { xs: 55, md: 65 },
                          borderRadius: 1,
                          objectFit: "cover",
                          // border: "1px solid #ccc",
                          border:
                            selectedMainImageIndex === i
                              ? "2px solid #00C29B"
                              : "1px solid #ccc",
                          cursor: "pointer",
                          "&:hover": {
                            borderColor: "#00C29B",
                          },
                        }}
                        onClick={() => handleChangeMainImage(i)}
                      />
                    ))}
                  </Box>

                  {/* Main Image */}
                  <Box
                    sx={{
                      flex: 1,
                      order: { xs: 1, md: 2 },
                      cursor: "pointer",
                    }}
                  >
                    <CardMedia
                      component="img"
                      src={imageData.main}
                      alt="Main Product"
                      sx={{
                        width: "100%",
                        borderRadius: 2,
                        objectFit: "cover",
                        height: { xs: 200, sm: 300, md: 400 },
                      }}
                    />
                  </Box>
                </Box>
              </Grid>

              {/* Right Side: Details */}
              <Grid item xs={12} md={6}>
                <Typography
                  fontWeight={600}
                  fontSize={{ xs: 16, md: 18 }}
                  gutterBottom
                >
                  {productData?.product_name}
                </Typography>

                {/* Store and Reviews */}
                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  flexWrap="wrap"
                  mb={1}
                >
                  <Typography fontWeight={700}></Typography>
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <StarIcon sx={{ fontSize: 16, color: "#f4c150" }} />
                    <Typography fontSize={14}>
                      {productData?.average_rating}
                    </Typography>
                  </Box>
                  <Typography fontSize={14} color="gray">
                    ({productData?.total_ratings} {t("singleCategory.reviews")})
                  </Typography>
                </Box>

                {/* Address */}
                <Box display="flex" alignItems="center" gap={0.5} mb={2}>
                  <LocationOnIcon sx={{ fontSize: 16, color: "gray" }} />
                  <Typography fontSize={14} color="gray">
                    {productData?.company?.manual_address?.address1}
                  </Typography>
                </Box>

                {/* Color Variants */}
                <Typography fontWeight={600} fontSize={14} mt={2}>
                  {t("singleCategory.color")}: {selectedColor?.name}
                </Typography>
                <Box display="flex" gap={1.5} my={1} flexWrap="wrap">
                  {productData?.colorVariants?.map((variant, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        border:
                          selectedColorIndex === idx
                            ? "2px solid #00C29B"
                            : "1px solid #ccc",
                        borderRadius: 2,
                        p: 1,
                        minWidth: 130,
                        textAlign: "center",
                        minHeight: 150,
                        cursor: "pointer",
                      }}
                      onClick={() => handleColorChange(variant, idx)}
                    >
                      <CardMedia
                        component="img"
                        image={variant?.image[0]}
                        alt={`variant-${idx}`}
                        sx={{ height: 50, objectFit: "contain", mb: 0.5 }}
                      />
                      <Typography fontSize={16} sx={{ mb: 0.5 }} fontWeight={600}>
                        {variant?.name}
                      </Typography>
                      <Typography
                        fontSize={16}
                        fontWeight={600}
                        sx={{ mb: 0.5 }}
                      >
                        €{variant?.price}
                      </Typography>
                      <Typography sx={{ textDecoration: 'line-through' }} color="gray">
                        €{variant?.discountColorPrice}
                      </Typography>
                      <Typography fontSize={14} color="#00C29B" fontWeight={600}>
                        {variant?.available ? t("singleCategory.inStock") : t("singleCategory.outOfStock")}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Typography fontWeight={600} fontSize={14} display="flex" alignItems="center" gap={1} mt={2}>
                 {t("singleCategory.size")}: {selectedSize?.sizeProduct || t("singleCategory.selectSize")}
                </Typography>
                <Box display="flex" gap={1} my={1} flexWrap="wrap" mt={2}>
                  {Array.isArray(selectedColor?.sizeVariants) &&
                    selectedColor?.sizeVariants.map((variant, index) => {
                      const isSelected = index === selectedSizeIndex;
                      return (
                        <Button
                          key={variant.id}
                          variant="outlined"
                          sx={{
                            borderRadius: "15px",
                            fontSize: 13,
                            fontWeight: 600,
                            px: 2,
                            color: "#000",
                            color: isSelected ? "#fff" : "#000",
                            backgroundColor: isSelected ? "#00C29B" : "transparent",
                            borderColor: isSelected ? "#00C29B" : "#ccc",
                            borderWidth: isSelected ? 3 : 1,
                            "&:hover": {
                              borderColor: "#00C29B",
                            },
                          }}
                          onClick={() => handleSizeChange(variant, index)}
                        >
                          {variant?.sizeProduct}
                        </Button>
                      );
                    })}
                </Box>
                <Box
                  display={{ xs: "grid", sm: "flex", md: "flex", lg: "flex" }}
                  alignItems="center"
                  gap={{ xs: 1, sm: 10, md: 10, lg: 10 }}
                  // justifyContent="space-between"
                  mt={2}
                  mb={1}
                >
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography fontSize={14}>{t("singleCategory.chooseQuantity")} -</Typography>
                    <Typography fontSize={20} fontWeight={700}>
                      {totalPrice}€ /-
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <IconButton
                      onClick={() => handleQuantityChange(Math.max(0, quantity - 1))}
                      sx={{
                        backgroundColor: "#f0f0f0",
                        color: "black",
                        borderRadius: "50%",
                        height: "35px",
                        width: "35px",
                        "&:hover": {
                          backgroundColor: "#d6d6d6",
                        },
                      }}
                    >
                      <RemoveIcon />
                    </IconButton>
                    <Typography fontWeight={600}>{quantity}</Typography>
                    <IconButton
                      onClick={() => handleQuantityChange(quantity + 1)}
                      sx={{
                        backgroundColor: "#f0f0f0",
                        color: "black",
                        borderRadius: "50%",
                        height: "35px",
                        width: "35px",
                        "&:hover": {
                          backgroundColor: "#d6d6d6",
                        },
                      }}
                    >
                      <AddIcon />
                    </IconButton>
                  </Box>
                </Box>
              </Grid>
            </Grid>
            <Box
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems="stretch"
              gap={4}
              mt={{ xs: 1, sm: 4, md: 4, lg: 4 }}
            >
              <Box flex={1}>
                <Typography variant="h6" fontWeight={700} mb={1}>
                  {t("singleCategory.description")}
                </Typography>
                <Typography variant="body1" mb={2} sx={{ fontWeight: 500 }}>
                  {productData?.description}
                </Typography>
              </Box>
              <Box
                display="flex"
                flex={1}
                gap={{ xs: 2, sm: 4, md: 4, lg: 4 }}
                flexWrap="wrap"
                justifyContent={{ xs: "center", md: "flex-start" }}
              >
                {[
                  {
                    icon: <LocalMallIcon sx={{ fontSize: 32 }} />,
                    title: t("singleCategory.freeClickCollect"),
                    subtitle: t("singleCategory.freePickup"),
                  },
                  {
                    icon: <AccessTimeIcon sx={{ fontSize: 32 }} />,
                    title: t("singleCategory.hourDelivery"),
                    subtitle: `${t("singleCategory.from")} ${productData?.fastDeliveryPrice}€ \n${t("singleCategory.delivery")} ${productData?.fastDeliveryTime}`,
                  },
                  {
                    icon: <LocalShippingIcon sx={{ fontSize: 32 }} />,
                    title: t("singleCategory.standardDelivery"),
                    subtitle: `${t("singleCategory.from")} ${productData?.fastDeliveryPrice}€ \n${t("singleCategory.delivery")} ${productData?.standardDeliveryTime} ${t("singleCategory.workingDays")}`,
                  },
                ].map((option, index) => (
                  <Box
                    key={index}
                    elevation={0}
                    sx={{
                      flex: 1,
                      minWidth: 180,
                      px: 2,
                      py: 2,
                      borderRadius: 2,
                      border: "1px solid #eee",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    {option.icon}
                    <Typography fontWeight={600} mt={1} mb={0.5}>
                      {option.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ whiteSpace: "pre-line" }}
                    >
                      {option.subtitle}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
            {/* <Box
            display="flex"
            alignItems="center"
            gap={1}
            my={3}
            flexWrap="wrap"
          >
            <Typography>Quantity:</Typography>
            <Box display="flex" border="1px solid #ccc" borderRadius={1}>
              <IconButton
                size="small"
                onClick={() => handleCountChange("decrement")}
              >
                <Remove fontSize="small" />
              </IconButton>
              <Typography px={2}>{count}</Typography>
              <IconButton
                size="small"
                onClick={() => handleCountChange("increment")}
              >
                <Add fontSize="small" />
              </IconButton>
            </Box>
          </Box> */}
            <CommanViewDetails
              companyData={productData?.company}
              rulesAndRegulations={productData?.rules_and_regulations}
              policyData={productData?.cancellation_policy}
              reviewsUserData={productData?.reviews}
              howToGetThere={productData?.how_to_get_data}
              recommended={productData?.recommended}
            />
            <Grid item xs={12}>
              <Box
                display="flex"
                flexDirection={{ xs: "column", sm: "row" }}
                alignItems="center"
                justifyContent="space-between"
                gap={2}
                width="100%"
              >
                {/* Total Price */}
                <Typography fontSize={20} fontWeight={700}>
                  {t("singleCategory.totalPrice")} {totalPrice}€ /-
                </Typography>

                {/* Buttons */}
                <Box
                  display="flex"
                  flexDirection={{ xs: "column", sm: "row" }}
                  gap={1}
                  width={{ xs: "100%", sm: "auto" }}
                >
                  <Button
                    variant="contained"
                    sx={{
                      minWidth: { xs: "100%", sm: 200 },
                      py: 1.5,
                      fontWeight: 600,
                      backgroundColor: "#00C29B",
                      color: "white",
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#00C29B",
                      },
                    }}
                    onClick={handleCartClick}
                    disabled={loadingAddCard}
                  >
                    {t("singleCategory.buyNow")}
                  </Button>
                  <Button
                    variant="contained"
                    sx={{
                      minWidth: { xs: "100%", sm: 200 },
                      py: 1.5,
                      fontWeight: 600,
                      backgroundColor: "#00C29B",
                      color: "white",
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#00C29B",
                      },
                    }}
                    onClick={handleAddToCart}
                    disabled={loadingAddCard}
                  >
                    {loadingAddCard ? (
                      <CircularProgress size={24} sx={{ color: "#fff" }} />
                    ) : (
                      t("singleCategory.addToCart")
                    )}
                  </Button>
                </Box>
              </Box>
            </Grid>

          </Container>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default ProductPurchase;
