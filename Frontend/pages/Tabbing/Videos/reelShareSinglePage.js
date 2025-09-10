import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { getSingleReel } from "@/store/reelVideo/action";

// MUI + Icons
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import PersonIcon from "@mui/icons-material/Person";
import { Heart, ShoppingCart, ForwardIcon } from "lucide-react";
import { Avatar, Box, Container, Typography } from "@mui/material";
import Head from "next/head";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import UserFooter from "@/pages/footer/Footer";
import { useRouter, useSearchParams } from "next/navigation";


const ReelShareSinglePage = () => {
    const [singleReel, setSingleReel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const videoRef = useRef(null);
    const dispatch = useDispatch();
    const router = useRouter();
    const searchparam = useSearchParams();
    const queryStatus = searchparam.get("reel_id");

    useEffect(() => {
        const id = queryStatus;
        dispatch(
            getSingleReel({ id }, (response) => {
                setLoading(false);
                if (response?.statusCode === 200 && response?.status === true) {
                    setSingleReel(response.data[0]);
                }
            })
        );
    }, [dispatch]);

    const toggleMute = () => {
        setIsMuted(!isMuted);
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
        }
    };

    if (loading) return <p>Loading...</p>;
    if (!singleReel) return <p>No reel found.</p>;

    return (
        <>
            <Head>
                <title>Reels</title>
            </Head>
            <div className="all-main-container">
                <HeaderUser
                />
                <SidebarUser />

                <Container className="nagar"
                    fluid
                    sx={{
                        // marginLeft: "0 !important",
                        marginTop: "70px !important",
                        padding: "1.5rem !important",
                        // marginBottom: "1.5rem !important",
                    }}
                >
                    <Box
                        sx={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: "290px",
                            height:
                                (window.innerWidth > 768 ? "400px" : "500px"),
                            overflow: 'hidden',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            maxHeight: '600px',
                            display: "flex",
                            justifyContent: "center"
                        }}
                    >
                        {/* Video */}
                        <video
                            ref={videoRef}
                            src={singleReel.video_url}
                            autoPlay
                            loop
                            playsInline
                            muted={isMuted}
                            className="video"
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                zIndex: 1,
                            }}
                        />

                        {/* Top Company / Location */}
                        <Box
                            sx={{
                                position: "absolute",
                                top: 12,
                                left: "50%",
                                transform: "translateX(-50%)",
                                zIndex: 2,
                                background: "white",
                                borderRadius: "6px",
                                padding: "2px 8px",
                                color: "black",
                                textAlign: "center",
                            }}
                        >
                            <Typography sx={{ fontSize: "10px", lineHeight: "12px" }}>
                                {singleReel.company?.address}
                            </Typography>
                            {/* <Typography sx={{ fontSize: "10px", lineHeight: "12px" }}>
                                📍 {singleReel.subcategory}
                            </Typography> */}
                        </Box>

                        {/* Bottom Left Info */}
                        <Box
                            sx={{
                                position: "absolute",
                                bottom: 20,
                                left: 16,
                                zIndex: 2,
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                            }}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Avatar
                                    src={singleReel.company?.profilePhoto}
                                    sx={{ width: 40, height: 40, borderRadius: "10px" }}
                                />
                                <Box>
                                    <Typography
                                        variant="subtitle1"
                                        fontWeight="bold"
                                        sx={{
                                            color: "white",
                                            fontSize: "14px",
                                            textOverflow: "ellipsis",
                                            overflow: "hidden",
                                            whiteSpace: "nowrap",
                                            width: "120px",
                                        }}
                                    >
                                        {singleReel.company?.name}
                                    </Typography>
                                    <Typography sx={{ fontSize: "12px", color: "#ddd" }}>
                                        {singleReel.subcategory}
                                    </Typography>
                                </Box>
                            </Box>

                            <Typography sx={{ fontSize: "14px" }}>{singleReel.title}</Typography>
                        </Box>

                        {/* Right Side Controls */}
                        <Box
                            sx={{
                                position: "absolute",
                                right: 8,
                                top: "41px",
                                bottom: 100,
                                zIndex: 2,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: 0,
                            }}
                        >
                            {/* Cart */}
                            <button className="control-btn">
                                <ShoppingCart style={{ stroke: "#fff", fill: "#fff" }} />
                                <span className="fontcolor" style={{ opacity: 0 }}>Cart</span>
                            </button>

                            {/* Like */}
                            <button className="control-btn">
                                <Heart style={{ stroke: "#fff", fill: "#fff" }} />
                                <span className="fontcolor">{singleReel.likes}</span>
                            </button>

                            {/* Comment */}
                            <button className="control-btn">
                                <PersonIcon sx={{ fontSize: 35, color: "white" }} />
                                <span className="fontcolor">{singleReel.comments}</span>
                            </button>

                            {/* Share */}
                            <button className="control-btn">
                                <ForwardIcon style={{ stroke: "#fff", fill: "#fff" }} />
                                <span className="fontcolor">{singleReel.shares}</span>
                            </button>

                            {/* More */}
                            <button className="control-btn">
                                <MoreHorizIcon sx={{ fontSize: "35px", transform: "rotate(90deg)", color: "white" }} />
                            </button>

                            {/* Volume */}
                            <button className="control-btn" onClick={toggleMute}>
                                {isMuted ? (
                                    <VolumeOffIcon sx={{ color: "white", fontSize: "30px" }} />
                                ) : (
                                    <VolumeUpIcon sx={{ color: "white", fontSize: "30px" }} />
                                )}
                            </button>
                        </Box>

                        <style jsx>{`
        .control-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          margin-bottom: 8px;
        }
        .fontcolor {
          font-size: 12px;
          color: white;
          font-weight: 600;
        }
      `}</style>
                    </Box>
                </Container>
            </div>
            <div className="footer-sidebar-space">
                <UserFooter />
            </div>
        </>
    );
};

export default ReelShareSinglePage;
