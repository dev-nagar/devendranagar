import { useRouter } from "next/router";
import "swiper/css";
import "swiper/css/navigation";
import "../public/assets/css/style.css";
import "../public/assets/css/register.css";
import "../public/assets/css/languageCountry.css";
import "../public/assets/css/custom.css";
import "../public/assets/css/LoyaltyCard.css";
import "../public/assets/css/category.css";
import "../public/assets/css/forgotPassword.css";
import "../public/assets/css/login.css";
import "../public/assets/css/reels.css";
import "../public/assets/css/service.css";
import "../public/assets/css/order.css";
import "../public/assets/css/booking.css";
import "../public/assets/css/profile.css";
import "../public/assets/css/privacy.css";
import "../public/assets/css/sidebar.css";
import "../public/assets/css/updatepassword.css";
import "react-modal-video/css/modal-video.css";
import "../public/assets/css/foods.css";
import "../public/assets/css/deliveryDetail.css";
import { useEffect, useState } from "react";
import Preloader from "../components/elements/Preloader";
import "@fontsource/montserrat";
import { Provider } from "react-redux";
import store from "@/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "swiper/css";
import "swiper/css/navigation";
import dynamic from "next/dynamic";
import Script from "next/script";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import i18n from "@/i18n";

const stripePromise = loadStripe(
  "pk_test_51R8hqJPPKyVgX3P8YaYEQbUDcpzDa1oHzvEnKOn8YCJKGOWuSJJO6WhRLhssolMUVAlOkQ9E08Prtf1BKsxKTy6I0016RdueLG"
);

function MyApp({ Component, pageProps }) {
  const SafeComponent = dynamic(() => Promise.resolve(Component), {
    ssr: false,
  });

  const [initialLoading, setInitialLoading] = useState(true);
  const [routeLoading, setRouteLoading] = useState(false);
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const authData = localStorage.getItem("Authuserdetails");
      const UserData = authData ? JSON.parse(authData) : null;
      const fullPath = router.pathname;
      const protectedRoutes = [
        "/UserProfile/User",
        "/bookAppointment",
        "/orderYourWay/customerDetail",
        "/deliveryAddress",
      ];
      if (UserData) {
        setIsAuthenticated(UserData);
        if (fullPath === "/") {
          router.push("/reels");
        }
      } else {
        setIsAuthenticated(null);
        if (protectedRoutes.includes(fullPath)) {
          console.log("222222222222222");
          router.push("/login");
        }
      }
    }
  }, [router.pathname]);

  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

    useEffect(() => {
    const lang = localStorage.getItem("lang") || "US";
    i18n.changeLanguage(lang); // <- ensure this is running
  }, []);

  //   useEffect(() => {
  //   const handleStart = () => setRouteLoading(true);
  //   const handleComplete = () => setRouteLoading(false);
  //   const handleError = () => setRouteLoading(false);

  //   router.events.on("routeChangeStart", handleStart);
  //   router.events.on("routeChangeComplete", handleComplete);
  //   router.events.on("routeChangeError", handleError);

  //   return () => {
  //     router.events.off("routeChangeStart", handleStart);
  //     router.events.off("routeChangeComplete", handleComplete);
  //     router.events.off("routeChangeError", handleError);
  //   };
  // }, []);

  return (
    <>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=AIzaSyDB3ujPknZhjMVS9l8-Opqa-yIoQPssFCA&libraries=places`}
        strategy="beforeInteractive"
      />
      <Provider store={store}>
        <Elements stripe={stripePromise}>
          {initialLoading && <Preloader />}
          {!initialLoading && <SafeComponent {...pageProps} />}

          {/* {(initialLoading || routeLoading) && (
            <div className="loading-overlay">
              <div className="spinner" />
            </div>
            <Preloader />
          )} */}
          {/* {!initialLoading && <SafeComponent {...pageProps} />} */}
          <ToastContainer autoClose={1000} />
        </Elements>
      </Provider>
      <style jsx>{`
        .loading-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .spinner {
          width: 60px;
          height: 60px;
          border: 5px solid rgba(255, 255, 255, 0.3);
          border-top: 5px solid #00C29B; /* Your primary color */
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}

export default MyApp;
