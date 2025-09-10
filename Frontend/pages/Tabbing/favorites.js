import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getFavoritesRequest,
  updateFavoriteFolder,
  deleteFavoriteFolder,
} from "@/store/favorites/action";
import { createFolderRequest } from "@/store/createfavorites/action";
import {
  Box,
  Typography,
  Grid,
  CircularProgress,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  IconButton,
} from "@mui/material";
import { Heart, Edit, X } from "lucide-react";
import CloseIcon from "@mui/icons-material/Close";
import HeaderUser from "../header/Header";
import SidebarUser from "../sidebarUser";
import UserFooter from "../footer/Footer";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify"; // Import react-toastify
import "react-toastify/dist/ReactToastify.css"; // Import toast styles
import { useTranslation } from "react-i18next";

const FavoritesPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { favoritesList, favoriteloading, favoriteerror, deleteLoading } =
    useSelector((state) => state.favoritesLike);

  const [imageErrors, setImageErrors] = useState({});
  const [isModifyMode, setIsModifyMode] = useState(false);

  // edit dialog
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [folderName, setFolderName] = useState("");

  // add dialog
  const [openAdd, setOpenAdd] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  // delete confirmation dialog
  const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
  const [folderToDelete, setFolderToDelete] = useState(null);

  useEffect(() => {
    dispatch(getFavoritesRequest());
  }, [dispatch]);

  const handleBoxClick = (folderId) => {
    if (!isModifyMode) {
      router.push(`/Tabbing/favoriteFolder?id=${folderId}`);
    }
  };

  const handleEditClick = (folder) => {
    setSelectedFolder(folder);
    setFolderName(folder.folder_name);
    setOpenEdit(true);
  };

  const handleSaveEdit = () => {
    if (!selectedFolder || !folderName.trim()) {
      toast.error(t("favorites.folderNameRequired"));
      return;
    }

    const payload = {
      folder_id: selectedFolder.folder_id,
      name: folderName.trim(),
    };

    dispatch(
      updateFavoriteFolder(payload, (err, res) => {
        if (!err) {
          toast.success("Folder updated successfully");
          dispatch(getFavoritesRequest());
          setOpenEdit(false);
        } else {
          toast.error("Failed to update folder");
        }
      })
    );
  };

  const handleDeleteClick = (folder) => {
    setFolderToDelete(folder);
    setOpenDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (!folderToDelete) {
      toast.error(t("favorites.noFolderSelected"));
      return;
    }

    dispatch(
      deleteFavoriteFolder(folderToDelete.folder_id, (err, res) => {
        if (!err) {
          toast.success("Folder deleted successfully");
          dispatch(getFavoritesRequest());
          setOpenDeleteConfirm(false);
          setFolderToDelete(null);
        } else {
          toast.error("Failed to delete folder");
        }
      })
    );
  };

  const handleAddFolder = (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) {
      toast.error("Folder name is required");
      return;
    }

    const payload = { name: newFolderName };
    dispatch(
      createFolderRequest(payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 201) {
          toast.success(response.message || "Folder created successfully");
          setNewFolderName("");
          setOpenAdd(false);
          dispatch(getFavoritesRequest());
        } else {
          toast.error(response.message || "Failed to create folder");
        }
      })
    );
  };

  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container className="container-main">
          <Container>
            <Box mt={2}>
              {/* Row for Favorites (left) and New + Modify (right) */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                {/* Left side */}
                <Typography
                  fontWeight={600}
                  sx={{
                    fontSize: {
                      xs: "16px",
                      sm: "16px",
                      md: "18px",
                    },
                  }}
                >
                  {t("favorites.title")}
                </Typography>

                {/* Right side (New + Modify) */}
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Typography
                    fontWeight={600}
                    sx={{
                      fontSize: {
                        xs: "16px",
                        sm: "16px",
                        md: "18px",
                      },
                      cursor: "pointer",
                    }}
                    onClick={() => setOpenAdd(true)}
                  >
                    {t("favorites.new")}
                  </Typography>
                  <Typography
                    fontWeight={600}
                    sx={{
                      fontSize: {
                        xs: "16px",
                        sm: "16px",
                        md: "18px",
                      },
                      cursor: "pointer",
                    }}
                    onClick={() => setIsModifyMode((prev) => !prev)}
                  >
                    {isModifyMode ? t("buttons.cancel") : t("favorites.modify")}
                  </Typography>
                </Box>
              </Box>

              {favoriteloading || deleteLoading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "300px",
                  }}
                >
                  <CircularProgress />
                </Box>
              ) : favoriteerror ? (
                <Typography color="error" sx={{ textAlign: "center", mt: 4 }}>
                  {t("favorites.error")}: {favoriteerror}
                </Typography>
              ) : (
                <Grid container spacing={2} mt={1}>
                  {favoritesList && favoritesList.length > 0 ? (
                    favoritesList.map((item) => (
                      <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        lg={3}
                        key={item.folder_id}
                        sx={{ display: "flex", justifyContent: "center" }}
                        className="cccccccccccccc"
                      >
                        <Box
                          sx={{ width: "100%", maxWidth: "300px" }}
                          onClick={() => handleBoxClick(item.folder_id)}
                        >
                          <Box
                            sx={{
                              position: "relative",
                              borderRadius: "10px",
                              overflow: "hidden",
                              cursor: isModifyMode ? "default" : "pointer",
                            }}
                          >
                            {item.folder_image &&
                              !imageErrors[item.folder_id] ? (
                              <img
                                src={item.folder_image}
                                alt={item.folder_name}
                                style={{
                                  width: "100%",
                                  height: "auto",
                                  aspectRatio: "4/3",
                                  objectFit: "cover",
                                  borderRadius: "10px",
                                }}
                                onError={() =>
                                  setImageErrors((prev) => ({
                                    ...prev,
                                    [item.folder_id]: true,
                                  }))
                                }
                              />
                            ) : (
                              <Box
                                sx={{
                                  width: "100%",
                                  aspectRatio: "4/3",
                                  background: "#fff",
                                  borderRadius: "10px",
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  boxShadow: "0px 8px 30px rgba(0,0,0,0.3)",
                                  border: "1px solid #00000038 "
                                }}
                              >
                                <img
                                  src="/Favorites-new.png"
                                  alt="No Favorites folder available"
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "contain",
                                  }}
                                />
                              </Box>

                            )}

                            {/* Show icons only in Modify mode */}
                            {isModifyMode && (
                              <>
                                {/* Edit Icon - Top Left */}
                                <Box
                                  sx={{
                                    position: "absolute",
                                    top: 8,
                                    left: 8,
                                    background: "rgba(0,0,0,0.6)",
                                    borderRadius: "50%",
                                    width: 32,
                                    height: 32,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer",
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditClick(item);
                                  }}
                                >
                                  <Edit size={16} color="#fff" />
                                </Box>

                                {/* Delete Icon - Top Right */}
                                <Box
                                  sx={{
                                    position: "absolute",
                                    top: 8,
                                    right: 8,
                                    background: "rgba(0,0,0,0.6)",
                                    borderRadius: "50%",
                                    width: 32,
                                    height: 32,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer",
                                    fontWeight: "bold",
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteClick(item);
                                  }}
                                >
                                  <X size={18} color="#fff" />
                                </Box>
                              </>
                            )}
                          </Box>

                          <Box sx={{ textAlign: "left" ,mt: { xs: 0.5, sm: 1 }}} >
                            <Typography
                              variant="h6"
                              sx={{
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                fontSize: {
                                  md: "16px",
                                  sm: "14px",
                                  xs: "14px",
                                },
                              }}
                            >
                              {item.folder_name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {item.items_count ||
                                item.reels?.[0]?.likes_count ||
                                0}{" "}
                              {t("favorites.favoriteButton")}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    ))
                  ) : (
                    <Grid
                      item
                      xs={12}
                      sx={{ textAlign: "center", marginTop: "40px" }}
                    >
                      <Box
                        sx={{
                          maxWidth: "450px",
                          height: "450px",
                          margin: "0 auto",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <img
                          src="/Favorites.png"
                          alt="No Favorites folder available"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            marginBottom: "24px",
                          }}
                        />
                        <Typography variant="h6" color="text.secondary">
                         {t("favorites.noFavorites")}
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              )}
            </Box>
          </Container>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      {/* Add Folder Dialog */}
      <Dialog
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        maxWidth={false}
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "12px",
            padding: "10px",
            width: "500px",
            minHeight: "270px",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            fontWeight={600}
            textAlign="center"
            sx={{
              width: "100%",
              fontSize: { xs: "16px", sm: "18px", md: "18px" },
              color: "black",
            }}
          >
            {t("categories.popup.addFolder")}
          </Typography>
          <IconButton onClick={() => setOpenAdd(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            placeholder={t("CreateNewFolder.enterFolderName")}
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                height: "50px",
                "& fieldset": { borderColor: "#00C29B" },
                "&:hover fieldset": { borderColor: "#00C29B" },
                "&.Mui-focused fieldset": { borderColor: "#00C29B" },
              },
            }}
          />
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", gap: 2 }}>
          <Button
            onClick={() => setOpenAdd(false)}
            variant="outlined"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              borderColor: "red",
              color: "red",
              "&:hover": {
                boxShadow: "none",
              },
              boxShadow: "none",
              minWidth: "100px",
            }}
          >
            {t("buttons.cancel")}
          </Button>
          <Button
            onClick={handleAddFolder}
            variant="contained"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              backgroundColor: "#00C29B",
              "&:hover": {
                boxShadow: "none",
              },
              fontWeight: "bold",
              boxShadow: "none",
              minWidth: "100px",
            }}
          >
            {t("buttons.save")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Folder Dialog */}
      <Dialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        maxWidth={false}
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "12px",
            padding: "10px",
            width: "500px",
            minHeight: "270px",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            fontWeight={600}
            textAlign="center"
            sx={{
              width: "100%",
              fontSize: { xs: "16px", sm: "18px", md: "18px" },
              color: "black",
            }}
          >
            {t("favorites.editFolder")}
          </Typography>
          <IconButton onClick={() => setOpenEdit(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            placeholder={t("CreateNewFolder.enterFolderName")}
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                height: "50px",
                "& fieldset": { borderColor: "#00C29B" },
                "&:hover fieldset": { borderColor: "#00C29B" },
                "&.Mui-focused fieldset": { borderColor: "#00C29B" },
              },
            }}
          />
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", gap: 2 }}>
          <Button
            onClick={() => setOpenEdit(false)}
            variant="outlined"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              borderColor: "red",
              color: "red",
              "&:hover": {
                boxShadow: "none",
              },
              boxShadow: "none",
              minWidth: "100px",
            }}
          >
            {t("buttons.cancel")}
          </Button>
          <Button
            onClick={handleSaveEdit}
            variant="contained"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              backgroundColor: "#00C29B",
              "&:hover": {
                boxShadow: "none",
              },
              fontWeight: "bold",
              boxShadow: "none",
              minWidth: "100px",
            }}
          >
            {t("buttons.save")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}

      <Dialog
        open={openDeleteConfirm}
        onClose={() => setOpenDeleteConfirm(false)}
        maxWidth={false} // sm, md, etc. ki restriction hata dega
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "12px",
            padding: "10px",
            width: "450px",
            minHeight: "270px",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            fontWeight={600}
            textAlign="center"
            sx={{
              width: "100%",
              fontSize: { xs: "16px", sm: "18px", md: "18px" },
              color: "black",
            }}
          >
            {t("favorites.deleteFolder")}
          </Typography>
          <IconButton onClick={() => setOpenDeleteConfirm(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Typography
            variant="body1"
            textAlign="center"
            sx={{ py: 2, fontWeight: "bold" }}
          >
            {t("favorites.confirmDelete")} "{folderToDelete?.folder_name}"?
          </Typography>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", gap: 2 }}>
          <Button
            onClick={() => setOpenDeleteConfirm(false)}
            variant="outlined"
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              borderColor: "#00C29B",
              color: "#00C29B",
              "&:hover": {
                boxShadow: "none",
              },
              boxShadow: "none",
              minWidth: "100px",
            }}
          >
            {t("buttons.cancel")}
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            disabled={deleteLoading}
            sx={{
              textTransform: "none",
              borderRadius: "8px",
              backgroundColor: "red",
              "&:hover": {
                // backgroundColor: "darkred",
                boxShadow: "none",
              },
              fontWeight: "bold",
              boxShadow: "none",
              minWidth: "100px",
            }}
          >
            {deleteLoading ? t("favorites.deleting") : t("favorites.delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default FavoritesPage;
