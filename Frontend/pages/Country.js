import Link from "next/link";
import React, { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { updateCountry } from "@/store/master/action";
import { getToken } from "@/Services/authService";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";

const SelectCountry = () => {
  const [selected, setSelected] = useState([]);
  const [isActive, setIsActive] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const token =
    typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

  const handleCountrySelect = (country) => {
    setSelected(country.name); // Update the selected country name
  };

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContinue = () => {
    const registerUser = JSON.parse(localStorage.getItem("registeruser"));
    const userID = registerUser?.user?.id;

    const payload = { country: selected };

    dispatch(
      updateCountry(userID, payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          router.push("/category");
        } else {
          toast.error(response.message);
        }
      })
    );
  };

  useEffect(() => {
    const fetchCountries = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          "https://api.pealrstreet.com/api/v1/admin/country-list/"
        );
        if (Array.isArray(response.data)) {
          setCountries(response.data); // Set country list from API
        } else if (response.data && Array.isArray(response.data.data)) {
          setCountries(response.data.data); // Adjust based on API response structure
        } else {
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountries(); // Call the function to fetch the country list
  }, []);

  return (
    <>
      <Layout>
        <PageHead headTitle={"Select Country"} />
        <div className="">
          <div className="row">
            <div className="col-md-6 pl-0">
              <div className="register-image">
                <div className="marketplace-logo">
                  <img
                    src="assets/icons/WHERES.png"
                    alt="logo"
                    style={{ height: "30px" }}
                  />
                </div>

                <div className="center-image">
                  <h6 className="font_style">Choose your Country </h6>
                  <img
                    src="/images/country_choose.png"
                    alt="Login-amico1"
                    style={{ width: "460px", height: "460px" }}
                  />
                </div>
                <div className="bottom-left-image">
                  <img
                    src="images/Vector2.png"
                    alt="Vector2"
                    className="vectbottmimg"

                  />
                </div>
              </div>
            </div>
            <div
              className="col-md-6"
              style={{
                display: "flex",
                paddingTop: "30px",
                flexDirection: "column",
                textAlign: "center",
                alignItems: "center",
                justifyContent: "center",

              }}
            >
              <div
                className="dropdowns"
                style={{ height: "calc(88vh - 25px)" }}
              >
                <h4 className="text-center">Select Country</h4>
                <p
                  className="text-center"
                  style={{
                    lineHeight: "23px",
                    paddingBottom: "16px",
                    fontWeight: "600",
                  }}
                >
                  Choose the country{" "}
                </p>
                <div
                  className="dropdown-btns"
                >

                  <input
                    type="text"
                    placeholder="Search country..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      fontWeight: "500",
                      fontSize: "20px",
                      height: "50px",
                      color: "#000",
                      borderRadius: "10px",
                      border: "1px solid #00C29B",
                      padding: "5px 14px 10px 14px",
                      width: "97%",
                      marginBottom: "20px",
                    }}
                  />
                </div>
                <div
                  className="dropdown-contents"
                  style={{
                    overflowY: "auto",
                    maxHeight: "65vh", // Adjust based on available space
                    marginTop: "10px",
                    paddingRight: "10px", // To avoid overlap with scroll bar
                    borderRadius: "10px",
                    flexGrow: 1,
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  {filteredCountries.map((country) => (
                    <div
                      key={country.id}
                      className={`dropdown-items ${selected === country.name ? "active" : ""
                        }`}
                      onClick={() => handleCountrySelect(country)}
                    >
                      <img
                        src={country.image}
                        alt={`Flag of ${country.name}`}
                        className="flag-icon"
                      />
                      <span className="fontsizep">{country.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className=" align-items-center">
                <div className=" text-center" style={{ marginTop: "30px" }}>

                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={handleContinue}
                    className="country-btn"
                    style={{
                      fontSize: "20px",
                      height: "45px",
                      textAlign: "center",
                      display: "flex",
                      marginLeft: "-11px",
                      backgroundColor: "#00C29B !important",
                    }}
                  >
                    Continue
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default SelectCountry;
