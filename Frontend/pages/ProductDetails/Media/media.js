"use client"; // Mark this as a client component

import Link from "next/link";
import Head from "next/head";
import React, { useEffect, useRef, useState } from "react";
import Layout from "@/components/layout/Layout";
import ReelVideo from "@/components/reelVideo/ReelVideo";
import Popup from "reactjs-popup";
import { useRouter } from "next/router";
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
  useMediaQuery,
  Box
} from "@mui/material";

const Media = ({ reelsData = [], loading = false }) => {
  console.log("reelsDatareelsData", reelsData);

  const currentPlayingVideo = useRef(null);
  const [hideAndShowIcone, sethideAndShowIcone] = useState(false);
  // const isSmallScreen = useMediaQuery("(max-width: 800px)");
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
      onPlay(videoRef.current);
    }
    setIsPlaying(!isPlaying);
  };

  const handlePlay = (playerRef) => {
    if (
      currentPlayingVideo.current &&
      currentPlayingVideo.current !== playerRef.current
    ) {
      currentPlayingVideo.current.getInternalPlayer().pause();
    }
    currentPlayingVideo.current = playerRef.current;
  };

  return (
    <>
      <div className="row  media-product-details">
        {reelsData?.length > 0 &&
          reelsData?.map((item, index) => (
            <div
              key={index}
              className="col-lg-3 col-md-4 col-sm-6 video-details"
            >
              {item?.media_type === "image" && (
               <Box
               sx={{
                 width: "100%",
                 height: { xs: "120px", sm: "300px", md: "300px" }, // responsive height
                 overflow: "hidden",
                 borderRadius: "10px",
               }}
             >
               <img
                 src={item?.image}
                 alt={item?.title || "media image"}
                 style={{
                   width: "100%",
                   height: "100%",
                   borderRadius: "10px",
                   objectFit: "cover", // image ko box ke andar properly fit karega
                   display: "block",
                 }}
               />
             </Box>
              )}
              {item?.media_type === "reel" &&
                item?.company_data?.store_reels?.video && (
                  <ReelVideo
                    id={item?.company_data?.store_reels?.id}
                    src={item?.company_data?.store_reels?.video}
                    initialLikes={item?.company_data?.store_reels?.likes}
                    initialComments={item?.company_data?.store_reels?.comments}
                    initialShares={item?.company_data?.store_reels?.shares}
                    initialToggleMute={false}
                    description={item?.company_data?.store_reels?.title}
                    onPlay={handlePlay}
                    hideAndShowIcone={hideAndShowIcone}
                  />
                )}
            </div>
          ))}
      </div>
      <style jsx>{`
        .card-product {
          width: 100%;
          height: 100%;
          padding: 0px;
          border: 0px;
          margin-bottom: 0px;
        }
        .card-product .card-image {
          display: inline-block;
          width: 100%;
          height: inherit;
          margin-bottom: 0px;
          text-align: center;
        }
        .quantity-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 10px 0;
        }
      `}</style>
    </>
  );
};

export default Media;
