import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Typography,
    IconButton,
    TextField,
    InputAdornment,
    Grid,
    Avatar,
    Button,
    CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useDispatch, useSelector } from "react-redux";
import { fetchfriendlist } from "@/store/friendlist/action";
import { reelShare, shareProductStoreImage } from "@/store/reelShare/action";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const ReelShareDialog = ({
    open,
    onClose,
    selectedReels,
    setSelectedReels,
    reelData,
    type
}) => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const [searchKeyword, setSearchKeyword] = useState("");
    const [selectedFriends, setSelectedFriends] = useState([]);
    const [reelShareLading, setReelShareLading] = useState(false);

    // Redux store
    const { friendlist, loading: friendlistLoading } = useSelector(
        (state) => state.friendlist
    );

    // Fetch friends on mount
    useEffect(() => {
        // if (open) {
        dispatch(fetchfriendlist());
        // }
    }, [dispatch]);

    // Filtered list
    const filteredFriends = Array.isArray(friendlist?.data)
        ? friendlist.data.filter((friend) =>
            friend.username?.toLowerCase().includes(searchKeyword.toLowerCase())
        )
        : [];

    // Select/unselect friends
    const handleFriendClick = (friendId) => {
        setSelectedFriends((prev) =>
            prev.includes(friendId)
                ? prev.filter((id) => id !== friendId)
                : [...prev, friendId]
        );
    };

    // Share handler
    const handleShare = () => {
        if (selectedFriends.length === 0) {
            toast.error(t("categoryVideo.shareFriend"));
            return;
        }
        setReelShareLading(true);
        const payload = {
            receiver_user_ids: selectedFriends,
        };
        if (type === "reel") {
            payload.reel_id = Array.isArray(selectedReels)
                ? selectedReels[0]
                : selectedReels;
            payload.share_method = "direct";
            dispatch(
                reelShare(payload, (response, error) => {
                    setReelShareLading(false);
                    if (response?.status && response?.statusCode === 200) {
                        toast.success(response.message);
                    } else {
                        toast.error(response?.message || "Operation failed");
                    }
                    setSelectedFriends([]);
                    setSelectedReels([]);
                    onClose();
                })
            );
        } else if (
            type === "product" ||
            type === "establishment" ||
            type === "image" ||
            type === "users"
        ) {
            if (type === "product") {
                payload.product_id = selectedReels;
            } else if (type === "establishment") {
                payload.store_id = selectedReels;
            } else if (type === "image") {
                payload.image_id = selectedReels;
            } else if (type === "users") {
                payload.user_id = reelData?.user_id;
            }
            console.log("propayloadpayload", payload);
            dispatch(
                shareProductStoreImage(payload, (response, error) => {
                    console.log("rrrrrrrrrrrrr", response);
                    setReelShareLading(false);
                    if (response?.status && response?.statusCode === 200) {
                        toast.success(response.message);
                    } else {
                        toast.error(response?.message || "Operation failed");
                    }
                    setSelectedFriends([]);
                    setSelectedReels([]);
                    onClose();
                })
            );
        } else {
            setReelShareLading(false);
            toast.error("Invalid share type");
        }
    };

    // Copy URL handler
    const handleUrlCopy = () => {
        const url = reelData?.share_reel || window.location.href;
        if (!url) {
            toast.error(t("categoryVideo.noUrlAvailable"));
            onClose(false);
            return;
        }
        navigator.clipboard
            .writeText(url)
            .then(() => {
                toast.success(t("categoryVideo.reelUrlCopy"));
                onClose(false);
            })
            .catch(() => {
                toast.error(t("categoryVideo.failedtoCopy"));
                onClose(false);
            });
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            className="comman-css-popoup"
        >
            <DialogTitle sx={{ borderBottom: "1px solid #dbdbdb", py: 2 }}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Typography variant="h6" fontWeight="bold">
                        {t("categoryVideo.share")}
                    </Typography>
                    <IconButton onClick={onClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <TextField
                    fullWidth
                    placeholder={t("profile.LoyaltySearch")}
                    variant="outlined"
                    size="small"
                    sx={{
                        mt: 2, "& .MuiOutlinedInput-root": {
                            height: '40px',
                            borderRadius: '10px',
                        }
                    }}
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                />
            </DialogTitle>

            <DialogContent sx={{ p: 0 }}>
                <Box
                    sx={{
                        height: "400px",
                        overflowY: "auto",
                        "&::-webkit-scrollbar": { width: "0.4em" },
                        "&::-webkit-scrollbar-thumb": {
                            backgroundColor: "rgba(0,0,0,.1)",
                            borderRadius: "4px",
                        },
                    }}
                >
                    <Grid container spacing={2} sx={{ p: 2 }}>
                        {friendlistLoading ? (
                            <Typography>Loading...</Typography>
                        ) : filteredFriends.length > 0 ? (
                            filteredFriends.map((friend) => (
                                <Grid item xs={4} key={friend.id}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            cursor: "pointer",
                                            position: "relative",
                                            "&:hover": { opacity: 0.8 },
                                        }}
                                        onClick={() => handleFriendClick(friend.id)}
                                    >
                                        <Avatar
                                            src={friend.profileImage || "/images/default-avatar.png"}
                                            sx={{
                                                width: 80,
                                                height: 80,
                                                mb: 1,
                                                border: selectedFriends.includes(friend.id)
                                                    ? "2px solid #00C29B"
                                                    : "none",
                                            }}
                                        />
                                        <Typography>{friend.username || "Unknown"}</Typography>
                                        {selectedFriends.includes(friend.id) && (
                                            <CheckCircleIcon
                                                sx={{
                                                    color: "#00C29B",
                                                    position: "absolute",
                                                    top: "70%",
                                                    left: "60%",
                                                    transform: "translate(-50%, -50%)",
                                                    fontSize: 24,
                                                }}
                                            />
                                        )}
                                    </Box>
                                </Grid>
                            ))
                        ) : (
                            <Typography>{t("categoryVideo.noUserNamefound")}</Typography>
                        )}
                    </Grid>
                </Box>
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
                        background: "#bdbdbd",
                        boxShadow: "none",
                    }}
                    onClick={handleUrlCopy}
                >
                    {t("categoryVideo.copyLink")}
                </Button>
                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        borderRadius: "4px",
                        textTransform: "none",
                        fontWeight: "bold",
                        py: 1,
                        background: "#00C29B !important",
                    }}
                    onClick={handleShare}
                    disabled={reelShareLading}
                >
                    {reelShareLading ? (
                        <CircularProgress size={24} sx={{ color: "#fff" }} />
                    ) : (
                        t("categoryVideo.share")
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ReelShareDialog;
