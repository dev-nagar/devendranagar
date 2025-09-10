import { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  CardMedia,
  Dialog,
  DialogContent,
  CircularProgress,
  Grid,
  Container,
  IconButton,
  Button,
  TextareaAutosize,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import UserFooter from "@/pages/footer/Footer";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductPurchaseData } from "../../../store/productPurchase/action";
import CustomerDetailsDialog from "@/pages/commanView/customerDetailsDialog/customerDetailsDialog";
import { useRouter, useSearchParams } from "next/navigation";
import { Checkbox, TextField, FormControlLabel, Divider } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Image from "next/image";
import TopBreadcrumb from "../commonNavigation/TopBreadcrumb";
const ProductPurchase = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [openGallery, setOpenGallery] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [customerDetailsDialogOpen, setCustomerDetailsDialogOpen] =
    useState(false);
  const categorySlugs = searchParams.get("categorySlugs");
  const subCategoryslugs = searchParams.get("subCategoryslugs");
  const productId = searchParams.get("productId");
  // const productId = 34;
  const { productDetails } = useSelector((state) => state.productDetails);
  const [prepareData, setPrepareData] = useState({});
  console.log("productDetails", productDetails);
  const [selectedDrinks, setSelectedDrinks] = useState([]);
  const [deluxeCounts, setDeluxeCounts] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState("");

  const toggleDrink = (label) => {
    setSelectedDrinks((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : prev.length < 5
        ? [...prev, label]
        : prev
    );
  };

  const updateDeluxeCount = (label, delta) => {
    setDeluxeCounts((prev) => ({
      ...prev,
      [label]: Math.max(0, (prev[label] || 0) + delta),
    }));
  };

  useEffect(() => {
    const productID = productId;
    const key = 1;
    if (productID && navigator?.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // const lat = position.coords.latitude;
          // const lon = position.coords.longitude;
          const payload = {
            productID,
            key,
          };
          dispatch(fetchProductPurchaseData(payload));
        },
        (error) => {
          console.error("Geolocation error:", error);
          const fallbackPayload = {
            productID,
            key,
          };

          dispatch(fetchProductPurchaseData(fallbackPayload));
        }
      );
    }
  }, [dispatch, productId]);
  const productData = productDetails?.data;
  const dummyImage = "/dummy.png";
  const galleryImages = Array.isArray(productData?.galleryImages_url)
    ? productData.galleryImages_url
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
    main: productData?.image_url
      ? getValidImage(productData?.image_url)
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

  const openCustomerDetailsDialog = () => {
    setCustomerDetailsDialogOpen(true);
  };
  const closeCustomerDetailsDialog = () => {
    setCustomerDetailsDialogOpen(false);
  };

  const handleAddToCart = () => {};

  const menuData = {
    drinks: [
      { label: "Sippity snap", price: 1.1, image: "/dummy.png" },
      { label: "Tropical Twist", price: 1.1, image: "/dummy.png" },
      { label: "Chill Breeze", price: 1.1, image: "/dummy.png" },
      { label: "Fries", price: 1.1, image: "/dummy.png" },
      { label: "Extra cheese", price: 1.1, image: "/dummy.png" },
    ],
    deluxe: [
      { label: "Make it a Deluxe with Fries", price: 1.1, image: "/dummy.png" },
      { label: "Swiss Cheese", price: 1.1, image: "/dummy.png" },
      { label: "Just the Burger", price: 1.1, image: "/dummy.png" },
    ],
  };

  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container className="container-main">
          <Container maxWidth="xl">
             <TopBreadcrumb categoryLicationData={productDetails?.data} />
            <Box mt={1}>
              <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                <Grid item xs={12}>
                  <CardMedia
                    component="img"
                    src={imageData.main}
                    alt="Hotel Main Image"
                    sx={{
                      width: "100%",
                      height: { xs: 160, sm: 290, md: 350, lg: 400 },
                      objectFit: "cover",
                      borderRadius: 2,
                    }}
                    onError={(e) => (e.target.src = dummyImage)}
                  />
                </Grid>
                {imageData.horizontal.map((src, index) => (
                  <Grid
                    item
                    xs={6}
                    sm={4}
                    md={2.4}
                    key={`horizontal-${index}`}
                    sx={{ position: "relative" }}
                  >
                    <CardMedia
                      component="img"
                      src={src}
                      alt={`Gallery Image ${index + 1}`}
                      sx={{
                        width: "100%",
                        height: { xs: 80, sm: 110, md: 130 },
                        objectFit: "cover",
                        borderRadius: 2,
                        backgroundColor: "#f5f5f5",
                      }}
                      onError={(e) => (e.target.src = dummyImage)}
                    />
                    {index === imageData.horizontal.length - 1 &&
                      galleryImages.length > 5 && (
                        <Box
                          onClick={handleOpenGallery}
                          sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            bgcolor: "rgba(0,0,0,0.4)",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 1,
                            fontWeight: "bold",
                            fontSize: { xs: 12, sm: 14, md: 16 },
                            cursor: "pointer",
                          }}
                        >
                          +{galleryImages.length - 5} photos
                        </Box>
                      )}
                  </Grid>
                ))}
              </Grid>
              <Box mt={{ xs: 2, sm: 3 }}>
                <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "1rem", sm: "1.2rem" },
                    }}
                  >
                    {productData?.company?.companyName}
                  </Typography>

                  <Typography color="text.secondary">
                    {productData?.company?.distance_km} km
                  </Typography>
                </Box>
                <Box
                  display="flex"
                  alignItems="center"
                  gap={2}
                  mb={1}
                  sx={{ mt: { xs: 2, sm: 0 } }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "1.2rem", sm: "1.2rem" },
                      color: "#00C29B",
                    }}
                  >
                    {productData?.new_price || "0"}€
                  </Typography>
                  <Typography
                    sx={{
                      textDecoration: "line-through",
                      color: "gray",
                      fontSize: { xs: "1rem", sm: "1rem" },
                    }}
                  >
                    {productData?.price || "0"}€
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    {productData?.description || "Discription"}
                  </Typography>
                </Box>
              </Box>
              <Box mt={2}>
                <Typography
                  gutterBottom
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "1rem", sm: "1.2rem" },
                  }}
                >
                  {productData?.item_name}
                </Typography>
              </Box>

              <Box
                mt={3}
                sx={{
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                  borderRadius: 1,
                  p: 2,
                  backgroundColor: "#fff",
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  mb={1}
                >
                  <Box>
                    <Typography fontWeight={600}>Drink</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Choose three
                    </Typography>
                  </Box>

                  <Box p={1} borderRadius={4} bgcolor="#f0f0f0">
                    <Typography variant="body2" fontWeight={600}>
                      Mandatory
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 3 }} />

                {menuData.drinks.map((item, index) => (
                  <Box key={item.label}>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                      my={1}
                      p={1}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Box
                          position="relative"
                          sx={{
                            width: 40,
                            height: 40,
                            overflow: "hidden",
                          }}
                        >
                          <Image
                            src={item.image}
                            alt={item.label}
                            width={40}
                            height={40}
                            style={{ objectFit: "cover" }}
                            placeholder="blur"
                            blurDataURL="/dummy.png"
                            onError={(e) => {
                              e.target.src = dummyImage;
                              e.target.onerror = null;
                            }}
                          />
                        </Box>
                        <Box>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography fontWeight={600}>
                              {item.label}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            +€{item.price.toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>

                      <Checkbox
                        checked={selectedDrinks?.includes(item.label)}
                        onChange={() => toggleDrink(item.label)}
                        sx={{
                          color: "black",
                          "&.Mui-checked": {
                            color: "black",
                          },
                          "& .MuiSvgIcon-root": {
                            fontSize: 32,
                          },
                        }}
                      />
                    </Box>

                    {index === 1 && <Divider sx={{ my: 1 }} />}
                    {index === 2 && <Divider sx={{ my: 1 }} />}
                  </Box>
                ))}
                <Divider sx={{ my: 2 }} />

                <Box mt={3}>
                  <Typography fontWeight={600}>Make it a Deluxe </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Choose three
                  </Typography>
                </Box>

                <Divider sx={{ my: 3 }} />
                {menuData?.deluxe.map((item) => (
                  <Box
                    key={item.label}
                    display="flex"
                    flexDirection={{ xs: "column", sm: "row" }}
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    justifyContent="space-between"
                    p={2}
                    mt={2}
                    gap={2}
                    borderRadius={2}
                  >
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={2}
                      width="100%"
                    >
                      <Box
                        position="relative"
                        sx={{
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                          overflow: "hidden",
                        }}
                      >
                        <Image
                          src={item.image}
                          alt={item.label}
                          width={40}
                          height={40}
                          style={{ objectFit: "cover" }}
                          placeholder="blur"
                          blurDataURL="/dummy.png"
                          onError={(e) => {
                            e.target.src = dummyImage;
                            e.target.onerror = null;
                          }}
                        />
                      </Box>
                      <Box>
                        <Typography
                          fontWeight={600}
                          fontSize={{ xs: 16, sm: 16 }}
                        >
                          {item.label}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          +€{item.price.toFixed(2)}
                        </Typography>
                      </Box>
                    </Box>
                    <Box
                      display="flex"
                      alignItems="center"
                      justifyContent={{ xs: "flex-start", sm: "flex-end" }}
                      width={{ xs: "100%", sm: "auto" }}
                    >
                      <IconButton
                        onClick={() => updateDeluxeCount(item.label, -1)}
                        sx={{
                          backgroundColor: "white",
                          color: "black",
                          border: "0.5px solid gray",
                          borderRadius: "50%",
                          height: 35,
                          width: 35,
                        }}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography mx={1} minWidth={20} textAlign="center">
                        {deluxeCounts[item.label] || 0}
                      </Typography>
                      <IconButton
                        onClick={() => updateDeluxeCount(item.label, 1)}
                        sx={{
                          backgroundColor: "black",
                          color: "white",
                          borderRadius: "50%",
                          "&:hover": { backgroundColor: "#333" },
                          height: 35,
                          width: 35,
                        }}
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </Box>
                ))}
                <Divider sx={{ my: 2 }} />
                <Typography fontWeight={600}>Specific instructions</Typography>
                <Box mt={2}>
                  <TextareaAutosize
                    placeholder="Add a comment"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    style={{
                      width: "100%",
                      height: "100px",
                      // backgroundColor: '#f0f0f0',
                      padding: 8,
                      border: "1px solid #ccc",
                      fontFamily: "inherit",
                      fontSize: "1rem",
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
                  Fees may apply for supplements.
                </Typography>

                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  mt={2}
                  sx={{
                    border: "2px solid #f0f0f0",
                    borderRadius: "999px",
                    width: "fit-content",
                  }}
                >
                  <IconButton
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    sx={{ color: "black" }}
                  >
                    <RemoveIcon />
                  </IconButton>
                  <Typography mx={2} fontWeight={600}>
                    {quantity}
                  </Typography>
                  <IconButton
                    onClick={() => setQuantity(quantity + 1)}
                    sx={{
                      backgroundColor: "black",
                      color: "white",
                      borderRadius: "50%",
                      "&:hover": {
                        backgroundColor: "#333",
                      },
                      height: "35px",
                      width: "35px",
                    }}
                  >
                    <AddIcon />
                  </IconButton>
                </Box>
              </Box>
              <Box
                sx={{
                  mt: 4,
                  mb: 4,
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "flex-end",
                  alignItems: { xs: "stretch", sm: "center" },
                  gap: 2,
                }}
              >
                <Box
                  display="flex"
                  gap={2}
                  flexDirection={{ xs: "column", sm: "row" }}
                >
                  <Button
                    variant="contained"
                    sx={{
                      minWidth: { xs: "100%", sm: 200 },
                      py: 1.5,
                      fontWeight: 600,
                      backgroundColor: "black",
                      color: "white",
                      textTransform: "capitalize",
                      "&:hover": {
                        backgroundColor: "#333",
                      },
                    }}
                    onClick={handleAddToCart}
                  >
                    Add to Card 743€
                  </Button>
                </Box>
              </Box>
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
                <DialogContent
                  sx={{ position: "relative", p: { xs: 1, sm: 2 } }}
                >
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
                      {imageData.gallery.map((src, i) => (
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
            </Box>
          </Container>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
      <CustomerDetailsDialog
        open={customerDetailsDialogOpen}
        onClose={closeCustomerDetailsDialog}
        categorySlugs={categorySlugs}
        subCategoryslugs={subCategoryslugs}
        prepareData={prepareData}
      />
    </>
  );
};

export default ProductPurchase;
