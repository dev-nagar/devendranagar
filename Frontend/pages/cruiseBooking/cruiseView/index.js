import React from "react";
import Layout from "@/components/layout/Layout";
import ProductViewPage from "@/components/productView";
import UserFooter from "@/pages/footer/Footer";
import HeaderUser from "@/pages/header/Header";
import SidebarUser from "@/pages/sidebarUser";
import Image from "next/image";
import { Container } from "@mui/material";

const movies = [
  {
    id: 1,
    title: "Game Changer",
    genre: "Action, Thriller",
    releaseDate: "30 Dec 2024",
    duration: "2 hours 20 min",
    description:
      "Adattu is one of the most renowned gold-trading families in Kerala. Unexpectedly, a mysterious incident shakes the Adattu family. George, the head of the family, sets out to uncover the truth and find those responsible. At the same time, his younger brother, Marco, embarks on the same quest but through a different path. This forms the core of Marco, an intense, violent, action-packed drama.",
    image: "/images/art&culture/movie.png",
    price: "199 ₹ Onwards",
    buttonText: "Book ticket",
  },
];

const ProductDetailPage = () => {
  return (
    <>
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <ProductViewPage movies={movies} />
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default ProductDetailPage;
