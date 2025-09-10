"use client";

import React, { useEffect, useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import ReelVideo from "@/components/reelVideo/ReelVideo";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { reelShare } from "@/store/reelShare/action";
import {
  addReelReport,
  getCommentReelRequest,
  getReportReasonRequest,
  reelsCommentLike,
} from "@/store/commentReels/action";
import { getFavoritesRequest } from "@/store/favorites/action";
import { createFolderRequest } from "@/store/createfavorites/action";
import { folderSelectRequest } from "@/store/folderSelect/action";
import { postCommentRequest } from "../../../store/createComments/action";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  TextField,
  Avatar,
  Button,
  Box,
  Grid,
  Typography,
  InputAdornment,
  DialogActions,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  TextareaAutosize,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { CircularProgress } from "@mui/material";
//import { fetchfriendlist } from "@/store/friendlist/action";
import { Bold, Heart, MessageSquareWarning } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import ReelShareDialog from "./reelShareDialog";
import FavoriteDialog from "@/pages/commanView/favourite";

const reels = ({ reelsData, activeCategory }) => {
  const currentPlayingVideo = useRef(null);
  const [hideAndShowIcone, sethideAndShowIcone] = useState(true);
  const router = useRouter();
  const dispatch = useDispatch();
  const [openShare, setOpenShare] = useState(false);
  const [openComments, setOpenComments] = useState(false);
  const [openFavorite, setOpenFavorite] = useState(false);
  const [selectedReel, setSelectedReel] = useState(null);
  const [folderResponse, setFolderResponse] = useState();

  const [commentText, setCommentText] = useState("");
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [selectedReels, setSelectedReels] = useState([]);

  const [openSettings, setopenSettings] = useState(false);
  const [voiceLanguage, setVoiceLanguage] = useState("English");
  const [subtitles, setSubtitles] = useState("Off");
  const [userLogin, setUserLogin] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [imageErrors, setImageErrors] = useState({});

  const [reelShareLading, setReelShareLading] = useState(false);
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openReport, setOpenReport] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [otherReasonText, setOtherReasonText] = useState("");
  const [reportLoading, setReportLoading] = useState("");

  // const {
  //   friendlist,
  //   loading: friendlistLoading,
  //   error: friendlistError,
  // } = useSelector((state) => state.friendlist);
  // const { favoritesList, favoriteloading, favoriteerror } = useSelector(
  //   (state) => state.favoritesLike
  // );
  const { comments, commentsloading, commentserror } = useSelector(
    (state) => state.commentsReels
  );

  const { reportList = [], reportReasonsLoading = false } = useSelector(
    (state) => state.commentsReels || {}
  );

  const {
    loading: selectFolderLoading = false,
    error: selectFolderError = null,
  } = useSelector((state) => state.selectFolder || {});
  const [localComments, setLocalComments] = useState([]);
  // const filteredFriends = Array.isArray(friendlist?.data)
  //   ? friendlist.data.filter((friend) =>
  //     friend.username?.toLowerCase().includes(searchKeyword.toLowerCase())
  //   )
  //   : [];
  // const [openCreateFolderDialog, setOpenCreateFolderDialog] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [selectedFolderId, setSelectedFolderId] = useState("");
  const [videoData, setVideoData] = useState([]);

  // Fetch report reasons when the report dialog opens
  useEffect(() => {
    if (openReport) {
      dispatch(getReportReasonRequest());
    }
  }, [openReport, dispatch]);

  useEffect(() => {
    const fetchLanguages = async () => {
      setLoading(true);

      try {
        const response = await axios.get(
          "https://api.pealrstreet.com/api/v1/admin/languages-list/"
        );

        if (Array.isArray(response.data)) {
          setLanguages(response.data);
        } else if (response.data && Array.isArray(response.data.data)) {
          setLanguages(response.data.data);
        } else {
          toast.error("Unexpected response format");
        }
      } catch (error) {
        toast.error("Failed to fetch languages");
      } finally {
        setLoading(false);
      }
    };

    fetchLanguages();
  }, []);

  // const handleFriendClick = (friendId) => {
  //   setSelectedFriends((prevSelected) =>
  //     prevSelected.includes(friendId)
  //       ? prevSelected.filter((id) => id !== friendId)
  //       : [...prevSelected, friendId]
  //   );
  // };

  const handleReelClick = (reelId) => {
    setSelectedReels(
      (prevSelected) =>
        prevSelected.includes(reelId)
          ? prevSelected.filter((id) => id !== reelId) // remove if already selected
          : [...prevSelected, reelId] // add new reel
    );
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const authData = localStorage.getItem("Authuserdetails");
      const UserData = authData ? JSON.parse(authData) : null;
      setUserLogin(UserData !== null ? true : false);
    }
    if (!reelsData?.data?.reels) return;

    const transformReelData = (reelItem) => {
      const company = reelItem.company_data;
      const storeReels = company.store_reels;
      return {
        companyId: company?.id,
        storeID: company?.storeID,
        id: storeReels?.id || null,
        profilePhoto: company?.store_reels?.profilePhoto,
        title: company?.store_reels?.companyName,
        description: company?.store_reels?.title,
        subcategory: company?.store_reels?.subcategory,
        time: company?.end_time,
        rating: parseFloat(company?.average_rating) || 0,
        averageRating: company?.average_rating || 0,
        totalRating: company?.total_ratings || 0,
        distance: company?.distance_km ? `${company?.distance_km} km` : "0 km",
        video: storeReels?.video || "",
        thumbnail: storeReels?.thumbnail || "",
        likes: storeReels?.likes || 0,
        shares: storeReels?.shares || 0,
        comments: storeReels?.comments || 0,
        views: storeReels?.views || 0,
        profilePhoto: company?.profilePhoto || "",
        facilities: company?.facilities || [],
        address: company?.manual_address || {},
        opening_status: company?.opening_status,
        subcategorySlug: storeReels?.subcategorySlug || "",
        share_reel: storeReels?.share_reel || "",
        is_saved: storeReels?.is_saved || false,
      };
    };

    const formattedReels = reelsData?.data?.reels.map(transformReelData);
    setVideoData(formattedReels);
  }, [reelsData]);


  useEffect(() => {
    if (folderResponse?.status) {
      setVideoData((prev) =>
        prev.map((item) => {
          // Case 1: when saved_reel exists
          if (folderResponse?.data?.saved_reel?.reel === item.id) {
            return {
              ...item,
              is_saved: folderResponse?.is_saved,
              folder_id: folderResponse?.data?.saved_reel?.folder || null,
            };
          }

          // Case 2: when data is {}
          if (
            Object.keys(folderResponse?.data || {}).length === 0 &&
            folderResponse?.is_saved === false &&
            item.id === selectedReel
          ) {
            return {
              ...item,
              is_saved: false,
              folder_id: null,
            };
          }
          return item;
        })
      );
    }
  }, [folderResponse]);

  const handlePlay = (playerRef) => {
    if (
      currentPlayingVideo.current &&
      currentPlayingVideo.current !== playerRef.current
    ) {
      currentPlayingVideo.current.getInternalPlayer().pause();
    }
    currentPlayingVideo.current = playerRef.current;
  };

  const handleShareClick = (reel) => {
    setSelectedReel(reel);
    setOpenShare(true);
  };

  const handleCartClick = (reel) => {
    setSelectedReel(reel);
    const basePath =
      activeCategory.slug === "food_drink"
        ? "/ProductDetails/foodDrinkProductDetail"
        : "/ProductDetails";
    router.push(
      `${basePath}?companyId=${encodeURIComponent(
        reel.storeID
      )}&categorySlugs=${encodeURIComponent(
        activeCategory.slug
      )}&subCategoryslugs=${encodeURIComponent(reel?.subcategorySlug)}`
    );
  };

  const handleFavoriteClick = (reel) => {
    setOpenFavorite(true);
    setSelectedReel(reel?.id);
  };

  const handleSettingClick = () => {
    setopenSettings(true);
  };

  const handleClose = () => {
    setopenSettings(false);
  };

  const handleSubtitlesToggle = (event) => {
    setSubtitles(event.target.value);
  };

  const handleLanguageChange = (event) => {
    setVoiceLanguage(event.target.value);
  };

  useEffect(() => {
    if (openComments && selectedReel?.id) {
      dispatch(getCommentReelRequest(selectedReel.id));
    }
  }, [openComments, selectedReel, dispatch]);

  useEffect(() => {
    setLocalComments(comments);
  }, [comments]);

  const handleCommentClick = (reel) => {
    setSelectedReel(reel);
    setOpenComments(true);
  };

  const handleAddComment = () => {
    if (!selectedReel?.id) return;

    const payload = {
      reel_id: selectedReel.id,
      comment: commentText,
    };

    dispatch(
      postCommentRequest(payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message || "Comment posted!");
          setCommentText("");
          dispatch(getCommentReelRequest(selectedReel.id));
        }
        if (error) {
          console.error("Component error:", error);
          toast.error(error || "Failed to post comment");
        }
      })
    );
  };

  const reelsCommentLikeAndUnlike = (commentId) => {
    setLocalComments((prevComments) =>
      prevComments.map((comment) => {
        if (comment.id === commentId) {
          const updatedLike = !comment.is_like;
          return {
            ...comment,
            is_like: updatedLike,
            likes_count: comment.likes_count + (updatedLike ? 1 : -1),
          };
        }
        return comment;
      })
    );

    const payload = { comment_id: commentId };

    dispatch(
      reelsCommentLike(payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message || "Comment like!");
        } else if (error) {
          toast.error(error || "Failed to like/unlike");
        }
      })
    );
  };

  const handleReportClick = () => {
    setopenSettings(false);
    setOpenReport(true);
    setSelectedReason("");
    setOtherReasonText("");
  };

  const handleReasonChange = (event) => {
    const reason = event.target.value;
    setSelectedReason(reason);
  };

  const handleReportSubmit = () => {
    if (!selectedReason) {
      toast.error("Please select a reason for reporting");
      return;
    }

    if (
      reportList.find((r) => r.reasons === selectedReason)?.label === "Other" &&
      !otherReasonText.trim()
    ) {
      toast.error("Please specify details for the 'Other' reason");
      return;
    }

    const payload = {
      reel: selectedReel?.id,
      reason: selectedReason,
      other_reason: otherReasonText,
    };

    setReportLoading(true);
    dispatch(
      addReelReport(payload, (response, error) => {
        setReportLoading(false);
        if (
          response?.status === true &&
          (response?.statusCode === 200 || response?.statusCode === 201)
        ) {
          setOpenReport(false);
          Swal.fire({
            title:
              "<span style='font-size:16px;'>Thank you for your feedback</span>",
            icon: "success",
            confirmButtonColor: "#00C29B",
            confirmButtonText: "OK",
          }).then(() => {
            setSelectedReason("");
            setOtherReasonText("");
          });
        } else {
          toast.error(error?.message || error || "Failed to submit report");
        }
      })
    );
  };

  return (
    <>
      <div className="row">
        {videoData.length > 0 &&
          videoData.map((reel, index) => (
            <Box
              key={reel.companyId || index}
              sx={{
                height: "100%",
                pb: { xs: 1, md: 4 },
                width: {
                  xs: "100%",
                  sm: "50%",
                  md: "33.33%",
                  lg: "25%",
                  xl: "25%",
                },
              }}
              onClick={() => handleReelClick(reel.id)}
            >
              <div className="card-product">
                <div className="card-image">
                  <ReelVideo
                    id={reel.id}
                    src={reel.video}
                    initialLikes={reel.likes}
                    initialComments={reel.comments}
                    initialShares={reel.shares}
                    initialToggleMute={reel.toggleMute}
                    onPlay={handlePlay}
                    onShare={() => handleShareClick(reel)}
                    onCart={() => handleCartClick(reel)}
                    onComment={() => handleCommentClick(reel)}
                    onFavorite={() => handleFavoriteClick(reel)}
                    toggleSettings={() => handleSettingClick(reel)}
                    hideAndShowIcone={hideAndShowIcone}
                    userLogin={userLogin}
                    reel={reel}
                  />
                </div>
              </div>
            </Box>
          ))}
      </div>
      <Dialog
        open={openComments}
        onClose={() => setOpenComments(false)}
        fullWidth
        maxWidth="sm"
        className="comman-css-popoup"
      >
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
          Comments
          <IconButton onClick={() => setOpenComments(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {commentsloading ? (
            <Box textAlign="center" py={2}>
              <CircularProgress />
            </Box>
          ) : !commentsloading && comments.length === 0 ? (
            <Typography>No comments yet.</Typography>
          ) : (
            <List>
              {localComments.map((comment) => (
                <Box key={comment.id} mb={2}>
                  <ListItem alignItems="flex-start">
                    <ListItemAvatar>
                      <Avatar
                        src={comment.profile_image}
                        alt={comment.username}
                      />
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box display="flex" justifyContent="space-between">
                          <Typography
                            fontWeight="bold"
                            sx={{ minWidth: "100px" }}
                          >
                            {comment.username}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="textSecondary"
                            sx={{ width: "100%" }}
                          >
                            {comment.elapsed_time}
                          </Typography>
                          <Box display="flex" alignItems="center">
                            <IconButton
                              size="small"
                              onClick={() =>
                                reelsCommentLikeAndUnlike(comment.id)
                              }
                            >
                              <Heart
                                fontSize="small"
                                style={{
                                  fill: comment?.is_like ? "#ff0000" : "",
                                  color: comment?.is_like ? "#ff0000" : "",
                                }}
                              />
                            </IconButton>
                            <Typography variant="caption">
                              {comment.likes_count}
                            </Typography>
                          </Box>
                        </Box>
                      }
                      secondary={
                        <Typography variant="body2">
                          {comment.comment}
                        </Typography>
                      }
                    />
                  </ListItem>
                  {comment.replies && comment.replies.length > 0 && (
                    <List disablePadding sx={{ pl: 6 }}>
                      {comment.replies.map((reply) => (
                        <ListItem key={reply.id} alignItems="flex-start">
                          <ListItemAvatar>
                            <Avatar
                              src={reply.profile_image}
                              alt={reply.username}
                            />
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Box
                                display="flex"
                                justifyContent="space-between"
                              >
                                <Typography fontWeight="bold" variant="body2">
                                  {reply.username}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="textSecondary"
                                >
                                  {reply.elapsed_time}
                                </Typography>
                              </Box>
                            }
                            secondary={
                              <>
                                <Typography variant="body2">
                                  {reply.comment}
                                </Typography>
                                <Box
                                  display="flex"
                                  alignItems="center"
                                  mt={0.5}
                                >
                                  <IconButton size="small">
                                    <Heart fontSize="small" />
                                  </IconButton>
                                  <Typography variant="caption">
                                    {reply.likes_count}
                                  </Typography>
                                </Box>
                              </>
                            }
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                </Box>
              ))}
            </List>
          )}
        </DialogContent>
        <Box
          display="flex"
          alignItems="center"
          gap={1}
          p={2}
          borderTop="1px solid #eee"
        >
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            name="commentText"
          />
          <IconButton
            onClick={handleAddComment}
            disabled={!commentText.trim()}
            sx={{ color: "#00C29B" }}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Dialog>

      {/* Setting Dialog */}
      <Dialog
        open={openSettings}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        className="comman-css-popoup"
      >
        <DialogTitle>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6">Settings</Typography>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ py: 2 }}>
            <InputLabel
              id="subtitles-label"
              sx={{ fontSize: "16px !important" }}
            >
              Subtitles
            </InputLabel>
            <FormControl
              fullWidth
              sx={{
                marginTop: "0px !important",
                borderRadius: "10px !important",
              }}
            >
              <Select
                labelId="subtitles-label"
                value={subtitles}
                onChange={handleSubtitlesToggle}
                sx={{
                  borderRadius: "10px !important",
                  backgroundColor: "#fff",
                  height: "40px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#00C29B",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#00C29B",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#00C29B",
                  },
                }}
              >
                <MenuItem value="On">On</MenuItem>
                <MenuItem value="Off">Off</MenuItem>
              </Select>
            </FormControl>
            <InputLabel
              id="voice-language-label"
              sx={{ fontSize: "16px !important" }}
            >
              Voice
            </InputLabel>
            <FormControl
              fullWidth
              sx={{ marginTop: "0px !important", borderRadius: "10px" }}
            >
              {loading ? (
                <CircularProgress size={24} sx={{ color: "#00C29B" }} />
              ) : (
                <Select
                  labelId="voice-language-label"
                  value={voiceLanguage}
                  onChange={handleLanguageChange}
                  sx={{
                    borderRadius: "10px !important",
                    backgroundColor: "#fff",
                    height: "40px",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#00C29B",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#00C29B",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#00C29B",
                    },
                  }}
                >
                  {languages.map((language) => (
                    <MenuItem
                      key={language.id}
                      value={language.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <img
                        src={language.image}
                        alt={`Flag of ${language.name}`}
                        className="flag-icon"
                        style={{
                          width: "20px",
                          height: "12px",
                          objectFit: "contain",
                        }}
                      />
                      <span>{language.name}</span>
                    </MenuItem>
                  ))}
                </Select>
              )}
            </FormControl>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mt: 1,
                cursor: "pointer",
                color: "#FF6B6B",
                "&:hover": { textDecoration: "underline" },
              }}
              onClick={handleReportClick}
            >
              <MessageSquareWarning size={18} sx={{ fontWeight: "bold" }} />
              <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                Report
              </Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions style={{ padding: "20px", paddingTop: "0px" }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleClose}
            sx={{
              borderRadius: "4px",
              py: 1,
              textTransform: "none",
              fontWeight: "bold",
              background: "#00C29B",
            }}
            startIcon={
              selectFolderLoading ? (
                <CircularProgress
                  size={20}
                  sx={{ color: "#fff", opacity: 1 }}
                />
              ) : null
            }
          >
            Apply
          </Button>
        </DialogActions>
      </Dialog>

      {/* New Report Dialog */}
      {/* New Report Dialog */}
      <Dialog
        open={openReport}
        onClose={() => setOpenReport(false)}
        maxWidth="xs"
        fullWidth
        className="comman-css-popoup"
      >
        <DialogTitle>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={1}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Report
            </Typography>
            <IconButton onClick={() => setOpenReport(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ py: 2 }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: "bold", textAlign: "center" }}
            >
              Why are you reporting this ad?
            </Typography>
            <Typography variant="body2" sx={{ textAlign: "center" }}>
              Your report is anonymous. If someone is in immediate danger,
              contact emergency services immediately.
            </Typography>
            {reportReasonsLoading ? (
              <Box textAlign="center" py={2}>
                <CircularProgress size={24} sx={{ color: "#00C29B" }} />
              </Box>
            ) : reportList.length === 0 ? (
              <Typography>No report reasons available.</Typography>
            ) : (
              <FormControl component="fieldset">
                <RadioGroup
                  value={selectedReason}
                  onChange={handleReasonChange}
                  name="report-reason"
                >
                  {reportList.map((reason) => (
                    <Box key={reason.reasons}>
                      <FormControlLabel
                        value={reason.reasons}
                        control={
                          <Radio
                            sx={{
                              color: "#00C29B",
                              "&.Mui-checked": {
                                color: "#00C29B",
                              },
                            }}
                          />
                        }
                        label={reason.label}
                        sx={{
                          "& .MuiFormControlLabel-label": { fontSize: "14px" },
                        }}
                      />

                      {/* Show textarea only when "Other" is selected */}
                      {reason.label === "Other" &&
                        selectedReason === reason.reasons && (
                          <TextareaAutosize
                            minRows={3}
                            placeholder="Please specify..."
                            value={otherReasonText}
                            onChange={(e) => setOtherReasonText(e.target.value)}
                            style={{
                              width: "100%",
                              marginTop: "8px",
                              padding: "10px",
                              fontSize: "14px",
                              borderRadius: "8px",
                              border: "1px solid #ccc",
                              outlineColor: "#00C29B",
                              resize: "vertical",
                            }}
                          />
                        )}
                    </Box>
                  ))}
                </RadioGroup>
              </FormControl>
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ borderTop: "1px solid #dbdbdb", p: 2 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleReportSubmit}
            disabled={reportLoading}
            sx={{
              borderRadius: "8px",
              background: "#00C29B !important",
              fontWeight: "bold",
              textTransform: "none",
            }}
          >
            {reportLoading ? (
              <CircularProgress size={22} sx={{ color: "#fff" }} />
            ) : (
              "Submit"
            )}
          </Button>
        </DialogActions>
      </Dialog>
      <FavoriteDialog
        openFavorite={openFavorite}
        handleCloseFavorite={() => setOpenFavorite(false)}
        type="reel"
        selectedReel={selectedReel}
        setFolderResponse={setFolderResponse}
      />
      <ReelShareDialog
        open={openShare}
        onClose={() => setOpenShare(false)}
        selectedReels={selectedReels}
        reelData={selectedReel}
        setSelectedReels={setSelectedReels}
        type="reel"
      />
    </>
  );
};

export default reels;
