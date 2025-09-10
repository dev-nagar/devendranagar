import React, { useRef, useState } from "react";
import Head from "next/head";
import { RiTimerLine } from "react-icons/ri";
import { GoDotFill } from "react-icons/go";
import { PiBag } from "react-icons/pi";
import { PiBicycleThin } from "react-icons/pi";
import { IoInformationCircleOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import { IoAddCircleOutline } from "react-icons/io5";
import { CiCircleChevUp } from "react-icons/ci";
import { CiCircleChevDown } from "react-icons/ci";
import { GoMute } from "react-icons/go";
import { GoUnmute } from "react-icons/go";
import { FaPlay } from "react-icons/fa"; // Import the Play icon
import { FaPause } from "react-icons/fa"; // Import the Pause icon

const DeliveryDetail = () => {
  const videoRef = useRef(null); // Reference to the video element
  const progressRef = useRef(null); // Reference to the progress bar
  const [isMuted, setIsMuted] = useState(true); // State for mute/unmute
  const [progress, setProgress] = useState(0); // State for video progress
  const [isPlaying, setIsPlaying] = useState(true); // State to track if the video is playing
  const [showPauseIcon, setShowPauseIcon] = useState(false); // State for pause icon visibility

  // Function to handle mute/unmute
  const toggleMute = () => {
    const video = videoRef.current;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  // Function to handle updating the progress bar as the video plays
  const handleProgress = () => {
    const video = videoRef.current;
    const percentage = (video.currentTime / video.duration) * 100;
    setProgress(percentage);
  };

  // Function to handle user interaction with the progress bar
  const handleProgressClick = (e) => {
    const video = videoRef.current;
    const rect = progressRef.current.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    const newTime = clickPosition * video.duration;
    video.currentTime = newTime;
  };

  // Function to handle video play/pause on click
  const handleVideoClick = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setIsPlaying(true); // Update state to show video is playing
      setShowPauseIcon(false); // Hide pause icon
    } else {
      video.pause();
      setIsPlaying(false); // Update state to show video is paused
      setShowPauseIcon(true); // Show pause icon
    }
  };
  const initialRating = 3.5;
  return (
    <>
      <div className="delivery-main-container">
        {/* Video part */}
        <div className="reel-video">
          <video
            ref={videoRef}
            src="/assets/videos/reelvideo_data.mp4"
            type="video/mp4"
            autoPlay
            muted={isMuted}
            onTimeUpdate={handleProgress}
            onClick={handleVideoClick} // Added click handler
            className="custom-video"
          >
            Your browser does not support the video tag.
          </video>

          {/* Display Play Icon if video is paused */}
          {!isPlaying && (
            <div className="play-icon-container" onClick={handleVideoClick}>
              <FaPlay className="play-icon" />
            </div>
          )}

          {/* Display Pause Icon if video is paused */}
          {showPauseIcon && (
            <div className="pause-icon-container" onClick={handleVideoClick}>
              <FaPause className="pause-icon" />
            </div>
          )}

          <button onClick={toggleMute} className="mute-button">
            {isMuted ? < GoMute className="mute-button-icon" /> : <GoUnmute className="mute-button-icon" />}
          </button>

          <div
            className="progress-bar-container"
            onClick={handleProgressClick}
            ref={progressRef} // Added reference for progress bar
          >
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }} // Corrected the syntax for dynamic width
            ></div>
          </div>

          <div className="reel-video-heading">
            <div className="reel-video-heading-logo">Fresco Night</div>
            <h3 className="color-white">Fresco Night</h3>
            <img src="/images/head-logo.png" alt="Logo" />
          </div>

          <div className="video-up-down-logo">
            <CiCircleChevUp />
            <CiCircleChevDown />
          </div>
        </div>

        {/* Video details... */}
        <div className="reel-detail">
          {/* image-part */}
          <div className="reel-detail-1">
            <img src="/images/food image.png" className="detail-image" alt="Food" />
            <div className="detail-logo-1">
              <div className="detail-logo-2">Fresco Night</div>
            </div>
          </div>

          {/* Major-detail section... */}
          <div className="reel-detail-2">
            <div>
              <h4 className="reel-detail-2-heading">Fresco Night</h4>
              <div className="delivery-detail">
                <div className="rate">
                  {Array.from({ length: 5 }, (_, i) => {
                    if (i < Math.floor(initialRating)) {
                      return <span key={i} className="full-star">★</span>; // Full star
                    } else if (i === Math.floor(initialRating) && initialRating % 1 >= 0.5) {
                      return <span key={i} className="half-star">★</span>; // Half star
                    } else {
                      return <span key={i} className="empty-star">★</span>; // Empty star
                    }
                  })}
                </div>
                <p>comments</p>
                <h5>TAKE AWAY</h5>
                <h5>DELIVERY</h5>
                <h5>RESERVATION TABLE</h5>
              </div>
            </div>

            <div className="reel-detail-2-2">
              <div className="delivery-detail">
                <p>
                  <RiTimerLine className="delivery-detail-logo" />
                  Delivery in 20-35min
                </p>
                <p>
                  <GoDotFill className="delivery-detail-logo" />
                  <PiBag className="delivery-detail-logo" />
                  Min 40,00 &euro;
                </p>
                <p>
                  <GoDotFill className="delivery-detail-logo" />
                  <PiBicycleThin className="delivery-detail-logo" />
                  &nbsp; Free
                </p>
                <p>
                  <IoInformationCircleOutline className="delivery-detail-logo" />
                  Service Charge 1,99 &euro;
                </p>
              </div>
            </div>

            <div>
              <div className="delivery-detail">

                <div className="delivery-detail-btns">
                  <IoSearchOutline size={25} />
                  <button>Product & Service</button>
                  <button>Media</button>
                  <button>Events</button>
                  <button>Reviews</button>
                  <button>About us</button>
                </div>
              </div>
            </div>
          </div>

          <div className="reel-detail-3">
            <h3 className="btns-heading">Popular</h3>

            <div className="btns-details">
              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>

              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>
              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>

              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>
              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">00,00 &euro;</p>
              </div>
              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>
              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>  <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>
              <div className="btns-details-1">
                <div className="btns-details-1-text">
                  <h5>Confit du Canard</h5>
                  <p>riz rouge au poulet et ses legumas</p>
                </div>
                <div className="btns-details-1-icon">
                  <IoAddCircleOutline />
                </div>
                <p className="btns-details-1-price-tag">15,00 &euro;</p>
              </div>
              <div className="div-allignment"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeliveryDetail;
