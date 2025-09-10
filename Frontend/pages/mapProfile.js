import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StarIcon from "@mui/icons-material/Star";
import Layout from "@/components/layout/Layout";
import { useRouter } from "next/router";

const RestaurantCard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // Mobile view
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md")); // Tablet view
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const router = useRouter();

  const handleBack = () => {
    router.push("/reels");
  }

  return (
    <>
      <Layout>
        <Box
          sx={{
            display: "flex",
            justifyContent: "left",
            alignItems: "start",
            minHeight: "100vh",
            backgroundColor: "#f5f5f5",
            p: { xs: 0, md: 4 },
            boxShadow: "none !important",  // Forcefully remove the shadow
            marginTop: "60px"
          }}
        >
          <Card
            sx={{
              width: isMobile ? "100%" : isTablet ? "80%" : "100%",
              maxWidth: "1200px",
              boxShadow: "none !important",  // Forcefully remove the shadow
              borderRadius: 0,
            }}
          >
            <CardContent>
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                  fontSize: { xs: "22px", sm: "26px", md: "32px" }
                }}
              >
                Le Relais Plaza
              </Typography>

              {/* Rating Section */}
              <Box display="flex" alignItems="center" gap={1} my={1}>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ fontSize: { xs: "14px", md: "16px" } }}
                >
                  4.7
                </Typography>
                {[...Array(5)].map((_, index) => (
                  <StarIcon key={index} sx={{ color: "#FFD700" }} />
                ))}
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ fontSize: { xs: "14px", md: "16px" } }}
                >
                  Restaurant
                </Typography>
              </Box>
            </CardContent>

            {/* Responsive Image */}
            <CardMedia
              component="img"
              image="/images/gooleprofile.png"
              alt="Le Relais Plaza"
              sx={{
                height: isMobile ? "200px" : isTablet ? "300px" : "400px",
                objectFit: "cover",
                width: "100%",
              }}
            />

            <CardContent>
              <Grid
                container
                spacing={3}
                direction="column"
                alignItems="left"
                justifyContent="left"
              >
                {/* Address Section */}
                <Grid item display="flex" alignItems="center" gap={1}>
                  <LocationOnIcon color="black" />
                  <Typography
                    variant="body2"
                    sx={{ fontSize: { xs: "14px", md: "16px" } }}
                  >
                    13 Rue Alfort 75012, Paris, 2.5Km
                  </Typography>
                </Grid>

                {/* Opening Hours Section */}
                <Grid item display="flex" alignItems="center" gap={1}>
                  <AccessTimeIcon color="black" />
                  <Typography
                    variant="body2"
                    sx={{ fontSize: { xs: "14px", md: "16px" } }}
                  >
                    <span style={{ color: "#00C29B", fontWeight: "bold" }}>
                      Open
                    </span>{" "}
                    - Closes 11pm
                  </Typography>
                </Grid>

                {/* Order Button Section */}
                <Grid
                  item
                  display="flex"
                  alignItems="center"
                  justifyContent="left"
                  gap={1}
                  mt={0}
                >
                  <IconButton
                    color="black"
                    sx={{ fontSize: { xs: "24px", md: "30px" } }}
                  >
                    <ShoppingCartIcon color="black" />
                  </IconButton>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: { xs: "14px", sm: "16px", md: "18px",cursor:"pointer" } }}
                    onClick={handleBack}
                  >
                    Place an order
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>

          </Card>
        </Box>
      </Layout>
    </>
  );
};

export default RestaurantCard;
