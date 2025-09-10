// import { useState } from "react";
// import { BsStar, BsStarHalf, BsStarFill } from "react-icons/bs";
// import React from "react";
// import "@fortawesome/fontawesome-free/css/all.min.css";

// const Avis = () => {
//   // Sample ratings data: [ ratingValue, percentage, count]
//   const reviews = [
//     {
//       name: "James",
//       date: "5 Sep 2024, 09:40",
//       rating: 5,
//       comment:
//         "I've been looking forward to trying for a while now, and was so glad that I did! The food was so delicious and the service was really great.",
//       response: "Response, 10 July 2024",
//     },
//     {
//       name: "Lisa",
//       date: "5 Sep 2024, 09:40",
//       rating: 5,
//       comment:
//         "I've been looking forward to trying for a while now, and was so glad that I did! The food was so delicious and the service was really great.",
//     },
//   ];

//   const totalReviews = reviews.length;

//   const averageRating = (
//     reviews.reduce((acc, review) => acc + review.rating, 0) / totalReviews
//   ).toFixed(1);

//   // Function to generate rating stars
//   // const averageRating = (rating) => {
//   //   return [...Array(5)].map((_, i) => (
//   //     <i
//   //       key={i}
//   //       className={`fa ${i < rating ? "fa-star text-warning" : "fa-star-o text-secondary"}`}
//   //     ></i>
//   //   ));
//   // };

//   return (

//     <div className="container my-5">
//       {/* Rating Summary */}
//       <div className="text-center">
//         <h1>5.0/5</h1>
//         <div className="mb-2">{reviews.name}(5)</div>
//         <p>5 avis</p>
//         <BsStarFill />
//         <BsStarHalf/>
//         <BsStar/>

//         <div className="d-flex justify-content-center">
//           <table className="table table-borderless text-start">
//             <tbody>
//             {/* {Array.from({ length: 5 }, (_, index) => {
//                     if (index + 1 <= input.rating) {
//                         return <BsStarFill onClick={() => setInput({ ...input, rating: index + 1 })} key={index} />;
//                     }
//                     if (index + 0.5 <= input.rating) {
//                         return <BsStarHalf onClick={() => setInput({ ...input, rating: index + 1 })} key={index} />;
//                     }
//                     else {
//                         return <BsStar onClick={() => setInput({ ...input, rating: index + 1 })} key={index} />;
//                     }
//                 })} */}
//               {reviews.map((reviews, index) => (
//                 <tr key={index}>
//                   <td>{reviews.value}</td>
//                   <td>
//                     <div
//                       className="progress"
//                       style={{ height: "8px", width: "150px" }}
//                     >
//                       <div
//                         className={`progress-bar ${
//                           reviews.value === 5 ? "bg-warning" : ""
//                         }`}
//                         role="progressbar"
//                         style={{
//                           width: `${reviews.percentage}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </td>
//                   <td>{reviews.count}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Rate and Review Section */}
//       <div className="text-center mt-5">
//         <h3>Rate and Reviews</h3>
//         <p>Share your experience to help others</p>
//         {/* <div>{averageRating(0)}</div> */}
//       </div>

//       {/* Reviews Section */}
//       <div className="mt-5">
//         <div className="border-bottom py-3">
//           <h5>James</h5>
//           <p className="text-muted">5 Sep 2024, 09:40</p>
//           {/* <div>{averageRating}(5)</div> */}
//           <p className="mt-2">
//             "I've been looking forward to trying for a while now, and was so
//             glad that I did! The food was so delicious and the service was
//             really great."
//           </p>
//           <div className="text-muted text-end">Response, 10 July 2024</div>
//         </div>

//         <div className="border-bottom py-3">
//           <h5>Lisa</h5>
//           <p className="text-muted">5 Sep 2024, 09:40</p>
//           {/* <div>{averageRating}(5)</div> */}
//           <p className="mt-2">
//             "I've been looking forward to trying for a while now, and was so
//             glad that I did! The food was so delicious and the service was
//             really great."
//           </p>
//         </div>
//       </div>
//       <style jsx>{`
//             .container {
//           max-width: 800px;
//           margin: auto;
//         }

//         .text-warning {
//           color: #f39c12; // Gold color for filled stars
//         }

//         .progress-bar {
//           background-color: #f39c12; // Gold for the progress bar
//         }

//         .fa-star, .fa-star-o {
//           font-size: 1.5rem;
//           margin: 0 2px;
//         }

//         .table {
//           width: auto;
//         }

//         .border-bottom {
//           border-bottom: 1px solid #ddd;
//         }

//         .text-muted {
//           color: #6c757d;
//         }

//   `}</style>
//     </div>

//   );

