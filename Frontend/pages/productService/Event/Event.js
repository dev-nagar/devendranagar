import React, { useRef, useState } from "react";
import Head from "next/head";
import { IoAddCircleOutline } from "react-icons/io5";
// import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Checkbox } from "@mui/material";

const Event = () => {
  const products = [
    {
      id: 1,
      name: "SPICY DOUBLE BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
      date: "Wednesday 29  jun",
    },
    {
      id: 2,
      name: "FRIED CHICKEN BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, fried chicken crunchy, salade, tomate, sauce signature.",
      price: "75 €",
      discount: "20% Off",
      date: "Wednesday 29  jun",
    },
    {
      id: 3,
      name: "SPICY DOUBLE BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
      date: "Wednesday 29  jun",
    },
    {
      id: 4,
      name: "SPICY DOUBLE BURGER",
      description:
        "Un bun brioche maison, double viande hachée, fraîche, double cheddar, salade, tomate, cornichons.",
      price: "40 €",
      discount: "20% Off",
      date: "Wednesday 29  jun",
    },
  ];

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/productservice.css" />
      </Head>
      <div className="product-service-container">
        <div className="promotions-section">
          {/* <h4>Promotions</h4> */}
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card row">
                <div className="product-image col-md-4">
                  <img
                    src="/images/concert1.png"
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "25px 0px 0px 25px",
                    }}
                  />
                </div>
                <div className="product-details col-md-8">
                  <h6 className="product-heading">{product.name}</h6>
                  <p
                    className="product-paragraph"
                    style={{ lineHeight: "33.63px" }}
                  >
                    {product.date}
                  </p>
                  <p className="product-description">{product.description}</p>
                </div>
                {/* <div className="product-footer">
                                    <span className="product-price">{product.price}</span>
                                    <span className="product-discount">{product.discount}</span>
                                    <IoAddCircleOutline className="add-icon" />
                                </div> */}
              </div>
            ))}
          </div>
        </div>
        <style>{`
        .product-description{
            font-size: 13px;
            font-weight: 500;
            line-height: 15.63px;
            text-align: left;
        }
        .product-paragraph{
            line-height: 26.63px;
            font-size: 13px;
            font-weight: 500;
        }
        .product-heading{
            font-size: 14px;
            font-weight: 700;
            line-height: 18.29px;
            text-align: left;
        }
        .product-image{
            padding-right: 0px;
        }
        .product-details {
            padding: 10px 20px 10px 20px;
        border: 1px solid #ccc;
        border-radius: 0px 25px 25px 0px;
        margin: 0px 0;
            }
        .product-card{
            border: none;
            border-radius: 25px;
                flex-direction: row;
        }
        @media (max-width: 768px){
        .product-details {
          border: 1px solid #ccc;
          border-radius: 0px 25px 25px 0px;
          margin: 0px 0;
          width: 50%;
          }
          .product-image {
            padding-right: 0px;
            width: 50%;
            }
            .product-card {
            border: none;
            margin-right: 0px;
            }
           }
        `}</style>
      </div>
    </>
  );
};

export default Event;
