import Layout from "@/components/layout/Layout";
import React, { useState } from "react";
import { BsStar, BsStarFill } from "react-icons/bs";

const serviceReviews = () => {
  const [userRating, setUserRating] = useState(0);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [photos, setPhotos] = useState([]);

  const handleStarClick = (index) => {
    setUserRating(index + 1);
  };

  const handleRatingChange = (newRating) => {
    setRating(newRating);
  };

  // Function to handle review text input
  const handleReviewChange = (event) => {
    setReviewText(event.target.value);
  };

  // Function to handle photo uploads (Placeholder - implement real logic)
  const handlePhotoUpload = (newPhotos) => {
    setPhotos([...photos, ...newPhotos]);
  };

  return (
    <Layout>
      <div className="p-30">
        <h3 className="text-center pt-50 service-rating">
          Service Ratings and Reviews
        </h3>

        {/* Review Section */}
        <div className="review-card d-flex align-items-center p-3 mb-4">
          <img
            src="/assets/Profileimg/profile.jpeg"
            alt="profile"
            className="rounded-circle me-3"
            style={{ width: "61.25px", height: "62.1px" }}
          />
          <div>
            <h5 className="service-ratings mb-0">Sarah Johnson</h5>
            <div className="d-flex align-items-center">
              {[...Array(5)].map((_, i) => (
                <BsStarFill
                  key={i}
                  className={i < 4 ? "text-warning" : "text-secondary"}
                />
              ))}
            </div>
            <p className="mb-0 pt-10">
              Amazing experience! The deep tissue massage was exactly what I
              needed. The therapist was professional and attentive.
            </p>
          </div>
        </div>
        <h5 className="text-left">How was your experience?</h5>
        <div className="rating text-center">
          {/* Add logic for displaying star icons here */}
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`star ${i + 1 <= rating ? "active" : ""}`}
              onClick={() => handleRatingChange(i + 1)}
            >
              <BsStarFill className="star-icon" />
            </span>
          ))}
        </div>
        {/* Rating Input */}
        <div className="review-form">
          <h5>Write Your Review</h5>
          <textarea
            placeholder="Share Your experience"
            value={reviewText}
            onChange={handleReviewChange}
          />

          <div className="add-photos">
            <h5>Add Photos (Optional)</h5>

          </div>


          <div className="rating-review-box">
            <img src="/assets/icons/camera.png" className="rating-camera-img" />
          </div>
        </div>
        <style jsx>{`
          .rating-camera-img {
            width: 50px;
            height: 50px;
          }
          .rating-review-box {
            display: flex;
            justify-content: center;
            align-items: center;
            text-align: center;
            width: 154px;
            height: 140px;
            background: #ffffff;
            border: 1px solid #d9d9d9;
          }
          .review-form {
            padding: 20px;
            background: #c2c2c20d;
          }

          .rating {
            justify-content: center;
            display: flex;
            margin-bottom: 10px;
          }

          .star {
            font-size: 24px;
            cursor: pointer;
            color: #ccc;
          }

          .star.active {
            color: #ffcc00; /* Gold color for active stars */
          }

          textarea {
            width: 100%;
            height: 100px;
            margin-bottom: 10px;
            padding: 10px;
            border: 1px solid #d9d9d9;
            border-radius: 4px;
          }

          .add-photos {
            margin-bottom: 10px;
          }

          button {
            padding: 10px 15px;
            background-color: #0070f3;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
          }

          button:hover {
            background-color: #005bb5;
          }
          service-ratings p {
            font-size: 16px;
            font-weight: 500;
            line-height: 22.38px;
            text-align: left;
          }
          service-ratings h5 {
            font-size: 18px;
            font-weight: 500;
            line-height: 26.82px;
            text-align: left;
          }
          service-rating h1 {
            font-size: 26px;
            font-weight: 600;
            line-height: 36.57px;
          }
          .star {
            font-size: 2rem;
            margin-right: 5px;
          }
          .upload-box {
            height: 100px;
            background-color: #c2c2c20d;
          }
          .review-card {
            background-color: #c2c2c20d;
          }
        `}</style>
      </div>
    </Layout>
  );
};

export default serviceReviews;
