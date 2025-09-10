// import React from "react";
// import { TextField, InputAdornment, IconButton } from "@mui/material";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// const PhoneInputWithFlag = ({ values, handleChange, touched, errors }) => {
//   return (
//     <div className="col-lg-12 col-sm-12">
//       <div style={{ position: "relative" }}>
//         <PhoneInput
//           id="phone"
//           country={"us"}
//           disableCountryName={true}
//           value={values.phone}
//           onChange={(phone) =>
//             handleChange({ target: { name: "phone", value: phone } })
//           }
//           inputClass="custom-phone-input" // For custom styling
//           inputProps={{
//             name: "phone",
//           }}
//           dropdownClass="phone-dropdown" // For styling dropdown
//           containerClass="phone-container mb-0" // For phone input container
//           inputStyle={{
//             width: "100%",
//             paddingLeft: "70px",
//             fontSize: "16px",
//             marginBottom: "0px",
//           }}
//           buttonStyle={{
//             position: "absolute",
//             left: 8,
//             top: 1,
//             bottom: 1,
//             border: "none",
//             borderBottomLeftRadius: "5px",
//             borderTopLeftRadius: "5px",
//             backgroundColor: "#fff", // Match input background
//             width: "50px",
//             height: "47px",
//             borderRight: "1px solid #0000008A",
//           }}
//         />
//         <img
//           src="/assets/icons/image_phone.png"
//           alt="Gender Icon"
//           style={{
//             width: 24,
//             height: 24,
//             position: "absolute",
//             right: "17px",
//             top: "50%",
//             transform: "translateY(-50%)",
//             zIndex: 1,
//           }}
//         />
//       </div>
//       {touched.phone && errors.phone && (
//         <div
//           style={{
//             color: "#d32f2f",
//             marginTop: "1px",
//             fontSize: "0.75rem",
//             textAlign: "left",
//             fontFamily: "Roboto ,Helvetica, Arial ,sansSerif",
//             letterSpacing: "0.03333em",
//           }}
//         >
//           {errors.phone}
//         </div>
//       )}
//     </div>
//   );
// };

// export default PhoneInputWithFlag;

import React from "react";
import { TextField, InputAdornment } from "@mui/material";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const PhoneInputWithFlag = ({
  values,
  handleChange,
  touched,
  errors,
  setFieldValue,
  setFieldTouched,
  InputProps,
  sx,
}) => {
  return (
    <div>
      <div style={{ position: "relative" }}>
        <PhoneInput
          id="phone"
          country={"fr"}
          enableSearch
          disableCountryCode={false}
          disableCountryGuess={false}
          disableSearchIcon={false}
          value={values.phone}
          onChange={(phone, country) => {
            handleChange("phone", phone);
            handleChange("countryCode", country.countryCode);
          }}
          // onBlur={() => setFieldTouched("phone", true)}
          inputClass="custom-phone-input"
          inputProps={{
            name: "phone",
            required: false,
            autoComplete: "tel",
          }}
          sx={{
            '& .react-tel-input .country-list': {
              textAlign: 'left !important',
            }
          }}
          dropdownClass="phone-dropdown"
          containerClass="phone-container mb-0"
          inputStyle={{
            width: "100%",
            paddingLeft: "60px",
            height: "40px",
            fontSize: "0.875rem",
            borderRadius: "10px",
            border:
              touched.phone && errors.phone
                ? "1px solid #d32f2f"
                : "0.89px solid #00C29B",
            ...sx?.inputStyle,
          }}
          buttonStyle={{
            position: "absolute",
            left: 8,
            top: 1,
            bottom: 1,
            border: "none",
            borderBottomLeftRadius: "5px",
            borderTopLeftRadius: "5px",
            backgroundColor: "#fff",
            width: "50px",
            height: "48px",
            borderRight: "1px solid #0000008A",
            ...sx?.buttonStyle,
          }}
        />
        {InputProps?.endAdornment && (
          <InputAdornment
            position="end"
            style={{
              position: "absolute",
              right: "17px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 1,
            }}
          >
            {InputProps.endAdornment}
          </InputAdornment>
        )}
      </div>
      {touched.phone && errors.phone && (
        <div
          style={{
            color: "#d32f2f",
            marginTop: "1px",
            // marginLeft: "14px",
            fontSize: "0.75rem",
            textAlign: "left",
            letterSpacing: "0.03333em",
          }}
        >
          {errors.phone}
        </div>
      )}
    </div>
  );
};

export default PhoneInputWithFlag;
