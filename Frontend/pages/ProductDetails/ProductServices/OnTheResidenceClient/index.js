import { Button } from "@mui/material";
import React from "react";
import { SquareParking } from "lucide-react";

const ResidenceClient = () => {
  return (
    <div className="">
      <h5 className="mb-4">Specify Your Home Address</h5>
      <div className="searchdiv">
        <label>Home Address</label>
        <input className="bordesch" type="text" placeholder="Search..." />
      </div>
      <h5 className="mt-4">Advance Payment</h5>

      <div className="searchdiv">
        <label>Amount</label>
        <input className="lablsearch" type="text" placeholder="Search..." />
      </div>
      <div className="mt-4 mb-4">
        {/* <Button className="widhtd">Pay Now</Button> */}
        <Button
          variant="contained"
          color="black"
          fullWidth
          type="submit"
          className="paybtn"
          style={{
            fontSize: "20px",
            borderRadius: "5px",
            fontWeight: "600",
            fontFamily: "Montserrat",
            background: "#000",
            color: "#fff",
          }}
        >
          Pay Now
        </Button>
      </div>
      <div>
        <h6>Additional information </h6>
        <div className="mt-2 d-flex">
          <div className="">
            <SquareParking />
            <h6>Parking location</h6>
            <p>Street parking available</p>
          </div>
          <div className="">
            <SquareParking />
            <h6>Elevetor availability</h6>
            <p>Elevetor in building</p>
          </div>
        </div>
      </div>
      <style jsx>{`
        .paybtn {
          color: #ffff;
          background: #000;
          border-radius: 10px;
          font-size: 14px;
          line-height: 30px;
          font-weight: 700;
        }
        .widhtd {
          height: 61px !important;
          top: 906px !important;
          left: 354px !important;
          gap: 0px !important;
          border-radius: 5px 0px 0px 0px !important;
          opacity: 0px !important;
          width: 100% !important;
          background: #000000 !important;
        }
        .lablsearch {
          width: 100%;
          border: 1px solid #0000001c;
          padding: 10px;
          border-radius: 1px;
          background: #d9d9d97d;
        }
        .searchdiv {
          width: 100%;
        }
        .bordesch {
          width: 100%;
          border: 1px solid #0000001c;
          padding: 10px;
          border-radius: 1px;
        }
        .fontsizew {
          font-family: Montserrat;
          font-size: 12px;
          font-weight: 400;
          line-height: 14.63px;
          text-align: center;
          text-underline-position: from-font;
          text-decoration-skip-ink: none;
        }
        .paddwidt {
          border: 1px solid #00000021;
          width: 110px;
          height: 38px;
          padding: 0px 0px 0px 0px;
        }
        .appointment {
          width: 22%;
        }
        .card {
          width: 195px;
        }
        .dflexjustfy {
          display: flex;
          justify-content: space-between;
        }
      `}</style>
    </div>
  );
};

export default ResidenceClient;
