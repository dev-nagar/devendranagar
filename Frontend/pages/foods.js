import React, { useState } from "react";
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { FaMinus, FaPlus } from "react-icons/fa6";
import Popup from "reactjs-popup";
import { GoDotFill } from "react-icons/go";
import { RxCross1 } from "react-icons/rx";
const burgers = [
  {
    id: 1,
    name: "Bistrot Paul Bert",
    rating: 3.5,
    distance: "10km",
    discount: "€50",
    price: "€100",
    image: "/images/burger1.png",
  },
  {
    id: 2,
    name: "Bistrot Paul Bert",
    rating: 4,
    distance: "12km",
    discount: "",
    price: "€120",
    image: "/images/burger2.png",
  },
  {
    id: 3,
    name: "Bistrot Paul Bert",
    rating: 4.5,
    distance: "8km",
    discount: "€10",
    price: "€150",
    image: "/images/burger3.png",
  },
  {
    id: 4,
    name: "Bistrot Paul Bert",
    rating: 2,
    distance: "15km",
    discount: "€90",
    price: "€200",
    image: "/images/burger1.png",
  },
];

const pizzas = [
  {
    id: 1,
    name: "Pizza Napoli",
    rating: 3.5,
    distance: "10km",
    discount: "€50",
    price: "€100",
    image: "/images/pizza1.png",
  },
  {
    id: 2,
    name: "Pizza Margherita",
    rating: 3.5,
    distance: "12km",
    discount: "€50",
    price: "€120",
    image: "/images/pizza2.png",
  },
  {
    id: 3,
    name: "Pizza Quattro Stagioni gjjglhgkgkjhkjh",
    rating: 3.5,
    distance: "8km",
    discount: "€50",
    price: "€150",
    image: "/images/pizza1.png",
  },
  {
    id: 4,
    name: "Pizza Prosciutto",
    rating: 3.5,
    distance: "15km",
    discount: "€50",
    price: "€200",
    image: "/images/pizza2.png",
  },
];

const italian = [
  {
    id: 1,
    name: "Bistrot Paul Bert",
    rating: 4,
    distance: "10km",
    discount: "€50",
    price: "€100",
    image: "/images/burger1.png",
  },
  {
    id: 2,
    name: "Bistrot Paul Bert",
    rating: 4,
    distance: "12km",
    discount: "€50",
    price: "€120",
    image: "/images/burger2.png",
  },
  {
    id: 3,
    name: "Bistrot Paul Bert",
    rating: 4,
    distance: "8km",
    discount: "€50",

    price: "€150",
    image: "/images/burger3.png",
  },
  {
    id: 4,
    name: "Bistrot Paul Bert",
    rating: 4,
    distance: "15km",
    discount: "€50",

    price: "€200",
    image: "/images/burger1.png",
  },
];

