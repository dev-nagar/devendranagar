import Layout from "@/components/layout/Layout";
import ProductViewPage from "@/components/productView";
import React from "react";
import Image from "next/image";

const movies = [
  {
    id: 1,
    title: "Game Changer",
    genre: "Action, Thriller",
    releaseDate: "30 Dec 2024",
    duration: "2 hours 20 min",
    description:
      "Adattu is one of the most renowned gold-trading families in Kerala. Unexpectedly, a mysterious incident shakes the Adattu family. George, the head of the family, sets out to uncover the truth and find those responsible. At the same time, his younger brother, Marco, embarks on the same quest but through a different path. This forms the core of Marco, an intense, violent, action-packed drama.",
    image: "/images/movie/movie.png",
    price: "199 ₹ Onwards",
    buttonText: "Book ticket",
    link: "/movieBooking/bookingPreference",
  },
];

const ProductDetailPage = () => {
  return (
    <>
      <Layout>
        <ProductViewPage movies={movies} />
      </Layout>
    </>
  );
};

export default ProductDetailPage;
