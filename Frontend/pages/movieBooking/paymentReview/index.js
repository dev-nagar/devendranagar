import Layout from "@/components/layout/Layout";
import ReviewSummary from "@/components/reviewSummary";
import React from "react";
import Image from "next/image";

const movieSummary = [
  {
    id: 1,
    title: "Game Changer",
    price: "190 €",
    date: "Mon, 6 Jan 2025 | 10:00pm",
    category: "Royal",
    tickets: "2 Ticket",
    amount: "380 €",
    tax: "40 €",
    subtotal: "420 €",
    total: "420 €",
  },
];

const ProductDetailPage = () => {
  return (
    <>
      <Layout>
        <ReviewSummary movieData={movieSummary[0]} />
      </Layout>
    </>
  );
};

export default ProductDetailPage;
