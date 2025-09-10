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
  const defaultPage = router.pathname === "/";
  const isLoginPage = router.pathname === "/login";
  const isRegisterPage = router.pathname === "/register";
  const isLanguagePage = router.pathname === "/language";
  const isCountryPage = router.pathname === "/Country";
  const isCategoryPage = router.pathname === "/category";
  const isProductDetailsPage = router.pathname === "/ProductDetails";
  const isOrderShoppingCartPage = router.pathname === "/orderShoppingCart";
  const ispaymentSuccess = router.pathname === "/paymentSuccess";
  const isticketSelect = router.pathname === "/cruiseBooking/ticketSelect";
  const isdateSelect = router.pathname === "/cruiseBooking/dateSelect";
  const iscruiseCategory = router.pathname === "/cruiseCategory";
  const iscruisePaymentReview =
    router.pathname === "/cruiseBooking/cruisePaymentReview";
  const ismoviePaymentReview =
    router.pathname === "/movieBooking/paymentReview";
  const isliveChat = router.pathname === "/liveChat";
  const isprofileVerification = router.pathname === "/profileVerification";
  const isprofileOtp = router.pathname === "/profileOtp";
  const [isDesktop, setIsDesktop] = useState(false);
  // const toggleSidebar = (shouldClose = false) => {
  //   if (isMobileView) {
  //     const newState = shouldClose ? false : !isSidebarOpen;
  //     setIsSidebarOpen(newState);

  //     if (newState) {
  //       document.body.classList.add("mobile-menu-active");
  //     } else {
  //       document.body.classList.remove("mobile-menu-active");
  //     }
  //   }
  // };


  const toggleSidebar = () => {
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

  // const handleOpen = () => {
  //   document.body.classList.add("mobile-menu-active");
  //   setSideBarOpen(true);
  //   setOpenClass("sidebar-visible");
  // };

  // const handleRemove = () => {
  //   if (openClass === "sidebar-visible") {
  //     setOpenClass("");
  //     setSideBarOpen(false);
  //     document.body.classList.remove("mobile-menu-active");
  //   }
  // };
  // useEffect(() => {
  //   const handleResize = () => {
  //     setIsDesktop(window.innerWidth >= 1024);
  //     // Close sidebar when resizing to desktop if it was open on mobile
  //     if (window.innerWidth >= 1024) {
  //       setOpenClass("sidebar-visible");
  //       document.body.classList.remove("mobile-menu-active");
  //     }
  //   };

  //   // Set initial value
  //   handleResize();

  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, []);
  const hideHeaderRoutes = [
    "/",
    "/login",
    "/register",
    "/language",
    "/Country",
    "/category",
    "/ProductDetails",
    "/paymentSuccess",
    "/profileVerification",
    "/profileOtp",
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
    "/orderShoppingCart",
    "/paymentSuccess",
    "/cruiseBooking/ticketSelect",
    "/cruiseBooking/dateSelect",
    "/cruiseCategory",
    "/cruiseBooking/cruisePaymentReview",
    "/movieBooking/paymentReview",
    "/liveChat",
    "/profileVerification",
    "/profileOtp",
  ];

  const hideSidebar = hideSidebarRoutes.includes(router.pathname);
  return (
    <>
      {/* {!isLoginPage &&
        !defaultPage &&
        !isRegisterPage &&
        !isLanguagePage &&
        !isCountryPage &&
        !isCategoryPage &&
        !isProductDetailsPage && (
          <Header
            handleOpen={handleOpen}
            handleRemove={handleRemove}
            openClass={openClass}
            addClass="header-home7"
            sideBarOpen={sideBarOpen}
          />
        )}
      <div className="container-fluid">
        <div
          className="row"
          style={
            router.pathname === "/UserProfile"
              ? { paddingRight: "calc(var(--bs-gutter-x) / 11)" }
              : {}
          }
        >
          <div

            className={`pr-0 col-lg-2 ${openClass} ${isLoginPage ||
              isRegisterPage ||
              isLanguagePage ||
              defaultPage ||
              isCountryPage ||
              isCategoryPage ||
              isOrderShoppingCartPage ||
              isProductDetailsPage ||
              ispaymentSuccess ||
              isticketSelect ||
              isdateSelect ||
              iscruiseCategory ||
              iscruisePaymentReview ||
              ismoviePaymentReview ||
              isprofileVerification ||
              isprofileOtp ||
              isliveChat
              ? "d-none"
              : ""
              }`}
              
          >
            <Sidebar
              openClass={openClass}
              handleRemove={handleRemove}
              activeTab={activeTab}
              onTabChange={onTabChange}
              activeCategory={activeCategory}
              onCategoryChange={onCategoryChange}
              selectedSubCategories={selectedSubCategories}
              onSubCategoryChange={onSubCategoryChange}
            />
          </div>
          <div
            className={
              isLoginPage ||
                isRegisterPage ||
                isLanguagePage ||
                defaultPage ||
                isCountryPage ||
                isCategoryPage ||
                isOrderShoppingCartPage ||
                isProductDetailsPage ||
                isticketSelect ||
                isdateSelect ||
                ispaymentSuccess ||
                iscruiseCategory ||
                iscruisePaymentReview ||
                ismoviePaymentReview ||
                isprofileVerification ||
                isprofileOtp ||
                isliveChat
                ? "col-lg-12 mt-0"
                : openClass === "sidebar-visible"
                  ? "col-lg-10 mt-50 pl-0"
                  : "col-lg-12 mt-50 pl-0"
            }

          >
            <main className="main">
              {React.Children.map(children, (child) =>
                React.cloneElement(child, { sidebarState: openClass })
              )}
            </main>
          </div>
        </div>
      </div> */}

      {!hideHeader && (
        <Header
          toggleSidebar={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
          isMobileView={isMobileView}
          addClass="header-home7"
        />
      )}

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          {/* <div className={`pr-0 col-lg-2 ${hideSidebar ? "d-none" : isSidebarOpen ? "sidebar-visible" : ""}`}      > */}
          <div className={`pr-0 ${isMobileView ? 'col-8 col-md-5 col-lg-3' : 'col-lg-2'} ${isSidebarOpen ? '' : 'd-none d-lg-block'}`}>
            {/* <div
            className={`sidebar-wrapper ${isMobileView ? 'mobile-sidebar' : 'col-lg-2'} ${isSidebarOpen ? 'open' : 'closed'
              }`}
          > */}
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
          {/* Main Content */}
          {/* <div
            className={`${hideSidebar
              ? "col-lg-12 mt-0"
              : isSidebarOpen === "sidebar-visible"
                ? "col-lg-10 mt-50 pl-0"
                : "col-lg-12 mt-50 pl-0"
              }`}
          > */}
          {/* <div className={`${hideSidebar ? 'col-12' : isSidebarOpen ? (isMobileView ? 'col-4 col-md-7 col-lg-9 mt-50 pl-0' : 'col-lg-10 mt-50 pl-0') : 'col-12 mt-50'}`}> */}
          <div
            className={`main-content ${hideSidebar ? 'col-12' : isMobileView ? 'col-12' : isSidebarOpen === "sidebar-visible" ? 'col-lg-10 mt-50 pl-0' : 'col-12 mt-50 pl-0'}`}
          >
            {/* <div
            className="col-lg-10 mt-50 pl-5"
          > */}
            <main className="main">
              {/* {React.Children.map(children, (child) =>
                React.cloneElement(child, { sidebarState: isSidebarOpen })
              )} */}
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
           @media (min-width: 768px) {
          .sidebar-wrapper {
            position: static;
            transform: none;
            width: auto;
            height: auto;
            padding-top: 0;
            z-index: auto;
            background: transparent;
          }
          
          .sidebar-wrapper.closed {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Layout;
