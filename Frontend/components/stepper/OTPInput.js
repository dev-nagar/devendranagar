import React, { useState, useRef } from "react";

const OTPInput = ({ length = 5, handleComplete, touched, errors }) => {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const { value } = e.target;

    if (value.match(/^\d$/)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < length - 1) {
        inputs.current[index + 1].focus();
      } else if (handleComplete) {
        handleComplete(newOtp.join(""));
      }
    }

    if (value === "" && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", justifyContent: "center" }}>
        {otp.map((_, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            value={otp[index]}
            onChange={(e) => handleChange(e, index)}
            ref={(el) => (inputs.current[index] = el)}
            style={{
              width: "50px",
              height: "54px",
              margin: "0px 7px 0px 0px",
              textAlign: "center",
              fontSize: "18px",
              border: "1px solid #00C29B",
              borderRadius: "10px",
            }}
          />
        ))}
      </div>
      {touched && errors && (
        <div style={{ color: "red", marginTop: "10px" }}>{errors}</div>
      )}
    </div>
  );
};

export default OTPInput;
