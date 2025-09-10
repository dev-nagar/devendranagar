import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRouter } from "next/router";
import axios from "axios";

const CustomArrow = ({ className, style, onClick, arrowType, visible }) => {
  return (
    <div
      className={`${className} custom-arrow ${arrowType}`}
      style={{
        ...style,
        width: "40px",
        height: "40px",
        fontSize: "24px",
        color: "#000",
        background: "#D9D9D9",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1,
        top: "50%",
        transform: "translateY(-50%)",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: "opacity 0.3s ease",
        cursor: "pointer",
        // cursor: visible ? 'pointer' : 'default',
      }}
      // onClick={visible ? onClick : undefined}
      onClick={onClick}
    >
      {arrowType === "prev" ? "<" : ">"}
    </div>
  );
};

const CategoryList = ({ activeCategory, onCategoryChange = () => { } }) => {
  const sliderRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);
  const [hasFetched, setHasFetched] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const getSlidesToShow = () => {
    if (!windowWidth) return 6;
    if (windowWidth < 576) return 3;
    if (windowWidth < 768) return 4;
    if (windowWidth < 1024) return 5;
    // return 6;
  };

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToScroll: 1,
    slidesToShow: getSlidesToShow(),
    nextArrow: <CustomArrow arrowType="next" visible={currentSlide < totalSlides - getSlidesToShow()} />,
    prevArrow: <CustomArrow arrowType="prev" visible={currentSlide > 0} />,
    beforeChange: (oldIndex, newIndex) => {
      setCurrentSlide(newIndex);
    },
    afterChange: (current) => {
      setCurrentSlide(current);
    },
    onInit: () => setInitialized(true),
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      // if (sliderRef.current) {
      //   setTotalSlides(sliderRef.current.innerSlider.state.slideCount);
      // }
    };

    if (typeof window !== 'undefined') {
      setWindowWidth(window.innerWidth);
      window.addEventListener('resize', handleResize);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', handleResize);
      }
    };
  }, []);

  useEffect(() => {
    if (sliderRef.current && categories.length > 0) {
      setTotalSlides(categories.length);
    }
  }, [categories, windowWidth]);

  const fetchCategories = async () => {
    // if (hasFetched) return;
    if (categories.length > 0) return;


    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        "https://api.pealrstreet.com/api/v1/admin/categories-list/"
      );

      let categoriesData = [];
      if (Array.isArray(response.data)) {
        categoriesData = response.data;
      } else if (response.data?.data && Array.isArray(response.data.data)) {
        categoriesData = response.data.data;
      } else {
        throw new Error("Unexpected API response format");
      }

      // Ensure each category has an id and name
      const formattedCategories = categoriesData.map(category => ({
        id: category.id || category._id || Math.random().toString(36).substr(2, 9),
        name: category.name || category.title || "Unnamed Category"
      }));

      setCategories(formattedCategories);
      setHasFetched(true);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategoryClick = (category) => {
    // Pass both category name and ID to the parent component
    onCategoryChange({
      name: category.name,
      id: category.id
    });
  };

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <div className="TabButtons-slide-tab w-full py-6 pb-30 pt-30">
      <div className="tabs-containers" style={{ position: 'relative', padding: '0 30px 0px 40px' }}>
        <Slider ref={sliderRef} {...settings} key={`slider-${windowWidth}-${categories.length}`}>
          {categories.map((category) => (
            <div key={category.id} style={{ padding: "0 8px" }}>
              <button
                className={`tab-button ${activeCategory?.id === category.id ? "active" : ""}`}
                onClick={() => handleCategoryClick(category)}
                style={{
                  color: "#000",
                  fontSize: "16px",
                  fontWeight: "500",
                  fontFamily: "Montserrat",
                  padding: "10px 20px",
                  width: "100%",
                  height: "auto",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.3s ease",
                }}
              >
                <span
                  className={`tab-span ${activeCategory?.id === category.id ? "active" : ""}`}
                  style={{
                    fontFamily: "Montserrat",
                    fontSize: windowWidth < 768 ? "16px" : "24px",
                    fontWeight: 500,
                    lineHeight: "1.5",
                    paddingBottom: "8px",
                  }}>
                  {category.name}
                </span>
              </button>
            </div>
          ))}
        </Slider>

        {categories.length > getSlidesToShow() && (
          <button
            onClick={toggleShowAll}
            style={{
              position: 'absolute',
              right: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              background: '#00C29B',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              padding: '5px 10px',
              cursor: 'pointer'
            }}
          >
            {showAll ? 'Show Less' : 'Show All'}
          </button>
        )}
      </div>
      <style jsx global>{`
        .slick-slide {
          width: 190px !important;
        }
        .slick-slide > div {
          width: 190px !important;
        }
        .slick-list {
         overflow: visible !important;
        }
      `}</style>

      <style jsx>{`
        .tabs-containers {
          justify-content: center;
          border-bottom: 3px solid #00000038;
          margin: 0 -8px;
        }
        .slick-list {
          overflow: hidden;
          margin: 0 -8px;
          padding: 8px 0;
        }
        .slick-slide > div {
          padding: 0 8px;
        }
        .tab-button {
          border: none;
          background: none;
        }
        .tab-span.active {
          transition: smooth;
          border-bottom: 6px solid #00C29B;
        }
        .slick-next {
          right: 0;
        }
        .slick-prev {
          left: 0;
        }
        @media (max-width: 768px) {
          .slick-next {
            right: -5px;
          }
          .slick-prev {
            left: -25px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CategoryList;