const FoodPopup = ({ selectedFood, onClose }) => {
  if (!selectedFood) return null;
  const numbers = Array.from({ length: 100 }, (_, i) => i + 1);
  return (
    <Popup open={!!selectedFood} closeOnDocumentClick onClose={onClose} modal>
      <div className="modal-overlay">
        <div className="itemModal-content">
          <div>
            <button className="close-button" onClick={onClose}>
              <RxCross1 />
            </button>
          </div>
          <div className="modal-items-detail">
            <div className="modal-content-img">
              <img src={selectedFood.image} alt={selectedFood.name} />
            </div>
            <div className="modal-content-detail">
              <div className="modal-content-detail-first">
                <h2>{selectedFood.name}</h2>
                <h5>{selectedFood.price}</h5>
                <p>Choose up to one</p>
              </div>

              <div className="modal-content-detail-second">
                <h5>Special Instructions</h5>
                <textarea
                  className="content-item-input "
                  type="text"
                  placeholder="Add a note..."
                ></textarea>

                <p>You may be charged for extra</p>
                <div className="content-item-dropdown">
                  <label htmlFor="number-dropdown"></label>
                  <select className="number-dropdown">
                    {numbers.map((number) => (
                      <option key={number} value={number}>
                        {number}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="modal-content-detail-third">
                <button className="addOrder-btn">
                  Add 1 to order <GoDotFill /> {selectedFood.price}
                </button>
                <button className="seeDetail-btn"> See details</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Popup>
  );
};

const Foods = () => {
  const [burgerCounts, setBurgerCounts] = useState(burgers.map(() => 1));
  const [pizzaCounts, setPizzaCounts] = useState(pizzas.map(() => 1));
  const [italianCounts, setItalianCounts] = useState(italian.map(() => 1));
  const [selectedFood, setSelectedFood] = useState(null);

  const handleIncrement = (index, setCounts, counts) => {
    const newCounts = [...counts];
    newCounts[index] += 1;
    setCounts(newCounts);
  };

  const handleDecrement = (index, setCounts, counts) => {
    const newCounts = [...counts];
    if (newCounts[index] > 1) {
      newCounts[index] -= 1;
    }
    setCounts(newCounts);
  };

  return (
    <>
      <Head>
        <link rel="stylesheet" href="/assets/css/foods.css" />
      </Head>
      <Layout>
        <div className="food-main-container">
          {/* {/ Burger Section /} */}

          <div className="burger-item-container">
            <h4 className="food-heading burger-heading">Burger</h4>
            <div className="food-items ">
              {burgers.map((burger, index) => (
                <div className="food-item-card" key={burger.id}>
                  <img
                    src={burger.image}
                    alt={burger.name}
                    className="food-image"
                    onClick={() => setSelectedFood(burger)}
                  />
                  <div className="food-quantity">
                    <div
                      onClick={() =>
                        handleDecrement(index, setBurgerCounts, burgerCounts)
                      }
                      className="quantity-increment"
                    >
                      <FaMinus />
                    </div>
                    <div className="quantity-amount">{burgerCounts[index]}</div>
                    <div
                      onClick={() =>
                        handleIncrement(index, setBurgerCounts, burgerCounts)
                      }
                      className="quantity-decrement"
                    >
                      <FaPlus />
                    </div>
                  </div>

                  <div className="food-item-info">
                    <div className="food-item-info-1">
                      <h5>{burger.name}</h5>
                      <div className="food-rating">
                        <p>{burger.rating}</p>
                        <div className="rate">
                          {Array.from({ length: 5 }, (_, i) => {
                            if (i < Math.floor(burger.rating)) {
                              return (
                                <span key={i} className="full-star">
                                  ★
                                </span>
                              ); // Full star
                            } else if (
                              i === Math.floor(burger.rating) &&
                              burger.rating % 1 >= 0.5
                            ) {
                              return (
                                <span key={i} className="half-star">
                                  ★
                                </span>
                              ); // Half star
                            } else {
                              return (
                                <span key={i} className="empty-star">
                                  ★
                                </span>
                              ); // Empty star
                            }
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="food-item-info-2">
                      <p>
                        <GoDotFill className="food-distance-icon" />{" "}
                        {burger.distance}
                      </p>
                      <div className="food-price">
                        {burger.discount && (
                          <p className="food-discount-price">
                            {burger.discount}
                          </p>
                        )}
                        <p className="food-original-price">{burger.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* {/ Pizza Section /} */}

          <div className="pizza-item-container">
            <h4 className="food-heading">Pizza</h4>
            <div className="food-items">
              {pizzas.map((pizza, index) => (
                <div className="food-item-card" key={pizza.id}>
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="food-image"
                    onClick={() => setSelectedFood(pizza)}
                  />
                  <div className="food-quantity">
                    <div
                      onClick={() =>
                        handleDecrement(index, setPizzaCounts, pizzaCounts)
                      }
                      className="quantity-increment"
                    >
                      <FaMinus />
                    </div>
                    <div className="quantity-amount">{pizzaCounts[index]}</div>
                    <div
                      onClick={() =>
                        handleIncrement(index, setPizzaCounts, pizzaCounts)
                      }
                      className="quantity-decrement"
                    >
                      <FaPlus />
                    </div>
                  </div>
                  <div className="food-item-info">
                    <div className="food-item-info-1">
                      <h5>{pizza.name}</h5>
                      <div className="food-rating">
                        <p>{pizza.rating}</p>
                        <div className="rate">
                          {Array.from({ length: 5 }, (_, i) => {
                            if (i < Math.floor(pizza.rating)) {
                              return (
                                <span key={i} className="full-star">
                                  ★
                                </span>
                              ); // Full star
                            } else if (
                              i === Math.floor(pizza.rating) &&
                              pizza.rating % 1 >= 0.5
                            ) {
                              return (
                                <span key={i} className="half-star">
                                  ★
                                </span>
                              ); // Half star
                            } else {
                              return (
                                <span key={i} className="empty-star">
                                  ★
                                </span>
                              ); // Empty star
                            }
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="food-item-info-2">
                      <p>
                        <GoDotFill className="food-distance-icon" />{" "}
                        {pizza.distance}
                      </p>
                      <div className="food-price">
                        {pizza.discount && (
                          <p className="food-discount-price">
                            {pizza.discount}
                          </p>
                        )}
                        <p className="food-original-price">{pizza.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* {/ Italian Section  /} */}
          <div className="italian-item-container">
            <h4 className="food-heading">Italian</h4>
            <div className="food-items">
              {italian.map((italian, index) => (
                <div className="food-item-card" key={italian.id}>
                  <img
                    src={italian.image}
                    alt={italian.name}
                    className="food-image"
                    onClick={() => setSelectedFood(italian)}
                  />
                  <div className="food-quantity">
                    <div
                      onClick={() =>
                        handleDecrement(index, setItalianCounts, italianCounts)
                      }
                      className="quantity-increment"
                    >
                      <FaMinus />
                    </div>
                    <div className="quantity-amount">
                      {italianCounts[index]}
                    </div>
                    <div
                      onClick={() =>
                        handleIncrement(index, setItalianCounts, italianCounts)
                      }
                      className="quantity-decrement"
                    >
                      <FaPlus />
                    </div>
                  </div>
                  <div className="food-item-info">
                    <div className="food-item-info-1">
                      <h5>{italian.name}</h5>
                      <div className="food-rating">
                        <p>{italian.rating}</p>
                        <div className="rate">
                          {Array.from({ length: 5 }, (_, i) => {
                            if (i < Math.floor(italian.rating)) {
                              return (
                                <span key={i} className="full-star">
                                  ★
                                </span>
                              ); // Full star
                            } else if (
                              i === Math.floor(italian.rating) &&
                              italian.rating % 1 >= 0.5
                            ) {
                              return (
                                <span key={i} className="half-star">
                                  ★
                                </span>
                              ); // Half star
                            } else {
                              return (
                                <span key={i} className="empty-star">
                                  ★
                                </span>
                              ); // Empty star
                            }
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="food-item-info-2">
                      <p>
                        <GoDotFill className="food-distance-icon" />{" "}
                        {italian.distance}
                      </p>
                      <div className="food-price">
                        {italian.discount && (
                          <p className="food-discount-price">
                            {italian.discount}
                          </p>
                        )}
                        <p className="food-original-price">{italian.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reusable Popup Component */}
        <FoodPopup
          selectedFood={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      </Layout>
    </>
  );
};

export default Foods;
