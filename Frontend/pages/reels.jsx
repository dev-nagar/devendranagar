"use client"; // Mark this as a client component

import Link from "next/link";
import Head from "next/head";
import React, { useEffect, useRef, useState } from "react";
import Layout from "../components/layout/Layout";
import ReelVideo from "@/components/reelVideo/ReelVideo";
import TabbingButtons from "./Tabbing";
import Popup from "reactjs-popup";
import { useRouter, useSearchParams } from "next/navigation";
import CategoryList from "@/components/CategoryList";
// import Sidebar from "@/components/layout/Sidebar";
// import { Container, Row, Col } from "react-bootstrap";

import {
  Card,
  Typography,
  CardContent,
  Box,
  Grid,
  Button,
  Container,
} from "@mui/material";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import UserFooter from "@/pages/footer/Footer";
const reels = () => {
  const [reelsData, setReelsData] = useState([]);
  const currentPlayingVideo = useRef(null);
  const [isLanguageToggled, setIsLanguageToggled] = useState(false);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("reel");
  const [activeCategory, setActiveCategory] = useState({
    id: 1,
    slug: "food_drink",
  });
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [onApplyFilter, setOnApplyFilter] = useState("");
  const searchparam = useSearchParams();
  const [locationFilter, setLocationFilter] = useState("");
  const [subCategoryStoreAll, setSubCategoryStoreAll] = useState([]);
  const [headerFilter, setHeaderFilter] = useState({
    checkin_date: null,
    checkout_date: null,
    adults: 0,
    children: 0,
    rooms: 0,
  });
  const [cruiseHeaderFilter, setCruiseHeaderFilter] = useState({
    destination: "",
    port: "",
    checkin_date: null, // can be Date or string, depending on usage
  });
  //console.log("cruiseHeaderFiltercruiseHeaderFilter", cruiseHeaderFilter);

  return (
    <>
      <Head>
        <title>Reels</title>
      </Head>
      <div className="all-main-container">
        <HeaderUser
          setOnApplyFilter={setOnApplyFilter}
          activeCategory={activeCategory}
          selectedSubCategories={selectedSubCategories}
          setLocationFilter={setLocationFilter}
          setHeaderFilter={setHeaderFilter}
          getSubCategoryStoreAll={subCategoryStoreAll}
          setCruiseHeaderFilter={setCruiseHeaderFilter}
        />
        <SidebarUser activeTab={activeTab} onTabChange={setActiveTab}   activeCategory={activeCategory}/>
        {/* <Container fluid className="container-main">
          <CategoryList
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedSubCategories={selectedSubCategories}
            onSubCategoryChange={setSelectedSubCategories}
            onSubCategoryStoreAll={setSubCategoryStoreAll}
          />

          <TabbingButtons
            locationFilter={locationFilter}
            onApplyFilter={onApplyFilter}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedSubCategories={selectedSubCategories}
            getSubCategoryStoreAll={subCategoryStoreAll}
            headerFilter={headerFilter}
            cruiseHeaderFilter={cruiseHeaderFilter}
          />
        </Container> */}

        <Container className="nagar"
          fluid
          sx={{
            // marginLeft: "0 !important",
            marginTop: "70px !important",
            padding: "1.5rem !important",
            // marginBottom: "1.5rem !important",
          }}
        >
          <CategoryList
           activeTab={activeTab}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedSubCategories={selectedSubCategories}
            onSubCategoryChange={setSelectedSubCategories}
            onSubCategoryStoreAll={setSubCategoryStoreAll}
          />

          <TabbingButtons
            locationFilter={locationFilter}
            onApplyFilter={onApplyFilter}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedSubCategories={selectedSubCategories}
            getSubCategoryStoreAll={subCategoryStoreAll}
            headerFilter={headerFilter}
            cruiseHeaderFilter={cruiseHeaderFilter}
          />
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default reels;
