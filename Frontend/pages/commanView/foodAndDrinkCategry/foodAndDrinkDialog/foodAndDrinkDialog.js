import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CardMedia,
  Dialog,
  DialogContent,
  CircularProgress,
  Grid,
  IconButton,
  Button,
  TextareaAutosize,
  Checkbox,
  Rating,
  Link,
  DialogActions,
  Radio,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Image from "next/image";
import DoneIcon from "@mui/icons-material/Done";
import { fetchFoodDrinkRequest } from "../../../../store/hotelDetails/action";
import { useDispatch, useSelector } from "react-redux";
import { SpaceIcon } from "lucide-react";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { addCardData } from "../../../../store/productPurchase/action";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const FoodAndDrinkDialog = ({
  open,
  onClose,
  productId,
  categorySlugs,
  subCategoryslugs,
  productData,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [openGallery, setOpenGallery] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const [instructions, setInstructions] = useState("");
  const { hotelDetails } = useSelector((state) => state?.hotelDetails);
  const [selectedFoodCategories, setSelectedFoodCategories] = useState([]);
  const [selectedToppings, setSelectedToppings] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const productID = productId;
    const key = 1;
    if (productID) {
      const payload = { productID, key };
      dispatch(fetchFoodDrinkRequest(payload));
      setTotalPrice(hotelDetails?.price);
    }
  }, [productId]);

  const dummyImage = "/dummy.png";
  const galleryImages = Array.isArray(hotelDetails?.galleryImage)
    ? hotelDetails?.galleryImage
    : [];
  const getValidImage = (img) => {
    if (
      !img ||
      typeof img !== "string" ||
      img.trim() === "" ||
      img.includes("null") ||
      img.includes("undefined") ||
      !img.match(/^https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp)$/i)
    ) {
      return dummyImage;
    }
    return img;
  };
  const imageData = {
    main: hotelDetails?.image_url
      ? getValidImage(hotelDetails?.image_url)
      : dummyImage,
    horizontal: Array.from({ length: 5 }, (_, i) =>
      galleryImages.length > 0 + i
        ? getValidImage(galleryImages[0 + i])
        : dummyImage
    ),
    gallery:
      galleryImages.length > 0
        ? galleryImages.map(getValidImage)
        : Array.from({ length: 5 }, () => dummyImage),
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      calculateTotalPrice();
    }, 200);
    return () => clearTimeout(timer);
  }, [selectedFoodCategories, selectedToppings, quantity]);

  const toggleFoodCategory = (itemData, isMultiple) => {
    setSelectedFoodCategories((prev) => {
      if (isMultiple) {
        // Handle multiple selection with quantity
        const exists = prev.find((p) => p.id === itemData.id);
        if (exists) {
          return prev.filter((p) => p.id !== itemData.id);
        }
        return [
          ...prev,
          { id: itemData.id, quantity: 1, productPrice: itemData.productPrice },
        ];
      } else {
        // Handle single selection (checkbox)
        const exists = prev.find((p) => p.id === itemData.id);
        if (exists) {
          return prev.filter((p) => p.id !== itemData.id);
        }
        return [
          ...prev,
          { id: itemData.id, productPrice: itemData.productPrice },
        ];
      }
    });
  };

  const toggleTopping = (itemData, categoryId) => {
    setSelectedToppings((prev) => ({
      ...prev,
      [categoryId]: prev[categoryId] === itemData.id ? null : itemData.id,
    }));
  };

  const calculateTotalPrice = () => {
    let totalPriceCategories = 0;

    if (selectedFoodCategories.length > 0) {
      selectedFoodCategories.forEach((selected) => {
        if (selected.quantity) {
          // For multiple selection categories (with quantity)
          hotelDetails.food_categories.forEach((category) => {
            category.products.forEach((product) => {
              if (selected.id === product.id) {
                totalPriceCategories +=
                  product.productPrice * selected.quantity;
              }
            });
          });
        } else {
          // For non-multiple categories (checkbox)
          totalPriceCategories += selected.productPrice || 0;
        }
      });
    }

    let totalPriceToppings = 0;
    if (Object.keys(selectedToppings).length > 0) {
      hotelDetails.add_toppings.forEach((toppingsGroup) => {
        toppingsGroup.toppings.forEach((topping) => {
          if (selectedToppings[toppingsGroup.id] === topping.id) {
            totalPriceToppings += topping.productPrice;
          }
        });
      });
    }

    const basePrice = Number(hotelDetails?.price) || 0;
    const validQuantity = Number(quantity) || 1;

    const finalPrice =
      (basePrice + totalPriceCategories + totalPriceToppings) * validQuantity;

    setTotalPrice(finalPrice);
  };

  const handleOpenGallery = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpenGallery(true);
    }, 800);
  };

  const handleCloseGallery = () => {
    setOpenGallery(false);
  };

  const handleAddToCart = () => {
    if (quantity === 0) {
      toast.error(t("singleCategory.pleaseSelectQuantity"), {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const payload = {
      product_id: hotelDetails?.item_id,
      company_id: hotelDetails?.company?.companyId,
      quantity: quantity,
      order_type_key: hotelDetails?.key,
      extra_products: selectedFoodCategories.map((item) => ({
        id: item.id,
        quantity: item.quantity || 1,
      })),
      extra_toppings: Object.values(selectedToppings).filter(
        (id) => id !== null
      ),
    };
    dispatch(
      addCardData(payload, (response, error) => {
        console.log("response", response);
        if (response?.statusCode === 200) {
          toast.success(response?.message);
          setQuantity(0);
          setTotalPrice(0);
          setSelectedFoodCategories([]);
          setSelectedToppings({});
          onClose();
        } else {
          toast.error(response?.message);
        }
      })
    );
  };

  const handleCloseFoodDialog = () => {
    setQuantity(0);
    setTotalPrice(0);
    setSelectedFoodCategories([]);
    setSelectedToppings({});
    onClose(false);
  };

  const handleRedirectMap = () => {
    const lat = hotelDetails?.company?.manual_address?.lat;
    const lng = hotelDetails?.company?.manual_address?.lang;

    if (lat && lng) {
      window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
    } else {
      console.warn("Latitude or Longitude not available");
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="lg"
        scroll="paper"
        className="comman-css-popoup"
        PaperProps={{
          sx: {
            width: "100%",
            maxWidth: { xs: "90%" },
            margin: { xs: "10px" },
          },
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          borderBottom="1px solid #e0e0e0"
          px={3}
          py={2}
        >
          <Typography
            variant="h6"
            sx={{
              fontSize: {
                xs: "14px",
                sm: "16px",
                md: "16px",
                lg: "18px",
                xl: "18px",
              },
              fontWeight: "600",
            }}
          >
            {t("HomePage.FoodAndDrink")}
          </Typography>
          <IconButton
            onClick={handleCloseFoodDialog}
            sx={{
              marginLeft: 2,
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.04)",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogContent>
          <Box>
            <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
              <Grid item xs={12} md={6}>
                {imageData?.main !== "" ? (
                  <CardMedia
                    component="img"
                    src={imageData?.main}
                    alt="Main Hotel View"
                    sx={{
                      width: "100%",
                      height: { xs: 250, sm: 350, md: 485 },
                      objectFit: "cover",
                    }}
                    onError={(e) => (e.target.src = dummyImage)}
                  />
                ) : (
                  <Box
                    sx={{
                      backgroundColor: "#f0f0f0",
                      width: "100%",
                      height: { xs: 250, sm: 350, md: 485 },
                    }}
                  ></Box>
                )}
              </Grid>
              <Grid item xs={12} md={6} style={{ paddingLeft: "4px" }}>
                <Grid container spacing={0.5}>
                  {imageData?.horizontal.slice(0, 4).map((src, index) => (
                    <Grid
                      item
                      xs={6}
                      key={`horizontal-${index}`}
                      sx={{ position: "relative" }}
                    >
                      {src !== "" ? (
                        <CardMedia
                          component="img"
                          src={src}
                          alt={`Gallery Image ${index + 1}`}
                          sx={{
                            width: "100%",
                            height: { xs: 125, sm: 170, md: 240 },
                            objectFit: "cover",
                            backgroundColor: "#f5f5f5",
                          }}
                          onError={(e) => (e.target.src = dummyImage)}
                        />
                      ) : (
                        <Box
                          sx={{
                            backgroundColor: "#f0f0f0",
                            width: "100%",
                            height: { xs: 125, sm: 170, md: 240 },
                          }}
                        ></Box>
                      )}
                      {index === 3 && imageData?.gallery?.length > 4 && (
                        <Box
                          onClick={handleOpenGallery}
                          sx={{
                            position: "absolute",
                            top: "75%",
                            left: "66%",
                            width: "100px",
                            height: "45px",
                            borderRadius: "20px",
                            bgcolor: "rgba(0, 0, 0, 0.4)",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "bold",
                            fontSize: { xs: 14, sm: 16, md: 18 },
                            cursor: "pointer",
                            zIndex: 2,
                          }}
                        >
                          {imageData?.gallery?.length - 4}+
                        </Box>
                      )}
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
            <Box
              mt={2}
              sx={{ borderBottom: "0.5px solid gray", paddingBottom: "15px" }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: {
                    xs: "14px",
                    sm: "16px",
                    md: "16px",
                    lg: "18px",
                    xl: "18px",
                  },
                }}
              >
                {hotelDetails?.item_name}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: {
                    xs: "12px",
                    sm: "14px",
                    md: "14px",
                    lg: "16px",
                    xl: "16px",
                  },
                  mt: 0.5,
                }}
              >
                {hotelDetails?.company?.companyName}
              </Typography>
              <Box display="flex" alignItems="center" gap={1} mt={1}>
                <Rating
                  value={hotelDetails?.total_ratings}
                  precision={0.1}
                  readOnly
                  size="small"
                />
                <Typography fontWeight={500} color="text.secondary">
                  {hotelDetails?.total_ratings}
                </Typography>
                <Link underline="hover" fontSize="1rem" color="text.secondary">
                  {hotelDetails?.reviews?.length || 0}{" "}
                  {t("singleCategory.reviews")}
                </Link>
              </Box>
              <Box display="flex" alignItems="center" gap={1} mt={1}>
                <LocationOnIcon
                  sx={{ fontSize: 20, color: "gray", cursor: "pointer" }}
                  onClick={handleRedirectMap}
                />
                <Typography
                  fontWeight={600}
                  sx={{
                    cursor: "pointer",
                    fontSize: {
                      xs: "12px",
                      sm: "14px",
                      md: "14px",
                      lg: "16px",
                      xl: "16px",
                    },
                  }}
                >
                  {hotelDetails?.company?.manual_address?.address1},
                  {hotelDetails?.company?.manual_address?.postalCode},
                  {hotelDetails?.company?.manual_address?.city},
                  {hotelDetails?.company?.manual_address?.state},
                  {hotelDetails?.company?.manual_address?.country}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" mt={1}>
                {hotelDetails?.description}
              </Typography>
            </Box>
            <Box mt={3}>
              <Box>
                {hotelDetails?.food_categories?.map((category) => (
                  <Box key={category?.id} mt={3}>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      mb={1}
                    >
                      <Box>
                        <Typography fontWeight={600} fontSize="1.4rem">
                          {category?.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t("HomePage.chooseM")} {category?.limit}
                        </Typography>
                      </Box>
                      <Box p={1} borderRadius={2} bgcolor="#f0f0f0">
                        <Typography
                          fontSize="1rem"
                          color="#00C29B"
                          fontWeight={600}
                        ></Typography>
                      </Box>
                    </Box>
                    {category?.products?.map((item) => (
                      <Box key={item?.id}>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                          mt={2}
                          sx={{
                            borderBottom: "0.5px solid gray",
                            paddingBottom: "15px",
                          }}
                        >
                          <Box display="flex" alignItems="center" gap={2}>
                            <Box
                              position="relative"
                              sx={{
                                width: 40,
                                height: 40,
                                overflow: "hidden",
                                borderRadius: 1,
                                bgcolor: "#f5f5f5",
                              }}
                            >
                              <Image
                                src={item?.productImage || "/dummy.png"}
                                alt={item?.productName}
                                width={40}
                                height={40}
                                style={{ objectFit: "cover" }}
                                onError={(e) => {
                                  e.target.src = "/dummy.png";
                                  e.target.onerror = null;
                                }}
                              />
                            </Box>
                            <Box>
                              <Typography fontWeight={600}>
                                {item?.productName}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                +€{item?.productPrice?.toFixed(2)}
                              </Typography>
                            </Box>
                          </Box>
                          {category?.isMultiple ? (
                            <Box display="flex" alignItems="center" gap={1}>
                              <IconButton
                                onClick={() => {
                                  setSelectedFoodCategories((prev) =>
                                    prev.map((p) =>
                                      p.id === item.id
                                        ? {
                                            ...p,
                                            quantity: Math.max(
                                              0,
                                              (p.quantity || 0) - 1
                                            ),
                                          }
                                        : p
                                    )
                                  );
                                }}
                                sx={{
                                  backgroundColor: "#f0f0f0",
                                  color: "black",
                                  borderRadius: "50%",
                                  height: "28px",
                                  width: "28px",
                                  "&:hover": { backgroundColor: "#d6d6d6" },
                                }}
                              >
                                <RemoveIcon fontSize="small" />
                              </IconButton>
                              <Typography fontWeight={600}>
                                {selectedFoodCategories.find(
                                  (p) => p.id === item.id
                                )?.quantity || 0}
                              </Typography>
                              <IconButton
                                onClick={() => {
                                  setSelectedFoodCategories((prev) => {
                                    const exists = prev.find(
                                      (p) => p.id === item.id
                                    );
                                    if (exists) {
                                      return prev.map((p) =>
                                        p.id === item.id
                                          ? {
                                              ...p,
                                              quantity: (p.quantity || 0) + 1,
                                            }
                                          : p
                                      );
                                    }
                                    return [
                                      ...prev,
                                      {
                                        id: item.id,
                                        quantity: 1,
                                        productPrice: item.productPrice,
                                      },
                                    ];
                                  });
                                }}
                                sx={{
                                  backgroundColor: "#f0f0f0",
                                  color: "black",
                                  borderRadius: "50%",
                                  height: "28px",
                                  width: "28px",
                                  "&:hover": { backgroundColor: "#d6d6d6" },
                                }}
                              >
                                <AddIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          ) : (
                            <Checkbox
                              checked={selectedFoodCategories.some(
                                (p) => p.id === item.id
                              )}
                              onChange={() =>
                                toggleFoodCategory(item, category.isMultiple)
                              }
                              sx={{
                                color: "#00C29B",
                                "&.Mui-checked": { color: "#00C29B" },
                                "& .MuiSvgIcon-root": { fontSize: 32 },
                              }}
                            />
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                ))}
              </Box>
              <Box>
                {hotelDetails?.add_toppings?.map((toppingCategory) => (
                  <Box key={toppingCategory?.id} mt={3}>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      mb={1}
                    >
                      <Box>
                        <Typography fontWeight={600} fontSize="1.4rem">
                          {toppingCategory?.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t("HomePage.chooseM")} {toppingCategory?.limit}
                        </Typography>
                      </Box>
                      <Box
                        p={1}
                        borderRadius={2}
                        bgcolor="#E6F4EA"
                        display="flex"
                        alignItems="center"
                        gap={1}
                      >
                        <DoneIcon sx={{ color: "#00C29B" }} />
                        <Typography color="#00C29B" fontWeight={600}>
                          {t("HomePage.Mandatory")}
                        </Typography>
                      </Box>
                    </Box>
                    {toppingCategory?.toppings?.map((item) => (
                      <Box key={item?.id}>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="space-between"
                          mt={2}
                          gap={2}
                          sx={{
                            borderBottom: "0.5px solid gray",
                            paddingBottom: "15px",
                          }}
                        >
                          <Box>
                            <Typography fontWeight={600}>
                              {item?.productName}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              +€{item?.productPrice?.toFixed(2)}
                            </Typography>
                          </Box>
                          <Radio
                            checked={
                              selectedToppings[toppingCategory.id] === item.id
                            }
                            onChange={() =>
                              toggleTopping(item, toppingCategory.id)
                            }
                            name={`topping-${toppingCategory.id}`}
                            sx={{
                              color: "#00C29B",
                              "&.Mui-checked": {
                                color: "#00C29B",
                              },
                              "& .MuiSvgIcon-root": {
                                fontSize: 32,
                              },
                            }}
                          />
                        </Box>
                      </Box>
                    ))}
                  </Box>
                ))}
              </Box>
              <Box mt={3}>
                <Typography
                  fontWeight={600}
                  sx={{
                    fontSize: {
                      xs: "14px",
                      sm: "16px",
                      md: "16px",
                      lg: "18px",
                      xl: "18px",
                    },
                  }}
                >
                  {t("HomePage.Sinstruction")}
                </Typography>
                <Box mt={2}>
                  <TextareaAutosize
                    placeholder={t("HomePage.AddComment")}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    style={{
                      width: "100%",
                      height: "100px",
                      padding: 8,
                      border: "1px solid #ccc",
                      fontFamily: "inherit",
                      fontSize: "1rem",
                      backgroundColor: "#f9f9f9",
                      borderRadius: "6px",
                    }}
                  />
                </Box>
                <Typography
                  variant="caption"
                  color="gray"
                  display="block"
                  mt={1}
                  sx={{ fontSize: "0.9rem" }}
                >
                  {t("HomePage.AppylyChanges")}
                </Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            width="100%"
            flexDirection={{ xs: "column", sm: "row" }}
            gap={2}
          >
            <Box display="flex" alignItems="center" gap={2}>
              <IconButton
                onClick={() => setQuantity(Math.max(0, quantity - 1))}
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
                onClick={() => setQuantity(quantity + 1)}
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
            <Button
              variant="contained"
              sx={{
                minWidth: { xs: "100%", sm: 200 },
                py: 1.5,
                fontWeight: 600,
                backgroundColor: "#00C29B",
                color: "white",
                textTransform: "capitalize",
                "&:hover": {
                  backgroundColor: "#00C29B",
                },
              }}
              onClick={handleAddToCart}
            >
              {t("HomePage.AddButton")} €{totalPrice?.toFixed(2)}
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
      <Dialog
        open={openGallery}
        onClose={handleCloseGallery}
        fullWidth
        maxWidth="md"
        sx={{
          "& .MuiDialog-paper": {
            width: { xs: "95%", sm: "80%", md: "70%" },
            maxWidth: "900px",
          },
        }}
      >
        <DialogContent sx={{ position: "relative", p: { xs: 1, sm: 2 } }}>
          <IconButton
            onClick={handleCloseGallery}
            sx={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}
          >
            <CloseIcon />
          </IconButton>
          {loading ? (
            <Box display="flex" justifyContent="center" py={5}>
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={{ xs: 1, sm: 2 }}>
              {imageData?.gallery?.map((src, i) => (
                <Grid item xs={12} sm={6} md={4} key={`gallery-${i}`}>
                  <CardMedia
                    component="img"
                    image={src}
                    alt={`Gallery photo ${i + 1}`}
                    sx={{
                      borderRadius: 1,
                      width: "100%",
                      height: { xs: 120, sm: 150, md: 180 },
                      objectFit: "cover",
                    }}
                    onError={(e) => (e.target.src = dummyImage)}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FoodAndDrinkDialog;
