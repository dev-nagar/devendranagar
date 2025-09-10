"useClient";

import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import EcommerceOrder from "@/components/order";

const orderOnsiteSer = [
  {
    id: 1,
    title: "On-site Service",
    description:
      "We come to your business location with all necessary equipment and expertise",
    image: "/assets/order/on-site-service.png",
    link: "/bookAppointment",
  },
  {
    id: 2,
    title: "Home Service",
    description:
      "Expert service delivered right to your doorstep for maximum convenience",
    image: "/assets/order/home-service.png",
    link: "/paymentMethodRelaxaction",
  },
];

const OnsiteService = () => {
  return (
    <>
      <Layout>
        <div className="order-heading text-center pt-60">
          <h1>Professional Services at Your Doorstep</h1>
          <p>
          Choose between our expert onsite service or convenient home service options.
          </p>
        </div>
        <EcommerceOrder {...{ orderOnsiteSer }} />
      </Layout>
    </>
  );
};

export default OnsiteService;
