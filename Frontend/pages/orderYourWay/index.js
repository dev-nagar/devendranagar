"useClient";

import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";

const OrderYourWay = () => {
  return (
    <>
      <Layout>
        <div className="order-container pt-90">
          {/* Heading Section */}
          <div className="order-heading">
            <h1>Order Your Way - Fast, Easy, and Convenient</h1>
            <p>Choose how you want to enjoy your meal today</p>
          </div>

          {/* Card Section */}
          <div className="order-card-container pt-60">
            {/* Card 1 */}
            <div className="order-card">
              <Link href="/orderYourWay/onSite" passHref>
                {/* <a style={{ textDecoration: "none", color: "inherit" }}> */}
                <img
                  src="/assets/order/on_site.png" // Replace with the actual path
                  alt="On-site"
                  className="order-card-image"
                />
                <div className="order-orderbgbox">
                  <h2 className="order-card-title">On-site</h2>
                  <p className="order-card-description">
                    Order seamlessly while at the restaurant. Select a table and
                    pay instantly.
                  </p>
                </div>
                {/* </a> */}
              </Link>
            </div>

            {/* Card 2 */}
            <div className="order-card">
              <img
                src="/assets/order/click_collect.png" // Replace with the actual path
                alt="Click and Collect"
                className="order-card-image"
              />
              <div className="order-orderbgbox">
                <h2 className="order-card-title">Click and Collect</h2>
                <p className="order-card-description">
                  Order seamlessly while at the restaurant. Select a table and
                  pay instantly.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="order-card">
              <img
                src="/assets/order/home_deliver.png" // Replace with the actual path
                alt="Home Delivery"
                className="order-card-image"
              />
              <div className="order-orderbgbox">
                <h2 className="order-card-title">Home Delivery</h2>
                <p className="order-card-description">
                  Order seamlessly while at the restaurant. Select a table and
                  pay instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default OrderYourWay;
