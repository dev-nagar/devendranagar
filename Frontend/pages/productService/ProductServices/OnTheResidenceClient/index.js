"use client"; // Use this for Next.js App Router

import { Button } from "@mui/material";
import React, { useState } from "react";
import { SquareParking } from "lucide-react";

const ResidenceClient = () => {
  const [paymentMethod, setPaymentMethod] = useState("");

  return (
    <div className="residence-box">
      <h5>Specify Your Home Address</h5>
      <div className="searchdiv mt-20">
        <label>Home Address</label>
        <input
          className="bordesch"
          type="text"
          placeholder="123 Main St, Springfield"
        />
      </div>

      <h5 className="mt-4">Advance Payment</h5>
      <div className="paymentdiv mt-3">
        <label>Payment Method</label>
        <select
          className="lablsearch"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="" disabled>Select Payment Method</option>
          <option value="credit-card">Credit Card</option>
          <option value="paypal">PayPal</option>
          <option value="apple-pay">Apple Pay</option>
        </select>
      </div>

      <div className="searchdiv">
        <label>Amount</label>
        <input className="lablsearch" type="text" placeholder="Enter amount" />
      </div>

      <div className="mt-4 mb-4">
        <Button
          variant="contained"
          fullWidth
          type="submit"
          className="paybtn"
          background="black"
          sx={{background:"black"}}
        >
          Pay Now
        </Button>
      </div>

      <div>
        <h6 className="section-title">Additional Information</h6>
        <div className="additional-info">
          <div className="info-item">
            <SquareParking size={32} />
            <div>
              <h6>Parking Location</h6>
              <p>Street parking available</p>
            </div>
          </div>
          <div className="info-item">
            <img
              src="/assets/icons/building-elvetor.png"
              alt="Elevator"
              className="elevator-icon"
            />
            <div>
              <h6>Elevator Availability</h6>
              <p>Elevator in building</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          max-width: 600px;
          margin: auto;
          padding: 20px;
        }
        .searchdiv, .paymentdiv {
          width: 100%;
          margin-bottom: 15px;
        }
        .lablsearch, .bordesch {
          width: 100%;
          padding: 12px;
          border: 1px solid #ccc;
          border-radius: 5px;
          background: #f9f9f9;
        }
        .paybtn {
          background: #000;
          color: #fff;
          font-size: 18px;
          font-weight: bold;
          border-radius: 8px;
          padding: 12px;
        }
        .additional-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-top: 10px;
        }
        .info-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .elevator-icon {
          width: 42px;
          height: 32px;
        }

        /* Responsive Styles */
        @media (max-width: 768px) {
          .container {
            max-width: 90%;
            padding: 15px;
          }
          .paybtn {
            font-size: 16px;
            padding: 10px;
          }
          .additional-info {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ResidenceClient;
