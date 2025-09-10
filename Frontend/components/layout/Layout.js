"use client";
import React, { useState, useEffect } from "react";
import BackToTop from "../elements/BackToTop";
import Footer from "./Footer";
import Header from "./Header";
import PageHead from "./PageHead";
import Sidebar from "./Sidebar";
import { useRouter } from "next/router";

const Layout = ({
  children,
  activeTab,
  onTabChange,
  activeCategory,
  onCategoryChange,
  selectedSubCategories,
  onSubCategoryChange,
}) => {
  const [openClass, setOpenClass] = useState("sidebar-visible");
  // const [sideBarOpen, setSideBarOpen] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const router = useRouter();
  const iscruisePaymentReview =
    router.pathname === "/cruiseBooking/cruisePaymentReview";
  const ismoviePaymentReview =
    router.pathname === "/movieBooking/paymentReview";

  const toggleSidebar = () => {
    // if(isSidebarOpen === false){
    //   setIsSidebarOpen(true)
    // }
    setIsSidebarOpen(prev => {
      if (prev) {
        document.body.classList.remove('drawer-open');
      } else {
        document.body.classList.add('drawer-open');
      }
      return !prev;
    });
  };

  useEffect(() => {
    const handleResize = () => {
      const mobileBreakpoint = 992; // Tablet breakpoint
      const isMobile = window.innerWidth < mobileBreakpoint;
      setIsMobileView(isMobile);

      // On desktop, sidebar should always be open
      if (!isMobile) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    // Set initial value
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const hideHeaderRoutes = [
    "/",
    "/login",
    "/register",
    "/language",
    "/Country",
    "/category",
    "/ProductDetails",
    "/paymentSuccess",
    // "/profileVerification",
    // "/profileOtp", 
  ];

  const hideHeader = hideHeaderRoutes.includes(router.pathname);

  const hideSidebarRoutes = [
    "/",
    "/login",
    "/register",
    "/language",
    "/Country",
    "/category",
    "/ProductDetails",
    // "/orderShoppingCart",
    "/paymentSuccess",
    "/cruiseBooking/ticketSelect",
    "/cruiseBooking/dateSelect",
    "/cruiseCategory",
    "/cruiseBooking/cruisePaymentReview",
    "/movieBooking/paymentReview",
    "/liveChat",
    // "/profileVerification",
    // "/profileOtp",
  ];

  const hideSidebar = hideSidebarRoutes.includes(router.pathname);
  return (
    <>

      {!hideHeader && (
        <Header
          toggleSidebar={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          addClass="header-home7"
        />
      )}

      <div className="container-fluid">
        <div className="row">
        {!hideSidebar && (
          <div
            className={`pr-0 ${isMobileView ? 'mobile-sidebar' : 'col-lg-2'} ${isSidebarOpen ? 'open' : 'closed'
              }`}
          >
            <Sidebar
              isSidebarOpen={isSidebarOpen}
              toggleSidebar={toggleSidebar}
              activeTab={activeTab}
              onTabChange={onTabChange}
              activeCategory={activeCategory}
              onCategoryChange={onCategoryChange}
              selectedSubCategories={selectedSubCategories}
              onSubCategoryChange={onSubCategoryChange}
              isMobileView={isMobileView}
            />
          </div>
           )}
          <div
            className={` ${hideSidebar ? 'col-12 ' : isMobileView ? 'col-12 mt-50' : isSidebarOpen ? 'col-lg-10 mt-50 pl-0' : 'col-12 mt-50 pl-0'}`}
          >
            <main className="main">
              {children}
            </main>
          </div>
        </div>
      </div>
      <style jsx global>{`
        body.drawer-open {
          overflow: hidden;
          position: fixed;
          width: 100%;
        }
          
      `}</style>
    </>
  );
};

export default Layout;