// };

// export default Avis;

import React from "react";
import { BsStar, BsStarFill, BsStarHalf } from "react-icons/bs";

const RateAndReviews = ({ rating, totalRatings }) => {
  const starCount = Math.round(rating); // round to the nearest integer for full stars
  const stars = Array(5)
    .fill(false)
    .map((_, index) => index < starCount);
  // Sample reviews and ratings
  const reviews = [
    {
      name: "James",
      date: "5 Sep 2024, 09:40",
      rating: 5,
      comment:
        "I've been looking forward to trying for a while now, and was so glad that I did! The food was so delicious and the service was really great.",
      response: "Response, 10 July 2024",
      heighlight: " The food was so delicious and the service was really great",
    },
    {
      name: "Lisa",
      date: "5 Sep 2024, 09:40",
      rating: 5,
      comment:
        "I've been looking forward to trying for a while now, and was so glad that I did! The food was so delicious and the service was really great.",
      response: "Response, 10 July 2024",
      heighlight: " The food was so delicious and the service was really great",
    },
  ];

  const totalReviews = reviews.length;
  const averageRating = (
    reviews.reduce((acc, review) => acc + review.rating, 0) / totalReviews
  ).toFixed(1);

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

  // const initialRating = 4.9;

  return (
    <div className="container">
      {/* Rating Summary */}
      <div className="text-center row borderbotom">
        <div className="col-md-6 borderright">
          <h1 className="fontsize" style={{ lineHeight: "50px" }}>
            {averageRating}/5
          </h1>
          <div className="mb-2 lineheight" style={{ lineHeight: "30px" }}>
            {renderStars(averageRating)}
          </div>
          <p style={{ lineHeight: "30px" }}>{totalReviews} Avis</p>
        </div>
        <div className="col-md-6" style={{ padding: "60px 35px 0px 35px" }}>
          <div className="d-flex justify-content-center">
            <table className="table table-borderless text-start">
              <tbody>
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = reviews.filter(
                    (r) => r.rating === rating
                  ).length;
                  return (
                    <tr key={rating}>
                      <td>{rating}</td>
                      <td>
                        <div
                          className="progress"
                          style={{ height: "3px", width: "326px" }}
                        >
                          <div
                            className="progress-bar bg-warning"
                            role="progressbar"
                            style={{
                              width: `${(count / totalReviews) * 100}%`,
                            }}
                          ></div>
                        </div>
                      </td>
                      <td>{count}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Rate and Review Section */}
      <div className="text-center mt-5">
        <img src="/assets/icons/image_profile_icon.png" alt="user profile" />
        <h5>Rate and Reviews</h5>
        <p>Share your experience to help others</p>
        <div>{renderStars(0)}</div>
      </div>

      {/* Reviews Section */}
      <div className="mt-5">
        {reviews.map((review, index) => (
          <div className="border-bottom py-3" key={index}>
            <h5>{review.name}</h5>
            {/* <p className="text-muted">{review.date}</p> */}
            <div>{renderStars(review.rating)}</div>
            <p className="text-muted">{review.date}</p>
            <p className="mt-2">{`"${review.comment}"`}</p>
            {review.response && (
              <div className="text-muted alignheight" style={{}}>
                {review.heighlight}
                <span className="flexitem"> {review.response}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Styles */}
      <style jsx>{`
        .flexitem {
          display: flex;
          justify-content: end;
        }
        .alignheight {
          padding: 20px 50px 12px 24px;
          width: 950px;
          height: 73px;
          background: #d9d9d97d;
        }
        .text-warning {
          color: #ffc107 !important;
          width: 35px;
          height: 50px;
        }
        .text-secondary {
          color: #6c757d !important;
          width: 41px !important;
          height: 39px !important;
        }
        .lineheight {
          font-size: 30px;
          font-weight: 600;
          line-height: 36.57px;
        }
        .fontsize {
          font-family: Montserrat;
          font-size: 30px;
          font-weight: 600;
        }
        .borderright {
          padding: 50px 0px 50px 0px;
          border-right: 2px solid #00000047;
        }
        .borderbotom {
          border-bottom: 1px solid #00000047;
        }
        .text-warning {
          color: #f39c12; /* Gold for filled stars */
          font-size: 1.5rem;
          margin-right: 4px;
        }
        .text-secondary {
          color: #ccc; /* Grey for empty stars */
          font-size: 1.5rem;
          margin-right: 4px;
        }
        .progress-bar {
          background-color: #f39c12;
        }
        .border-bottom {
          border-bottom: 1px solid #ddd;
        }
        .text-muted {
          color: #6c757d;
        }
      `}</style>
    </div>
  );
};

export default RateAndReviews;
