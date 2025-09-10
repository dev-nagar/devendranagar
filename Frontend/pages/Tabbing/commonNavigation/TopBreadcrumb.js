import React, { useRef, useState, useEffect } from "react";
import {
  Breadcrumbs,
  Typography,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import ShareIcon from "@mui/icons-material/Share";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Share } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteDialog from "@/pages/commanView/favourite";
import { useTranslation } from "react-i18next";
import ReelShareDialog from "../Videos/reelShareDialog";

const TopBreadcrumb = ({ categoryLicationData }) => {
  const { t } = useTranslation();
  const linkRef = useRef();
  const router = useRouter();
  const [openFavorite, setOpenFavorite] = useState(false);
  const [selectedReel, setSelectedReel] = useState();
  const [folderResponse, setFolderResponse] = useState();
  const searchParams = useSearchParams();
  const [productId, setProductId] = useState(searchParams.get("productId"));
  const [categoryData, setCategoryData] = useState({});
  const [openShare, setOpenShare] = useState(false);
  const [selectedReels, setSelectedReels] = useState([]);
  const [selectedData, setSelectedData] = useState();
  const userdetails = JSON.parse(localStorage.getItem("Authuserdetails"));
  const handleHome = () => {
    router.push("/reels");
  };

  const handleCopy = async () => {
    if (!userdetails?.user) {
      toast.error("Please login first to share content!");
      return;
    }
    setSelectedData(categoryData);
    setSelectedReels(productId);
    setOpenShare(true);
  };

  const fallbackCopy = (text) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      toast.success("Share URL copied successfully!");
    } catch {
      toast.error("Failed to copy URL");
    }
    document.body.removeChild(textArea);
  };
  const handleSelectHeart = () => {
    if (!userdetails?.user) {
      toast.error("Please login first to add favorites!");
      return;
    }
    setSelectedReel(productId);
    setOpenFavorite(true);
  };

  useEffect(() => {
    setCategoryData(categoryLicationData);
  }, [categoryLicationData]);

  useEffect(() => {
    if (folderResponse?.status) {
      setCategoryData((prev) => ({
        ...prev,
        is_saved: folderResponse?.is_saved,
        folder_id:
          folderResponse?.data?.saved_product?.folder || prev.folder_id,
      }));
    }
  }, [folderResponse]);
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          mb: 2,
        }}
      >
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={
            <ChevronRightIcon fontSize="small" sx={{ color: "#00C29B" }} />
          }
          aria-label="breadcrumb"
        >
          <Typography
            onClick={handleHome}
            sx={{
              display: "flex",
              alignItems: "center",
              fontSize: "16px",
              fontWeight: "600",
              color: "#00C29B",
              cursor: "pointer",
            }}
          >
            <HomeIcon sx={{ mr: 0.5, fontSize: "20px", color: "#00C29B" }} />
            {t("singleCategory.home")}
          </Typography>
          <Typography
            sx={{ fontSize: "16px", fontWeight: "600", color: "#00C29B" }}
          >
            {categoryData?.subcategory_name}
          </Typography>
          <Typography
            sx={{ fontSize: "16px", fontWeight: "600", color: "#00C29B" }}
          >
            {categoryData?.company?.company_address}
          </Typography>
        </Breadcrumbs>

        {/* Buttons */}
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton
            sx={{
              backgroundColor: "#ffffff",
              "&:hover": { backgroundColor: "#ffffff" },
              height: { xs: "36px", md: "50px" },
              width: { xs: "36px", md: "50px" },
            }}
            onClick={() => handleSelectHeart()}
          >
            {categoryData?.is_saved ? (
              <FavoriteIcon sx={{ color: "#d4111e" }} />
            ) : (
              <FavoriteBorderIcon sx={{ color: "#000" }} />
            )}
          </IconButton>
          <IconButton
            sx={{
              backgroundColor: "#ffffff",
              "&:hover": { backgroundColor: "#ffffff" },
              height: { xs: "35px", md: "40px" },
              width: { xs: "35px", md: "40px" },
            }}
            onClick={handleCopy}
          >
            <Share />
          </IconButton>
        </Box>
      </Box>
      <FavoriteDialog
        openFavorite={openFavorite}
        handleCloseFavorite={() => setOpenFavorite(false)}
        type="product"
        selectedReel={selectedReel}
        setFolderResponse={setFolderResponse}
      />
      <ReelShareDialog
        open={openShare}
        onClose={() => setOpenShare(false)}
        selectedReels={selectedReels}
        reelData={selectedData}
        setSelectedReels={setSelectedReels}
        type="product"
      />
    </>
  );
};

export default TopBreadcrumb;
