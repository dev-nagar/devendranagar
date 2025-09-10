import React from "react";
import Head from "next/head";
import { IoMdCall } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { GoDotFill } from "react-icons/go";
import { FaChevronDown } from "react-icons/fa";

import Layout from "@/components/layout/Layout";
const serviceDetail = () => {
  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/serviceDetail.css" />
      </Head>
      <Layout>
        <div className="service-detail-main-container">
          <div className="service-heading">
            <h2>Establishment</h2>
          </div>
          <div className="service-detail-1">
            <div className="service-profile">
              <img src="/images/wheelchair.png"></img>
              <div className="service-profile-text">
                <h4>SANDOH BURGER</h4>
                <h5>4.7 *****</h5>
              </div>
              <button>Follow</button>
            </div>
            <div className="service-contact">
              <div className="service-contact-text">
                <h5>Restaurent Coreen</h5>
                <p>
                  <GoDotFill />
                  Fermea 23,00
                </p>
              </div>
              <button>
                <IoMdCall className="call-icon" />
              </button>
              <button>
                <FaLocationDot className="location-icon" />
              </button>
            </div>

          </div>

          <div className="service-detail-2">
            <div className="service-detail-box">
              {/* part-1 */}
              <div className="service-box-img">
                <img src="images/hotel.png"></img>
              </div>
              {/* part-2 */}
              <div className="service-all-detail">
                <h5>La carbane restaurant</h5>
                <div className="service-box-location">
                  <p>
                    <FaLocationDot />
                    Avenue des Frères Restaurent,{" "}
                    <span> 06220 vallauris France,</span>{" "}
                  </p>
                </div>

                <div className="service-box-time">
                  <p>
                    <GoDotFill />
                    Closes at 23:00 <FaChevronDown />
                  </p>
                  <p>Total : 200 &euro;</p>
                  <p>10km</p>
                </div>
              </div>
            </div>
            <div className="service-detail-box">
              {/* part-1 */}
              <div className="service-box-img">
                <img src="images/hotel.png"></img>
              </div>
              {/* part-2 */}
              <div className="service-all-detail">
                <h5>La carbane restaurant</h5>
                <div className="service-box-location">
                  <p>
                    <FaLocationDot />
                    Avenue des Frères Restaurent,{" "}
                    <span> 06220 vallauris France,</span>{" "}
                  </p>
                </div>

                <div className="service-box-time">
                  <p>
                    <GoDotFill />
                    Closes at 23:00 <FaChevronDown />
                  </p>
                  <p>Total : 200 &euro;</p>
                  <p>10km</p>
                </div>
              </div>
            </div>
            <div className="service-detail-box">
              {/* part-1 */}
              <div className="service-box-img">
                <img src="images/hotel.png"></img>
              </div>
              {/* part-2 */}
              <div className="service-all-detail">
                <h5>La carbane restaurant</h5>
                <div className="service-box-location">
                  <p>
                    <FaLocationDot />
                    Avenue des Frères Restaurent,{" "}
                    <span> 06220 vallauris France,</span>{" "}
                  </p>
                </div>

                <div className="service-box-time">
                  <p>
                    <GoDotFill />
                    Closes at 23:00 <FaChevronDown />
                  </p>
                  <p>Total : 200 &euro;</p>
                  <p>10km</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default serviceDetail;
