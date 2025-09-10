"useClient";

import React from "react";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import EcommerceOrder from "@/components/order";

const BookingPreference = [
  {
    id: 1,
    title: "Ticket",
    description:
      "A Hotel ticket is a physical or digital proof of entry that grants you access to a specific concert.",
    image: "/images/movie/TicketCard.png",
    link: "/orderYourWay/clickCollect",
  },
  {
    id: 2,
    title: "Reservation",
    description:
      "A Hotel reservation is a temporary hold or booking for a spot or ticket for a concert.",
    image: "/images/movie/reservationCalender.png",
    link: "/bookingForm",
  },
];

const ProductOrder = () => {
  return (
    <>
      <Layout>
        <div className="order-heading text-center pt-60">
          <h1>Booking Preference </h1>
          <p>How would you like to have your Booking?</p>
        </div>
        <EcommerceOrder {...{ BookingPreference }} />
      </Layout>
    </>
  );
};

export default ProductOrder;
