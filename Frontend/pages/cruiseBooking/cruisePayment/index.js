import Layout from "@/components/layout/Layout";
import ReviewSummary from "@/components/reviewSummary";
import React from "react";
import Image from "next/image";

const bookings = [
  {
    id: 1,
    title: "Flying Rabbi Trampoline Park",
    pricePerTicket: 650,
    date: "Mon, 6 Jan 2025 | 10:00pm",
    category: "Adult (Snow + Jungle Safari)",
    tickets: "2 Ticket",
    amount: 1300,
    tax: 40,
    total: 1340,
    subtotal: 1340,
  },
  {
    id: 2,
    title: "Ocean Explorer Cruise",
    pricePerTicket: 500,
    date: "Wed, 10 Feb 2025 | 5:00pm",
    category: "Family (Deluxe Cabin)",
    tickets: "4 Ticket",
    amount: 2000,
    tax: 60,
    total: 2060,
  },
];

const ProductDetailPage = () => {
  return (
    <>
      <Layout>
        <ReviewSummary cruiseData={bookings[0]} />
      </Layout>
    </>
  );
};

export default ProductDetailPage;
