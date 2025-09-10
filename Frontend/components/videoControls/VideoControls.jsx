import React, { useState } from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ShareIcon from "@mui/icons-material/Share";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import PersonIcon from "@mui/icons-material/Person";
import { Heart, ShoppingCart, ForwardIcon } from "lucide-react";
const VideoControls = ({
  likes,
  comments,
  shares,
  onLike,
  onComment,
  onShare,
  toggleMute,
  isMuted,
  description,
  toggleSettings,
  onCart,
  onFavorite,
  userLogin,
  reelData,
}) => {
  return (
    <div className="video-controls">
      <button className="control-btn" onClick={onCart}>
        <ShoppingCart
          style={{
            stroke: "#ffffff",
            fill: "#ffffff",
          }}
        />
        <span className="fontcolor" style={{ opacity: 0 }}>
          Reservar
        </span>
      </button>
      {userLogin && (
        <>
          <button className="control-btn" onClick={onFavorite}>
            <Heart
              style={{
                stroke: reelData?.is_saved ? "red" : "#ffffff",
                fill: reelData?.is_saved ? "red" : "#ffffff",
              }}
            />
            <span className="fontcolor">{likes}</span>
          </button>
          <button className="control-btn" onClick={onComment}>
            <PersonIcon
              sx={{
                fontSize: { xs: 35, md: 35 },
                color: "#ffffff",
              }}
            />
            <span className="fontcolor">{comments}</span>
          </button>
          <button className="control-btn" onClick={onShare}>
            <ForwardIcon
              style={{
                stroke: "#ffffff",
                fill: "#ffffff",
              }}
            />
            <span className="fontcolor">{shares}</span>
          </button>
          <button className="control-btn color-white" onClick={toggleSettings}>
            <MoreHorizIcon
              sx={{ fontSize: "35px", transform: "rotate(90deg)" }}
            />
          </button>
        </>
      )}

      <button className="control-btn" onClick={toggleMute}>
        {isMuted ? (
          <VolumeOffIcon sx={{ color: "white", fontSize: "30px" }} />
        ) : (
          <VolumeUpIcon sx={{ color: "white", fontSize: "30px" }} />
        )}
      </button>
      <style jsx>{`
        .rating-btn img {
          width: 100%;
          height: 100%;
        }
        .rating-btn {
          background: none;
          border: none;
          position: absolute;
          top: 86%;
          left: -325px;
          transform: translateY(-50%);
        }
        .likback {
          background: none;
          border: none;
        }
        .mrtop {
          border-radius: 10px;
          background: black;
        }
        .contcent {
          margin-left: 1px;
        }
        .mictop {
          margin-top: 30px;
        }
        .grop-rating {
          padding-right: 157px;
          padding-top: 207px;
        }
        .video-controls {
          z-index: 1;
          position: absolute;
          top: 50%;
          right: 10%;
          transform: translate(50%, -40%);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .control-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .control-btn img {
          width: 30px;
          height: 30px;
        }
        .fontcolor {
          font-size: 12px;
          color: white;
          font-weight: 600;
        }
        @media (max-width: 768px) {
          .video-controls {
            bottom: 25%;
            right: 0%;
            transform: translate(0%, -30%);
            gap: 4px;
          }
        }
      `}</style>
    </div>
  );
};

export default VideoControls;
