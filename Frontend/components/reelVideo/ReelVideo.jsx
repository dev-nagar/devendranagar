import React, { useEffect, useRef, useState } from "react";
import VideoControls from "../videoControls/VideoControls";
import { GoDotFill } from "react-icons/go";
import { BsStar, BsStarFill, BsStarHalf } from "react-icons/bs";
import {
  Box,
  Typography,
  Avatar,
  Stack,
  Button,
  IconButton,
  Tooltip,
  Skeleton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { useTranslation } from "react-i18next";

const ReelVideo = ({
  src,
  initialLikes,
  initialComments,
  initialShares,
  onPlay,
  onClick,
  onShare,
  onCart,
  onComment,
  onFavorite,
  toggleSettings,
  hideAndShowIcone,
  userLogin,
  reel,
}) => {
  //console.log("reelreelreelreel", reel);
  const {t}=useTranslation();
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikes);
  const [commentCount, setCommentCount] = useState(initialComments);
  const [shareCount, setShareCount] = useState(initialShares);
  const [showFacilities, setShowFacilities] = useState(false);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    videoRef.current.muted = !isMuted;
  };

  // useEffect(() => {
  //   videoRef.current.play();
  //   setIsPlaying(true);
  //   onPlay(videoRef.current);
  // }, []);

  //   useEffect(() => {
  //   const isMobile = window.innerWidth < 768;
  //   if (isMobile && videoRef.current.length) {
  //     videoRef.current.play();
  //     setIsPlaying(true);
  //     onPlay(videoRef.current);
  //   }
  // }, []);

  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile && videoRef.current) {
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          onPlay(videoRef.current);
        })
        .catch((error) => {
          console.error("Autoplay failed:", error);
        });
    }
  }, []);

  const handlePlay = () => {
    videoRef.current.play();
    setIsPlaying(true);
    onPlay(videoRef.current);
  };

  const handlePause = () => {
    videoRef.current.pause();
    setIsPlaying(false);
  };

  // const handleMouseEnter = () => {
  //   if (!isPlaying) {
  //     handlePlay();
  //   }
  // };
  const handleMouseEnter = () => {
    const isDesktop = window.innerWidth > 768; // Check if desktop view
    if (isDesktop && !isPlaying) {
      handlePlay();
    }
  };

  const handleMouseLeave = () => {
    const isDesktop = window.innerWidth > 768; // Check if desktop view
    if (isDesktop && isPlaying) {
      handlePause();
    }
  };

  // const handleMouseLeave = () => {
  //   if (isPlaying) {
  //     handlePause();
  //   }
  // };

  const handleVideoClick = () => {
    if (isPlaying) {
      handlePause();
    } else {
      handlePlay();
    }
    setIsPlaying(!isPlaying);
    if (onClick) onClick();
  };

  const handleLike = () => {
    //setLikeCount(likeCount + 1);
  };

  const handleComment = () => {
    //setCommentCount(commentCount + 1);
    if (onComment) onComment();
  };

  const handleShare = () => {
    // setShareCount(shareCount + 1);
    if (onShare) onShare();
  };
  const formatTime = (timeString) => {
    if (!timeString) return "";
    return timeString.split(":").slice(0, 2).join(":");
  };
  const renderStars = (rating) => {
    // return [...Array(5)].map((_, i) => {
    //   if (i + 1 <= Math.floor(rating)) {
    //     return <BsStarFill className="text-warning" key={i} />;
    //   } else if (i + 0.5 <= rating) {
    //     return <BsStarHalf className="text-warning" key={i} />;
    //   } else {
    //     return <BsStar className="text-warning" key={i} />;
    //   }
    // });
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
  const toggleFacilities = () => {
    setShowFacilities(!showFacilities);
  };

  // const handleRoute = () => {

  // }

  return (
    <Box
      className="reel-video"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        position: "relative",
        width: "100%",
        // minWidth: hideAndShowIcone ? "290px" : "200px",
        maxWidth: hideAndShowIcone ? "100%" : "100%",
        height: hideAndShowIcone
          ? window.innerWidth > 768
            ? "400px"
            : "500px"
          : { xs: "120px", sm: "300px", md: "300px" },
        overflow: "hidden",
        borderRadius: "10px",
        cursor: "pointer",
        maxHeight: hideAndShowIcone ? "600px" : "300px",
      }}
    >
      {hideAndShowIcone ? (
        <VideoControls
          likes={likeCount}
          comments={commentCount}
          shares={shareCount}
          onLike={handleLike}
          onComment={handleComment}
          onShare={handleShare}
          onCart={onCart}
          toggleMute={toggleMute}
          isMuted={isMuted}
          toggleSettings={toggleSettings}
          onFavorite={onFavorite}
          userLogin={userLogin}
          reelData={reel}
        />
      ) : (
        <></>
      )}

      {hideAndShowIcone ? (
        <>
          <Box
            sx={{
              position: "absolute",
              bottom: 16,
              left: 16,
              right: 16,
              zIndex: 1,
              color: "white",
              textAlign: "left",
              // width: "255px",
              width: { sm: "255px", xs: "255px", md: "190px", xl: "255px" },
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar
                src={reel?.profilePhoto || "/dummyImage.png"}
                sx={{ width: 48, height: 48, borderRadius: "10px" }}
              />
              <Box sx={{ marginLeft: "5px !important" }} onClick={onCart}>
                <Box
                  style={{
                    display: "flex",
                    alignItems: "center",
                    height: "15px",
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    sx={{
                      // lineHeight: "0px",
                      color: "white",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      width: {
                        xs: "160px",
                        sm: "85px",
                        md: "85px",
                        lg: "85px",
                      },
                      display: "inline-block",
                      fontSize: "13px",
                    }}
                  >
                    {reel?.title}
                  </Typography>
                  {reel?.opening_status === "open" ? (
                    <GoDotFill
                      style={{
                        color: "#3CB14F",
                        marginLeft: 4,
                        fontSize: "20px",
                        flexShrink: 0,
                      }}
                    />
                  ) : (
                    <GoDotFill
                      style={{
                        color: "#FF0004",
                        marginLeft: 4,
                        fontSize: "20px",
                        flexShrink: 0,
                      }}
                    />
                  )}
                </Box>
                {reel?.rating ? (
                  <>
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={0.4}
                      sx={{
                        fontSize: "12px",
                        height: "16px",
                        fontWeight: "600",
                      }}
                    >
                      <Typography variant="body2" sx={{ fontSize: "12px" }}>
                        {reel?.averageRating}
                      </Typography>
                      {renderStars(reel?.rating)}
                      <Typography variant="body2" sx={{ ml: 0.5 }}>
                        ({reel?.totalRating})
                      </Typography>
                    </Box>
                  </>
                ) : (
                  ""
                )}
                <Typography
                  variant="body2"
                  sx={{
                    lineHeight: 1.5,
                    fontSize: "12px",
                    lineHeight: "15px",
                    fontWeight: "600",
                  }}
                >
                  {reel?.subcategory}
                </Typography>
              </Box>
            </Stack>
            {reel?.description && (
              <Typography
                variant="body2"
                sx={{
                  mt: 0.4,
                  width: { sm: "260px", xs: "260px", md: "190px", xl: "260px" },
                  lineHeight: 1,
                  fontSize: "12px",
                  fontWeight: "600",
                }}
              >
                {reel?.description}
              </Typography>
            )}
            {reel?.facilities && reel?.facilities.length > 0 && (
              <Box sx={{ mt: 0 }}>
                {!showFacilities && (
                  <Button
                    onClick={toggleFacilities}
                    sx={{
                      color: "white",
                      textTransform: "none",
                      padding: 0,
                      minWidth: "auto",
                      textDecoration: "underline",
                      "&:hover": {
                        textDecoration: "underline",
                        backgroundColor: "transparent",
                      },
                      marginRight: "0px !important",
                      lineHeight: 0.75,
                      fontSize: "12px",
                    }}
                    startIcon={
                      <ExpandMoreIcon sx={{ marginRight: "0px !important" }} />
                    }
                  >
                    {t("categoryVideo.learnMore")}
                  </Button>
                )}
                {showFacilities && (
                  <>
                    <Box
                      sx={{
                        display: "flex",
                        gap: 0.5,
                        flexWrap: "wrap",
                        mt: 0.5,
                        mb: 0,
                        // width: "300px",
                      }}
                    >
                      {reel.facilities.map((facility) => (
                        <Tooltip
                          key={facility.id}
                          title={facility.name}
                          placement="top"
                          arrow
                          sx={{
                            "& .MuiTooltip-tooltip": {
                              backgroundColor: "#fff",
                              color: "black !important",
                              borderRadius: "4px",
                            },
                            "& .MuiTooltip-arrow": {
                              color: "white !important", // arrow color matches tooltip bg
                            },
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              // flexDirection: 'column',
                              justifyContent: "center",
                              alignItems: "center",
                              // width: 40,
                              background: "green",
                              borderRadius: "50px",
                              cursor: "pointer",
                              width: 40,
                              height: 40,
                            }}
                          >
                            <img
                              src={facility.icon}
                              alt={facility.name}
                              style={{
                                width: 25,
                                height: 25,
                                objectFit: "contain",
                                // background: "green",
                              }}
                            />
                          </Box>
                        </Tooltip>
                      ))}
                    </Box>
                    <Button
                      onClick={toggleFacilities}
                      sx={{
                        color: "white",
                        textTransform: "none",
                        padding: 0,
                        minWidth: "auto",
                        textDecoration: "underline",
                        "&:hover": {
                          textDecoration: "underline",
                          backgroundColor: "transparent",
                        },
                        marginRight: "0px !important",
                        lineHeight: 0.75,
                        fontSize: "12px",
                      }}
                      startIcon={
                        <ExpandLessIcon
                          sx={{ marginRight: "0px !important" }}
                        />
                      }
                    >
                     {t("categoryVideo.learnLess")}
                    </Button>
                  </>
                )}
              </Box>
            )}
          </Box>

          <Box
            sx={{
              position: "absolute",
              top: 3,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1,
              color: "black",
              textAlign: "center",
              width: "150px",
              background: "white",
              // display: "flex",
              // flexWrap: "wrap",
              // justifyContent: "center",
              padding: "3px",
              borderRadius: "5px",
            }}
          >
            <Typography sx={{ fontSize: "8px", lineHeight: "11px" }}>
              {reel?.address?.address1}
            </Typography>
            <Typography sx={{ fontSize: "8px", lineHeight: "11px" }}>
              📍{reel?.distance || ""}
            </Typography>
          </Box>
        </>
      ) : (
        <>
          <Box
            sx={{
              position: "absolute",
              top: 5,
              right: 19,
              transform: "translateX(30%)",
              zIndex: 1,
              color: "black",
              textAlign: "center",
              width: "30px",
              padding: "0px",
            }}
          >
            <img
              src="/assets/icons/reel-icon.png"
              alt="reel icon"
              style={{
                width: "100%",
                objectFit: "cover",
                height: "100%",
              }}
            />
          </Box>
        </>
      )}
      <video
        ref={videoRef}
        src={src}
        loop
        muted={isMuted}
        playsInline
        className="video"
        onClick={() => {
          handleVideoClick();
          onCart();
        }}
        // autoPlay
      ></video>
      <style jsx>{`
        .reel-video {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 10px;
          cursor: pointer;
          max-height: 400px;
        }
        .video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          aspect-ratio: 4 / 5;
          border-radius: 10px;
        }
        .text-warning {
          color: #ffd700;
          font-size: 14px;
        }
      `}</style>
    </Box>
  );
};

export default ReelVideo;
