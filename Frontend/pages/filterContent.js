
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { GrLocation } from "react-icons/gr";
import { SlCalender } from "react-icons/sl";


const filterContent = () => {

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/filterContent.css" />
      </Head>
      <Layout>
        <div className="   main-filterContent">
          <div className="filterContent-what">
            <h5>What</h5>
            <input
              className="filterContent-what-input "
              type="text"
              placeholder="MilkShake, Kebab, hairdresser, Spa..."
            />
            <div className="filterContent-what-btns d-flex flex-wrap">
              <button className="btn btn-black ">
                <img src="/images/video.png" alt="Video Icon" className="button-icon" /> Video
              </button>
              <button className="btn btn-black ">
                <img src="/images/image.png" alt="Image Icon" className="button-icon" /> Images
              </button>
              <button className="btn btn-black ">
                <img src="/images/product.png" alt="Product Icon" className="button-icon" /> Product
              </button>
              <button className="btn btn-black ">
                <img src="/images/service.png" alt="Service Icon" className="button-icon" /> Services
              </button>
            </div>
          </div>
          <div className="filterContent-where">
            <h5>Where</h5>
            <div className="input-icon-wrapper">
              <GrLocation className="input-icon" />
              <input className="filterContent-where-input" type="text" placeholder="" />
            </div>
          </div>
          <div className="filterContent-when">
            <h5>When</h5>
            <div className="input-icon-wrapper">
              <SlCalender className="input-icon" />
              <input className="filterContent-when-input" type="text" placeholder="" />
            </div>
          </div>
          <div className="filterContent-apply">

            <button className="filterContent-apply-btn">Apply</button>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default filterContent;
