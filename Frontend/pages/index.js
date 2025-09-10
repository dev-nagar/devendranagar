import Link from "next/link";
import Head from "next/head";
import React, { useState } from "react";
import Accordion from "../components/elements/Accordion";
import Layout from "../components/layout/Layout";
import Brand from "../components/slider/Brand";
import Testimonial from "../components/slider/Testimonial";
import ModalVideo from "react-modal-video";
// import PageLogin from "./login";
import PageReels from "./reels";
const HomePage1 = () => {
  const [isOpen, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1);

  const handleOnClick = (index) => {
    setActiveIndex(index); // remove the curly braces
  };
  return (
    <>
      <Head>
        <title> Multipurpose Startup & SaaS Template</title>
        {/* <link
                    href="https://fonts.googleapis.com/css2?family=Your-Font-Name&display=swap"
                    rel="stylesheet"
                /> */}
      </Head>

      <PageReels />
    </>
  );
};

export default HomePage1;
