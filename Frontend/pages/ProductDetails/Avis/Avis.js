import React, { useState } from "react";
import LinearProgress from "@mui/material/LinearProgress";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Avatar from "@mui/material/Avatar";
import { styled } from "@mui/material/styles";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import StarIcon from "@mui/icons-material/Star";
import { MessageCircle } from "lucide-react";
import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  IconButton,
  Grid,
  TextareaAutosize,
  Radio,
  FormControlLabel,
  RadioGroup,
  Rating,
} from "@mui/material";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { companyRatingRequest } from "@/store/orderDetails/action";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const RateAndReviews = ({
  feedbackData = {},
  loading = false,
  error = null,
  companyId,
}) => {
  // Destructure API data with fallbacks
  const {t}=useTranslation();
  const {
    average_rating = 0,
    rating_counts = [],
    total_rating_count = 0,
    reviews = [],
  } = feedbackData;

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ my: 4 }}>
        {error}
      </Alert>
    );
  }

  // Format date to match design (e.g., "5 Sep 2024, 09:40")
  const formatDate = (dateString) => {
    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Transform rating_counts array into the format we need
  const getRatingPercentage = (rating) => {
    const ratingObj = rating_counts?.find((item) => item?.id === rating);
    return ratingObj ? ratingObj?.rating_percentage : 0;
  };

  const getRatingCount = (rating) => {
    if (total_rating_count === 0) return 0;
    const percentage = getRatingPercentage(rating);
    return Math.round((percentage / 100) * total_rating_count);
  };

  const dispatch = useDispatch();
  const [reviewDialog, setReviewDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rating, setRating] = useState(null);
  const [comments, setComments] = useState("");

  const [errors, setErrors] = useState({}); // 👈 validation errors
  const handleDialogOpen = () => {
    setReviewDialog(true);
  };
  const handleSubmit = () => {
    let newErrors = {};

    if (!comments.trim()) {
      newErrors.comments = t("categoryVideo.reviewRequired");
    }
    if (!rating) {
      newErrors.rating = t("invoiceDetails.validation.ratingRequired");
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return; // stop if validation fails
    }

    setIsSubmitting(true);
    const payload = {
      categoryStore: companyId,
      rating,
      review_text: comments,
    };

    console.log("payloadpayload", payload);

    dispatch(
      companyRatingRequest(payload, (response, error) => {
        setIsSubmitting(false);
        if (response?.statusCode === 200) {
          toast.success(response?.message);
          handleClose();
          setComments("");
          setRating(null);
          setErrors({});
        } else {
          toast.error(response?.message || "Something went wrong");
        }
      })
    );
  };
  // const handleSubmit = () => {
  //   setIsSubmitting(true);
  //   const payload = {
  //     categoryStore: companyId,
  //     rating,
  //     review_text: comments,
  //   };
  //   console.log("payloadpayload", payload);
  //   dispatch(
  //     companyRatingRequest(payload, (response, error) => {
  //       setIsSubmitting(false);
  //       if (response?.statusCode === 200) {
  //         toast.success(response?.message);

  //         handleClose();
  //       } else {
  //         toast.error(response?.message || "Something went wrong");
  //       }
  //     })
  //   );
  // };

  const handleClose = () => {
    setRating(0);
    setComments("");
    setReviewDialog(false);
  };
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => {
      if (i < rating) {
        return <BsStarFill className="text-warning" key={i} />;
      }
      return (
        <span key={i} style={{ display: "none" }}>
          ★
        </span>
      );
    });
  };
  return (
    <Box
      sx={{
        maxWidth: "100%",
        px: { xs: 0, sm: 1 },
      }}
    >
      {/* Rating Summary Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#e7e7e7",
          borderRadius: "20px",
          padding: { xs: 1.5, sm: 3, md: 4 },
          mb: { xs: 2, sm: 3, md: 4 },
          boxShadow: "none",
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            flex: 1,
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.25rem" }, // responsive font size
              fontWeight: 600,
              color: "#1c1c1e",
              mb: 0.5,
            }}
          >
            {average_rating?.toFixed(1)}
            <Typography
              component="span"
              sx={{
                fontSize: { xs: "0.85rem", sm: "0.95rem", md: "1rem" },
                color: "#999",
                fontWeight: 400,
              }}
            >
              /5
            </Typography>
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "0.85rem", sm: "0.95rem", md: "1rem" },
              color: "#7e7e9a",
            }}
          >
            {total_rating_count} {t("categoryVideo.ratings")}
          </Typography>
          <Box
            sx={{
              mb: { xs: 0, sm: 0.75, md: 1 },
              display: "flex",
              justifyContent: "center",
              gap: 0.5,
            }}
          >
            {renderStars(average_rating)}
          </Box>
        </Box>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            mt: { xs: 3, md: 0 },
            pl: { xs: 0, md: 4 },
          }}
        >
          {[5, 4, 3, 2, 1].map((rating) => (
            <Box
              key={rating}
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Typography sx={{ width: 60, fontSize: "0.875rem" }}>
                {rating} {t("categoryVideo.star")}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={getRatingPercentage(rating)}
                sx={{
                  flexGrow: 1,
                  height: 6,
                  borderRadius: 5,
                  backgroundColor: "#ffff",
                  mx: 2,
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: "#fbbf24", // yellow
                  },
                }}
              />
              <Typography
                sx={{ width: 30, fontSize: "0.75rem", textAlign: "right" }}
              >
                {getRatingCount(rating)}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#fff",
          borderRadius: "24px",
          padding: 1,
          mb: { xs: 1, sm: 2 },
          boxShadow: "none",
          cursor: "pointer",
        }}
        onClick={() => handleDialogOpen()}
      >
        {/* <Avatar
          src=""
          alt="lisadoe"
          sx={{ width: 30, height: 30, mr: 2 }}
        /> */}
        <MessageCircle sx={{ width: "25px", height: "25px" }} />
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: "bold", fontSize: "13px", marginLeft: "10px" }}
        >
          {t("categoryVideo.giveRatingReview")}
        </Typography>
      </Box>

      <Typography
        sx={{ fontSize: "14px", fontWeight: "600", marginBottom: "10px" }}
      >
       {t("categoryVideo.buyersReviews")}
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "1fr 1fr 1fr",
          },
          gap: 1.5,
        }}
      >
        {reviews?.map((review) => (
          <Box
            key={review?.id}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#e7e7e7",
              borderRadius: "15px",
              padding: {
                xs: "6px",
                sm: "10px",
                md: "10px",
                lg: "10px",
              },
              mb: {
                xs: "6px",
                sm: "10px",
                md: "12px",
                lg: "14px",
              },
              boxShadow: "none",
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Avatar
                src={review?.user?.profileImage}
                alt="lisadoe"
                sx={{ width: 56, height: 56, mr: { xs: 1.5, sm: 2 } }}
              />
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: "bold",
                    color: "#1c1c1c",
                    fontSize: {
                      xs: "0.9rem",
                      sm: "1rem",
                      md: "1rem",
                      lg: "1rem",
                    },
                  }}
                >
                  {review?.user?.firstName || "User"}{" "}
                  {review?.user?.lastName || ""}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#8c8c9c",
                    fontSize: {
                      xs: "0.8rem",
                      sm: "0.8rem",
                    },
                  }}
                >
                  {formatDate(review?.created_at)}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: "2px", mt: { xs: 2, sm: 0 } }}>
              {renderStars(review?.rating)}
            </Box>
          </Box>
        ))}
      </Box>
      <Dialog open={reviewDialog} 
      
      maxWidth={false}
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "12px",
          padding: "10px",
        },
      }}
      >
        <DialogTitle>
          <Box sx={{ position: "relative", textAlign: "center", py: 1 }}>
            <IconButton
              onClick={handleClose}
              sx={{
                position: "absolute",
                right: 8,
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent >
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography fontWeight={600}>{t("categoryVideo.honestReview")}</Typography>
              <TextareaAutosize
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder={t("categoryVideo.writeHonestReview")}
                minRows={4}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  border: errors.comments
                    ? "1px solid red"
                    : "1px solid rgba(0, 0, 0, 0.23)",
                  padding: "12px 14px",
                  fontSize: "1rem",
                  resize: "vertical",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
              {errors.comments && (
                <Typography sx={{ color: "red", fontSize: "0.8rem", mt: 0.5 }}>
                  {errors.comments}
                </Typography>
              )}
            </Grid>

            <Grid item xs={12}>
              <Typography fontWeight={600}>
                {t("ProductFeedback.rateQuestion")}
              </Typography>
              <Rating
                name="rating"
                value={rating}
                onChange={(event, newValue) => setRating(newValue)}
                precision={1}
                size="large"
                sx={{
                  "& .MuiRating-icon": { fontSize: "1.5rem !important" },
                  "& .MuiRating-iconFilled": { color: "#FFD700" },
                  "& .MuiRating-iconHover": { color: "#FFC107" },
                  "& .MuiRating-root": { gap: "6px" },
                }}
              />
              {errors.rating && (
                <Typography sx={{ color: "red", fontSize: "0.8rem", mt: 0.5 }}>
                  {errors.rating}
                </Typography>
              )}
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", mt: 2 }}>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={isSubmitting}
            startIcon={
              isSubmitting ? (
                <CircularProgress size={20} sx={{ color: "#00C29B" }} />
              ) : null
            }
            sx={{
              borderRadius: "12px",
              py: 1,
              fontSize: "16px",
              fontWeight: 500,
              backgroundColor: "#00C29B",
              width: "200px",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#00C29B",
              },
              "&:disabled": {
                backgroundColor: "#f5f5f5",
                color: "#bdbdbd",
              },
            }}
          >
            {isSubmitting ? t("invoiceDetails.submitting") : t("invoiceDetails.submitReview")}
          </Button>
        </DialogActions>
      </Dialog>
    
    </Box>
  );
};

export default RateAndReviews;
