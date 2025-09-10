import React, { useRef, useState, useEffect } from "react";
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
import ProductService from "./ProductServices/Product_Services";
import Media from "./Media/media";
import Event from "./Event/Event";
import Layout from "@/components/layout/Layout";
import { FaPhone, FaRegEnvelope } from "react-icons/fa"; // Font Awesome
import Avis from "./Avis/Avis"
import { useDispatch, useSelector } from "react-redux";
import AboutPage from "../ProductDetails/APropos/AboutPage";
// import { Button, Modal, Box, style, Typography } from "@mui/material";

const ProductDetail = () => {
  const videoRef = useRef(null); // Reference to the video element
  const progressRef = useRef(null); // Reference to the progress bar
  const [isMuted, setIsMuted] = useState(true); // State for mute/unmute
  const [progress, setProgress] = useState(0); // State for video progress
  const [isPlaying, setIsPlaying] = useState(true); // State to track if the video is playing
  const [showPauseIcon, setShowPauseIcon] = useState(false); // State for pause icon visibility
  const [selectedTab, setSelectedTab] = useState("ProductServices");

  const tabs = {
    ProductServices: <ProductService />,
    Media: <Media />,
    Entertainment: <Event />,
    Notice: <Avis />,
    About: <AboutPage />,
  };

  const initialRating = 4.9;

  return (
    <>
      <Layout>
        <Head>
          <link rel="stylesheet" href="/assets/css/productservice.css" />
        </Head>
        <div className="delivery-main-container">
        

          <div className="reel-detail">
            {/* <div className="reel-detail-1">
              <img
                src="/images/food image.png"
                className="detail-image"
                alt="Food"
              />
            </div> */}

            <div className="reel-detail-2">
              <div>
                <div className="displayflx">
                  <div className="detail-logo-2">Fresco Night</div>
                  <h4 className="">Fresco Night</h4>
                  <p className="radiusbtncolor">Follow</p>
                </div>
                <div className="rate">
                  {Array.from({ length: 5 }, (_, i) => {
                    if (i < Math.floor(initialRating)) {
                      return (
                        <span key={i} className="full-star">
                          ★
                        </span>
                      ); // Full star
                    } else if (
                      i === Math.floor(initialRating) &&
                      initialRating % 1 >= 0.5
                    ) {
                      return (
                        <span key={i} className="half-star">
                          ★
                        </span>
                      ); // Half star
                    } else {
                      return (
                        <span key={i} className="empty-star">
                          ★
                        </span>
                      ); // Empty star
                    }
                  })}
                </div>
                {/* <h4 className="reel-detail-2-heading">Fresco Night</h4> */}
                <div className="delivery-detail">
                  {/* <div className="rate">
                        {Array.from({ length: 5 }, (_, i) => {
                            if (i < Math.floor(initialRating)) {
                                return <span key={i} className="full-star">★</span>; // Full star
                            } else if (i === Math.floor(initialRating) && initialRating % 1 >= 0.5) {
                                return <span key={i} className="half-star">★</span>; // Half star
                            } else {
                                return <span key={i} className="empty-star">★</span>; // Empty star
                            }
                        })}
                    </div> */}
                  <p className="">Restaurant Coreen</p>
                  <p className="radiusbtncolor">4.5km</p>
                  <p className="radiusbtncolor">
                    <FaPhone />
                  </p>
                  <p className="radiusbtncolor">
                    {" "}
                    <FaRegEnvelope />
                  </p>
                </div>
              </div>
              <div className="reel-detail-2-2">
                <div className="delivery-detail">
                  <li>Ferme a 23:00</li>
                  {/* <p>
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
                </p> */}
                </div>
              </div>
              <div>
                <div className="delivery-detail" style={{ paddingTop: "17px" }}>
                  <div className="delivery-detail-btns">
                    {Object.keys(tabs).map((tab) => (
                      <button
                        key={tab}
                        className={selectedTab === tab ? "active" : ""}
                        onClick={() => setSelectedTab(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="tab-content">{tabs[selectedTab]}</div>
          </div>
        </div>
        <style jsx>{`
          .delivery-detail-btns button:active,
          .delivery-detail-btns button:focus {
            background-color: transparent;
          }
          .delivery-detail-btns button:hover {
            background-color: #00C29B;
          }
          button.active {
            border-bottom: 4px solid #00C29B;
          }
        `}</style>
        {/* <Button onClick={handleOpen}>Open modal</Button>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Text in a modal
            </Typography>
            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
              Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
            </Typography>
          </Box>
        </Modal> */}
      </Layout>
    </>
  );
};

export default ProductDetail;
