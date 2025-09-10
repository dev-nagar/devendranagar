import React, { useRef, useState } from "react";
import Head from "next/head";
import { IoAddCircleOutline } from "react-icons/io5";
// import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Checkbox } from "@mui/material";
// import { set } from "react-datepicker/dist/date_utils";
import Appointment from "@/pages/productService/ProductServices/OnTheSpot";
import ResidenceClient from "./OnTheResidenceClient";

const ProductService = () => {
  const [selectedTab, setSelectedTab] = useState("OnTheSpot");

  const Tabs = {
    // OnSite: <OnSite />,
    OnTheSpot: <Appointment />,
    OnTheResidenceClient: <ResidenceClient />,
  };
  const products = [
    {
      id: 1,
      name: "SPICY DOUBLE BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
    },
    {
      id: 2,
      name: "FRIED CHICKEN BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, fried chicken crunchy, salade, tomate, sauce signature.",
      price: "75 €",
      discount: "20% Off",
    },
    {
      id: 3,
      name: "SPICY DOUBLE BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
    },
    {
      id: 4,
      name: "SPICY DOUBLE BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
    },
  ];

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/productservice.css" />
      </Head>
      <div className="product-service-container">
        <div className="tabs">
          <div className="delivery-detail-btns">
            {Object.keys(Tabs).map((tab) => (
              <button
                key={tab}
                className={selectedTab === tab ? "active" : "radiusborderpadd"}
                onClick={() => setSelectedTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        {/* <p className="radiusborderpadd">On Site</p>
          <p className="radiusborderpadd">Click & Collect</p>
          <p className="radiusborderpadd">delivery</p>
          <p className="radiusborderpadd">On the Spot</p>
          <p className="radiusborderpadd">On the residence client</p> */}

        <div className="tab-content">{Tabs[selectedTab]}</div>
      </div>
      <style jsx>{`
      .delivery-detail-btns button:hover{
        color: white;
        }
        .delivery-detail-btns {
          display: flex;
          gap: 20px;
        }
        .radiusborderpadd {
            font-weight: 600;
          height: 40px;
          width: 298px;
          border: 1px solid #00C29B;
          border-radius: 10px;
          font-size: 18px;
        }
        button.active {
            font-weight: 600;
        font-size: 18px;
        height: 40px;
          width: 298px;
          border-radius: 10px;
          background: #00C29B;
          color:white;
        }
      `}</style>
    </>
  );
};

export default ProductService;
