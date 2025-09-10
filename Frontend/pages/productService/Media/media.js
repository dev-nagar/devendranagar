"use client"; // Mark this as a client component

import Link from "next/link";
import Head from "next/head";
import React, { useEffect, useRef, useState } from "react";
import Layout from "@/components/layout/Layout";
import ReelVideo from "@/components/reelVideo/ReelVideo";
import Popup from "reactjs-popup";
import { useRouter } from "next/router";

const Media = () => {
  const [reelsData, setReelsData] = useState([]);
  const currentPlayingVideo = useRef(null);
  const [isLanguageToggled, setIsLanguageToggled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/assets/data/reelsData.json");
        const data = await response.json();
        // Check if the expected structure exists
        if (Array.isArray(data)) {
          setReelsData(data);
        } else {
          console.error("Data is not in expected format:", data);
        }
      } catch (error) {
        console.error("Error fetching reels data:", error);
      }
    };

    fetchData();
  }, []);

  const handleOpen = (videoId) => {
    router.push({
      pathname: "/productDetail",
      // query: { selectedVideo: videoId },
    });
  };

  const handlePlay = (playerRef) => {
    // If there is a current playing video and it's not the one being clicked, pause it
    if (
      currentPlayingVideo.current &&
      currentPlayingVideo.current !== playerRef.current
    ) {
      currentPlayingVideo.current.getInternalPlayer().pause(); // Stop the previous video
    }
    currentPlayingVideo.current = playerRef.current; // Set the new playing video
  };

  return (
    <>
      <Head>
        <title>Reels</title>
      </Head>

      {/* <Layout> */}
      <section className="section mt-30">
        <div className="">
          <div className="row marginmedia">
            {reelsData.length > 0 &&
              reelsData.map((reel, index) => (
                <div
                  key={index}
                  className="col-lg-4 col-md-6"
                  style={{ paddingBottom: "26px" }}
                >
                  <div className="card-product">
                    <div className="card-image">
                      <ReelVideo
                        id={reel.id}
                        src={reel.src}
                        initialLikes={reel.likes}
                        initialComments={reel.comments}
                        initialShares={reel.shares}
                        onClick={handleOpen}
                        initialToggleMute={reel.toggleMute}
                        description={reel.description}
                        onPlay={handlePlay}
                      />
                      {/* <div className="rating-button-container">
                        <button className="rating-btn">
                          <img
                            src="/assets/icons/Group-rating.png"
                            alt="rating"
                          />
                          <p>{reel.description}</p>
                        </button>
                        <p>{reel.description}</p>
                      </div> */}
                    </div>
                  </div>
                </div>
              ))}
            <div></div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .popup-content {
          margin-top: 40px;
          margin-left: 233px;
          border-radius: 25px;
          border: 1px solid;
          width: 1042px;
          height: 609px;
          background: #fff;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px;
        }
        .popup-content h2 {
          margin-bottom: 20px;
        }
        .food-items {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          width: 100%;
          padding: 20px;
        }
        .food-item-card {
          display: flex;
          flex-direction: column;
          align-items: center;

          border-radius: 8px;
          padding: 10px;
          text-align: center;
        }
        .food-item-card img {
          width: 100%;
          height: 100%;
          border-radius: 8px;
          margin-bottom: 10px;
        }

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
        .rating-button-container {
          position: relative;
          bottom: 69px;
          left: 10px;
          display: flex;
          align-items: center;
        }
        .rating-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
        }
        .rating-btn img {
          height: auto;
          width: auto;
        }
        .rating-btn p {
          margin-left: 8px;
          color: #fff;
          font-size: 14px;
        }
      `}</style>

      {/* </Layout> */}
    </>
  );
};

export default Media;
