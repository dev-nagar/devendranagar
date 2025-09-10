"useClient";

import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const EcommerceOrder = (props) => {
  const orderOptions =
    props.orderOptions || props.BookingPreference || props.orderOnsiteSer;

  if (!Array.isArray(orderOptions)) {
    return <p className="text-center">Error loading order options.</p>;
  }
  return (
    <>
      <div className="order-container">
        <div className="order-card-container pt-20">
          {orderOptions.map((option) => (
            <div className="order-card" key={option.id}>
              <Link href={option.link} passHref>
                <img
                  src={option.image}
                  alt={option.title}
                  className="order-card-image"
                />
                <div className="order-orderbgbox">
                  <h2 className="order-card-title mb-10">{option.title}</h2>
                  <p className="order-card-description">{option.description}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default EcommerceOrder;
