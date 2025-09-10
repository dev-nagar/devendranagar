"useClient";

import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import EcommerceOrder from "@/components/order";

const orderOptions = [
  {
    id: 1,
    title: "Click and Collect",
    description:
      "Order ahead and pick up at your convenience. No waiting in line!",
    image: "/assets/order/click_collect.png",
    link: "/orderYourWay/clickCollect",
  },
  {
    id: 2,
    title: "Home Delivery",
    description:
      "Get your order delivered to your doorstep quickly and hassle-free.",
    image: "/assets/order/home_deliver.png",
    link: "/orderYourWay/homeDelivery",
  },
];

const ProductOrder = () => {
  return (
    <>
      <Layout>
        <div className="order-heading text-center pt-60">
          <h1>Choose How You Want to Shop</h1>
          <p>
            Experience convenient shopping with flexible delivery options
            tailored to your needs.
          </p>
        </div>
        <EcommerceOrder {...{ orderOptions }} />
      </Layout>
    </>
  );
};

export default ProductOrder;
