// pages/sponsorship.js
import Layout from "@/components/layout/Layout";
import React from "react";
// import "./sponsorship.css"; // Link your CSS file

const Sponsorship = () => {
  return (
    <Layout>
      <div className="sponsorship-container mt-50">
        <div className="sponsorship-card">
          <h1 className="sponsorship-title">Money Win</h1>
          <div className="sponsorship-boxpadd">
            <div className="sponsorship-section">
              <h2 className="sponsorship-subtitle">Sponsorship earnings</h2>
              <div className="sponsorship-wallet">
                <h3>Your wallet</h3>
                <p className="sponsorship-wallet-amount">12,84 €</p>
              </div>
            </div>

            <p className="sponsorship-description">
              Sponsorship earnings can be used directly in the marketplace to
              pay for products or services. You can use it.
            </p>

            <div className="sponsorship-details">
              <p>
                <strong className="sponsorship-st">
                  Total amount of money earned:
                </strong>{" "}
                <span className="sponsorship-highlight">43,10 €</span>
              </p>
              <p className="sponsorship-note">
                The money you have earned from the beginning thanks to
                sponsorship. Cannot be used.
              </p>
              <p>
                <strong className="sponsorship-st">
                  You made your friends win:
                </strong>{" "}
                <span className="sponsorship-highlight">213,40 €</span>
              </p>
              <p className="sponsorship-message">
                The money your friends made thanks to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Sponsorship;
