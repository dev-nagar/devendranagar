import React from "react";
import { useRouter } from "next/router";

const Appointment = () => {
  const router = useRouter();

const handleClick = () => {
  router.push("/productService/onSiteService");
}

  const dates = [
    { label: "Today", date: "20 Sep" },
    { label: "Tomorrow", date: "21 Sep" },
    { label: "Sunday", date: "22 Sep" },
    { label: "Monday", date: "23 Sep" },
    { label: "Tuesday", date: "24 Sep" },
    { label: "Wednesday", date: "25 Sep" },
    { label: "Thursday", date: "26 Sep" },
    { label: "Friday", date: "27 Sep" },
    { label: "Saturday", date: "28 Sep" },
    { label: "Sunday", date: "29 Sep" },
    { label: "Monday", date: "1 Oct" },
  ];

  const timeSlots = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
  ];

  const services = [
    {
      name: "Nail Art",
      price: "$45",
      time: "35 min",
      image: "/images/nail_Preview.jpeg",
    },
    {
      name: "Body Massage",
      price: "$50",
      time: "40 min",
      image: "/images/hai3.png",
    },
    {
      name: "Hair Cut",
      price: "$45",
      time: "20 min",
      image: "/images/hair.png",
    },
    {
      name: "Tattoo",
      price: "$45",
      time: "35 min",
      image: "/images/Stock_Preview.jpeg",
    },
    {
      name: "Facial",
      price: "$45",
      time: "35 min",
      image: "/images/haircut.png",
    },
    {
      name: "Piercing",
      price: "$35",
      time: "15 min",
      image: "/images/Red-Sauce-Pasta.png",
    },
  ];

  return (
    <div className=" ">
      <h2 className=" spot-heading">Appointment</h2>

      {/* Date Selection */}
      <h5 className="flexicon-text">
        <img src="/assets/icons/image_calender.png" /> Date
      </h5>
      <div className="d-flex flex-wrap mb-4">
        {dates.map((date, index) => (
          <button key={index} className="btn me-2 mb-2 paddwidt">
            <p className="fontsizew">
              {date.label} <br /> {date.date}
            </p>
          </button>
        ))}
      </div>

      {/* Time Slot Selection */}
      <h5 className="flexicon-text">
        <img src="/images/image_clock.png" />
        Time Slot
      </h5>
      <div className="d-flex flex-wrap mb-4">
        {timeSlots.map((slot, index) => (
          <button key={index} className="btn me-2 mb-2 paddwidt">
            {slot}
          </button>
        ))}
      </div>

      {/* Services & Rate */}
      <h5>Services & Rate</h5>
      <div className="row">
        {services.map((service, index) => (
          <div key={index} className="appointment mb-4">
            <div className="card">
              <img
                src={service.image}
                className="card-img-top"
                alt={service.name}
                style={{ height: "150px", objectFit: "cover",cursor:"pointer" }}
                onClick={handleClick}
              />
              <div className="card-body">
                <h6>{service.name}</h6>
                <div className="dflexjustfy">
                  <p className="mb-1">{service.price}</p>
                  <p className="text-muted">{service.time}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
      .flexicon-text{
          align-items: center;
          display: flex;
          gap : 5px;
       }
      .spot-heading{
          text-align: left;
         font-size: 20px;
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
          width: 15%;
           display: flex;
         flex-wrap: wrap;
        }
        .card {
          width: 195px;
        }
        .dflexjustfy {
          display: flex;
          justify-content: space-between;
        }
        @media (max-width: 768px) {
          .card {
            width: 100%;
          }
          .appointment {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Appointment;
