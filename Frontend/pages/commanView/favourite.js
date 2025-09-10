"use client";

import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Typography,
    Grid,
    Box,
    Button,
    TextField,
    CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { createFolderRequest } from "@/store/createfavorites/action";
import { folderSelectRequest } from "@/store/folderSelect/action";
import { getFavoritesRequest } from "@/store/favorites/action";
import { useTranslation } from "react-i18next";

const FavoriteDialog = ({
    openFavorite,
    handleCloseFavorite,
    selectedReel,
    type,
    setFolderResponse
}) => {

    const dispatch = useDispatch();
    const { favoritesList, favoriteloading, favoriteerror } = useSelector(
        (state) => state.favoritesLike
    );
    // Local states
    const [openCreateFolderDialog, setOpenCreateFolderDialog] = useState(false);
    const [newFolderName, setNewFolderName] = useState("");
    const [selectedFolderId, setSelectedFolderId] = useState([]);
    const [imageErrors, setImageErrors] = useState({});
    const [loading, setLoading] = useState();
    const [createLoading, setCreateLoading] = useState(false);
    const { t } = useTranslation();
    // Selectors for loading/error states
    const { loading: selectFolderLoading = false } = useSelector(
        (state) => state.selectFolder || {}
    );

    // Folder click
    const handleFolderClick = (folderId) => {
        setSelectedFolderId([folderId]);
    };

    const fetchData = () => {
        dispatch(getFavoritesRequest());
    };

    useEffect(() => {
        fetchData();
    }, [dispatch]);

    // Apply button (Select Folder API)
    const handleSelectFolder = () => {
        if (!selectedFolderId?.length) return;
        setLoading(true);

        let payload = {
            folder_id: selectedFolderId[0],
        };

        if (type === "product" && selectedReel) {
            payload.product_id = selectedReel;
        } else if (type === "reel" && selectedReel) {
            payload.reel_id = selectedReel;
        } else if (type === "establishment" && selectedReel) {
            payload.establishment_id = selectedReel;
        }
        //console.log("hhhhhhhhhhh", payload);
        dispatch(
            folderSelectRequest(payload, (response, error) => {
                setLoading(false);
                if (response?.status === true && response?.statusCode === 200) {
                    toast.success(response.message);
                    handleCloseFavorite();
                    setSelectedFolderId([]);
                    setFolderResponse(response);
                    fetchData();
                } else {
                    console.error("Error in component:", error);
                    toast.error(response?.message || "Operation failed");
                }
            })
        );
    };

    // Create Folder API
    const handleCreateFolder = () => {
        const payload = { name: newFolderName };
        setCreateLoading(true)
        dispatch(
            createFolderRequest(payload, (response, error) => {
                setCreateLoading(false);
                if (response?.status === true && response?.statusCode === 201) {
                    toast.success(response.message);
                    setNewFolderName("");
                    setOpenCreateFolderDialog(false);
                    fetchData();
                } else {
                    console.error("Error in component:", error);
                    toast.error(response?.message || "Operation failed");
                }
            })
        );
    };

    return (
        <>
            {/* Favorites Dialog */}
            <Dialog
                open={openFavorite}
                onClose={handleCloseFavorite}
                fullWidth
                maxWidth="sm"
                className="comman-css-popoup"
                PaperProps={{
                    sx: {
                        width: "100%",
                        maxWidth: { xs: "90%", sm: "600px" },
                        margin: { xs: "10px" },
                    },
                }}
            >
                <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Typography variant="h6" fontWeight="bold">
                            {t("favorites.title")}
                        </Typography>
                        <Box>
                            <IconButton onClick={() => setOpenCreateFolderDialog(true)}>
                                <AddIcon />
                            </IconButton>
                            <IconButton onClick={handleCloseFavorite}>
                                <CloseIcon />
                            </IconButton>
                        </Box>
                    </Box>
                </DialogTitle>

                <DialogContent className="favorite-header-popoup">
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        {favoritesList.map((item) => (
                            <Grid item xs={6} sm={6} key={item.folder_id}>
                                <Box
                                    sx={{
                                        position: "relative",
                                        borderRadius: "10px",
                                        overflow: "hidden",
                                        cursor: "pointer",
                                        boxShadow: selectedFolderId.includes(item.folder_id)
                                            ? "0 0 0 2px #00C29B"
                                            : "none",
                                    }}
                                    onClick={() => handleFolderClick(item.folder_id)}
                                >
                                    {item.folder_image && !imageErrors[item.folder_id] ? (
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
                                                background: "#b0b0b0",
                                                borderRadius: "10px",
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                            }}
                                        >
                                            <Heart className="heart-images-header-popoup" />
                                        </Box>
                                    )}
                                    {selectedFolderId.includes(item.folder_id) && (
                                        <CheckCircleIcon
                                            sx={{
                                                position: "absolute",
                                                top: 8,
                                                right: 8,
                                                color: "#00C29B",
                                                backgroundColor: "white",
                                                borderRadius: "50%",
                                                fontSize: 24,
                                            }}
                                        />
                                    )}
                                </Box>
                                <Box className="gap-1 justify-content-center mt-2 show-name-and-count">
                                    <Typography className="show-name-folder" variant="h6" fontWeight="bold">
                                        {item.folder_name}
                                    </Typography>
                                    <Typography className="show-count-folder" variant="body2">
                                        {item.reels && item.reels.length > 0
                                            ? item.reels[0].likes_count
                                            : 0}{" "}
                                        {t("favorites.favoriteButton")}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </DialogContent>

                <DialogActions sx={{ borderTop: "1px solid #dbdbdb", p: 2 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        sx={{
                            borderRadius: "4px",
                            textTransform: "none",
                            fontWeight: "bold",
                            py: 1,
                            background: "#00C29B",
                            "&:disabled": {
                                background: "#cccccc",
                                color: "#666666",
                            },
                        }}
                        onClick={handleSelectFolder}
                        disabled={!selectedFolderId?.length || selectFolderLoading}
                        startIcon={
                            selectFolderLoading ? (
                                <CircularProgress size={20} sx={{ color: "#fff", opacity: 1 }} />
                            ) : null
                        }
                    >
                        {loading ? (
                            <CircularProgress size={24} sx={{ color: "#fff" }} />
                        ) : (
                            t("buttons.apply")
                        )}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Create Folder Dialog */}
            <Dialog
                open={openCreateFolderDialog}
                onClose={() => setOpenCreateFolderDialog(false)}
                fullWidth
                maxWidth="xs"
                className="comman-css-popoup"
            >
                <DialogTitle
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    {t("CreateNewFolder.title")}
                    <IconButton onClick={() => setOpenCreateFolderDialog(false)}>
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                    <TextField
                        sx={{ width: "100%", height: "50px", mx: "auto", mt: 1 }}
                        placeholder={t("CreateNewFolder.enterFolderName")}
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        variant="outlined"
                        size="small"
                        name="newFolderName"
                    />
                </DialogContent>
                <DialogActions sx={{ justifyContent: "flex-end", mt: 1, mb: 1 }}>
                    <Button
                        onClick={() => setOpenCreateFolderDialog(false)}
                        variant="outlined"
                        sx={{
                            color: "#fff",
                            backgroundColor: "red",
                            borderColor: "red",
                            "&:hover": { backgroundColor: "red", borderColor: "red" },
                            width: "100%",
                            borderRadius: "10px",
                        }}
                    >
                        {t("filter.cancel")}
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        sx={{
                            backgroundColor: "#00C29B !important",
                            textTransform: "none",
                            minWidth: "100px",
                            color: "#fff !important",
                            "&:hover": { backgroundColor: "#00C29B" },
                            width: "100%",
                            borderRadius: "10px",
                        }}
                        onClick={handleCreateFolder}
                        disabled={!newFolderName}
                    >
                        {createLoading ? (
                            <CircularProgress size={24} sx={{ color: "#fff" }} />
                        ) : (
                            t("CreateNewFolder.create")
                        )}

                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default FavoriteDialog;
