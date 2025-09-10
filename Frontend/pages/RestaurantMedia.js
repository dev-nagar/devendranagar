import Layout from "@/components/layout/Layout";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useState, useRef } from "react";
import { BsStar, BsStarFill, BsStarHalf } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";

const categories = [
  {
    id: 1,
    title: "La cabane restaurant",
    image: "/images/restaurantdt.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 2,
    title: "La cabane restaurant",
    image: "/images/cafe2.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 3,
    title: "La cabane restaurant",
    image: "/images/hotel2.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 4,
    title: "La cabane restaurant",
    image: "/images/hotel4.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 5,
    title: "La cabane restaurant",
    image: "/images/restaurantdt.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 6,
    title: "La cabane restaurant",
    image: "/images/hotel2.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 7,
    title: "La cabane restaurant",
    image: "/images/cafe2.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
];
const restaurantdata = [
  {
    id: 1,
    title: "La cabane restaurant",
    image: "/images/restaurantdt.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 1,
    title: "La cabane restaurant",
    image: "/images/restaurantdt.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 2,
    title: "La cabane restaurant",
    image: "/images/cafe2.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 3,
    title: "La cabane restaurant",
    image: "/images/hotel2.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 4,
    title: "La cabane restaurant",
    image: "/images/hotel4.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 5,
    title: "La cabane restaurant",
    image: "/images/hotel4.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 6,
    title: "La cabane restaurant",
    image: "/images/restaurantdt.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
  {
    id: 7,
    title: "La cabane restaurant",
    image: "/images/restaurantdt.png",
    rating: 5,
    number: "4.7",
    price: "200€",
    tagline: "A party de",
  },
];

const CustomArrow = ({
  className,
  style,
  onClick,
  arrowType,
  arrowSize = 3,
}) => {
  return (
    <div
      className={`${className} custom-arrow ${arrowType}`}
      style={{
        ...style,
        width: `${arrowSize}px`,
        height: `${arrowSize}px`,
        fontSize: "27px",
        webkitTextFillColor: "black",
        fontWeight: "600",
        background: "#D9D9D9",
        borderRadius: "50%",
        zIndex: "1",
        display: "inline-flex",
        justifyContent: "center",
        alignItems: "center",
        top: "40%",
        right: "16px",
      }}
      onClick={onClick}
    >
      {arrowType === "prev" ? "<" : ">"}
    </div>
  );
};

const renderStars = (rating) => {
  return [...Array(5)].map((_, i) => {
    if (i + 1 <= Math.floor(rating)) {
      return <BsStarFill className="text-warning" key={i} />;
    } else if (i + 0.5 <= rating) {
      return <BsStarHalf className="text-warning" key={i} />;
    } else {
      return <BsStar className="text-secondary" key={i} />;
    }
  });
};

const restaurant = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef();
  const dispatch = useDispatch();
  const totalSlides = categories.length; // Total items in the slider
  const slidesToShow = 4; // Number of slides to show at a time

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    nextArrow: currentSlide < totalSlides - slidesToShow && (
      <CustomArrow
        arrowType="next"
        arrowSize={40}
        onClick={() => sliderRef.current.slickNext()}
      />
    ),
    prevArrow: currentSlide > 0 && (
      <CustomArrow
        arrowType="prev"
        arrowSize={40}
        onClick={() => sliderRef.current.slickPrev()}
      />
    ),
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
  };
  return (
    <>
      <Layout>
        <div className="row" style={{ padding: "80px 20px 30px 20px" }}>
          <Slider ref={sliderRef} {...settings}>
            {categories.map((category) => (
              <div key={category.id} className="">
                <div className="grid-item">
                  <Image
                    src={category.image}
                    alt={category.title}
                    width={317}
                    height={251}
                    className="category-image"
                    style={{
                      borderRadius: "10px",
                      width: "285px",
                      height: "360px",
                    }}
                  />
                  <div style={{ paddingLeft: "10px" }}>
                    <p className="category-title">{category.title}</p>
                    <p className="category-rating">
                      {category.number}
                      {renderStars(category.rating)}
                    </p>
                    <p className="category-tagline">
                      {category.tagline}
                      <span style={{ paddingLeft: "15px" }}>
                        {category.price}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
          <div className="flexboxrest">
            {restaurantdata.map((restaurantdata) => (
              <div key={restaurantdata.id} className="">
                <div className="restaurantdata-item">
                  <Image
                    src={restaurantdata.image}
                    alt={restaurantdata.title}
                    width={317}
                    height={251}
                    className="category-image"
                    style={{
                      borderRadius: "10px",
                      width: "285px",
                      height: "360px",
                    }}
                  />
                  <div style={{ paddingLeft: "10px" }}>
                    <p className="category-title">{restaurantdata.title}</p>
                    <p className="category-rating">
                      {restaurantdata.number}
                      {renderStars(restaurantdata.rating)}
                    </p>
                    <p className="category-tagline">
                      {restaurantdata.tagline}
                      <span style={{ paddingLeft: "15px" }}>
                        {restaurantdata.price}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style jsx>{`
          .slick-prev:before,
          .slick-next:before {
            display: none !important;
          }

          .custom-arrow {
            position: absolute;
            z-index: 2;
            cursor: pointer;
            background-color: rgba(0, 0, 0, 0.7); /* Black background */
            color: white; /* White arrow */
            border-radius: 50%; /* Circular arrow */
            display: flex;
            align-items: center;
            justify-content: center;
            top: 40%; /* Center vertically */
            transform: translateY(-50%);
          }

          .custom-arrow.next {
            right: 10px; /* Position for the next arrow */
          }

          .custom-arrow.prev {
            left: 10px; /* Position for the prev arrow */
          }

          .category-image {
            border-radius: 10px;
            width: 100%; /* Ensure image adjusts to container width */
            height: auto; /* Maintain aspect ratio */
            object-fit: cover; /* Improve image appearance */
          }

          .restaurantdata-item,
          .grid-item {
            width: 285px;
            height: 440px;
            border-radius: 10px;
            text-align: center;
            overflow: hidden; /* Ensure image fits nicely */
          }

          .flexboxrest {
            display: flex;
            flex-wrap: wrap;
          }

          .slider-wrapper {
            position: relative;
          }
          .custom-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            font-size: 24px;
            padding: 8px;
            background-color: rgba(255, 255, 255, 0.7);
            border-radius: 50%;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .custom-arrow.next {
            right: -25px;
          }
          .custom-arrow.prev {
            left: -25px;
          }
          .row {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            padding: 16px;
          }

          .col-md-3 {
            flex: 0 0 calc(25% - 16px); /* 25% width for 4 columns, minus gap */
            max-width: calc(25% - 16px);
            margin-bottom: 16px;
            box-sizing: border-box;
          }

          @media (max-width: 768px) {
            .restaurantdata-item {
              margin-right: 0px;
              width: 100%;
              height: 450px;
            }
            .col-md-3 {
              flex: 0 0 calc(50% - 16px); /* 2 columns on medium screens */
              max-width: calc(50% - 16px);
            }
          }

          @media (max-width: 576px) {
            .col-md-3 {
              flex: 0 0 100%; /* 1 column on small screens */
              max-width: 100%;
            }
          }
          .restaurantdata-item {
            margin-bottom: 20px;
            margin-right: 14px;
            width: 285px;
            height: 450px;
            border-radius: 10px;
            text-align: center;
          }

          .grid-item {
            width: 285px;
            height: 450px;
            border-radius: 10px;
            text-align: center;
          }

          .category-image {
            border-radius: 10px;
          }

          .category-title {
            text-align: left;
            line-height: 25px;
            margin-top: 8px;
            font-size: 16px;
            font-weight: 600;
          }
          .category-tagline {
            text-align: left;
            line-height: 22px;
            font-size: 16px;
            font-weight: 500;
          }
          .category-rating {
            display: flex;
            text-align: left;
            line-height: 22px;
            font-size: 16px;
            font-weight: 500;
          }
        `}</style>
      </Layout>
    </>
  );
};

export default restaurant;
