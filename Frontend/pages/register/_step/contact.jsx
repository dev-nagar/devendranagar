import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import { MdEmail } from "react-icons/md";
import { checkUseremailRequest } from "@/store/auth/checkUserEmail/action";
import { useDispatch, useSelector } from "react-redux";
import { Check } from "@mui/icons-material";
import { useRouter } from "next/router";
import { ChevronLeft } from "lucide-react";

const ContactSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
      "Invalid email format"
    )
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Password must contain at least\n" +
        "One uppercase letter\n," +
        "One lowercase letter\n," +
        "One number\n," +
        "One special character"
    ),

  rePassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

const dotStyle = {
  width: "12px",
  height: "12px",
  borderRadius: "50%",
  backgroundColor: "#00C29B",
  display: "inline-block",
};

const lineStyle = {
  flexGrow: 1,
  height: "3px",
  backgroundColor: "#00C29B",
};

const activeDotStyle = {
  ...dotStyle,
  backgroundColor: "#00C29B",
};

const Contact = ({ data, onFormDataChange, onNext, step }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const [Email, setEmail] = useState("");
  const [localError, setLocalError] = useState(null);
  const [localResponse, setLocalResponse] = useState(null);
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, response, error } = useSelector((state) => {
    return state.checkUserEmail;
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleRePasswordVisibility = () => {
    setShowRePassword(!showRePassword);
  };

  const handleSignup = (values) => {
    onFormDataChange(values);
    onNext();
    if (localResponse) {
      onFormDataChange(values);
      onNext();
    } else {
    }
  };

  const handleUseremailChange = (Email) => {
    setLocalResponse(null);
    setLocalError(null);

    const payload = {
      email: Email,
    };

    setEmail(Email);
    if (Email) {
      dispatch(checkUseremailRequest(payload));
    }
  };

  useEffect(() => {
    if (error) {
      setLocalError(error);
    }
    if (response) {
      setLocalResponse(response);
    }
  }, [error, response]);

  const handleButtonClick = () => {
    router.push("/login");
  };
  const redirecrHomePage = () => {
    router.push("/reels");
  };
  return (
    <>
      <Layout>
        <PageHead headTitle={"Register"} />
        <div className="row">
          <section className="banner-contact">
            <div className="mobile-hide-image">
              <div
                className="marketplace-logo"
                onClick={redirecrHomePage}
                style={{ cursor: "pointer" }}
              >
                <img
                  src="/assets/Images/market-place-logo-new.png"
                  alt="Logo"
                  width={200}
                />
              </div>
              <div className="bottom-left-image">
                <img
                  src="images/Vector2.png"
                  alt="Vector2"
                  style={{ marginBottom: "-5px", maxWidth: "50%" }}
                />
              </div>
              <div className="top-right-image">
                <img
                  src="images/Vector2.png"
                  alt="Vector2"
                  style={{
                    maxWidth: "30%",
                    transform: "rotate(180deg)",
                  }}
                />
              </div>
            </div>

            <div className="contact-form-container">
              <div
                style={{
                  position: "relative",
                  marginBottom: "20px",
                  height: "40px",
                }}
              >
                <ChevronLeft
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    zIndex: 1
                  }}
                  onClick={handleButtonClick}
                />
                <h3
                  className="color-brand-1"
                  style={{
                    textAlign: "center",
                    margin: 0,
                    position: "absolute",
                    width: "100%",
                    left: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 0
                  }}
                >
                  Sign up
                </h3>
              </div>

              <div className="stepper-container">
                <div className="stepper">
                  <span style={dotStyle}></span>
                  <div style={lineStyle}></div>
                  <span style={dotStyle}></span>
                </div>
                <div className="stepper-labels">
                  <p>Authentication</p>
                  <p>Personal Details</p>
                </div>
              </div>
              <Formik
                initialValues={{
                  email: "",
                  password: data?.password || "",
                  rePassword: data?.rePassword || "",
                }}
                validationSchema={ContactSchema}
                onSubmit={handleSignup}
              >
                {({ errors, touched, handleChange, handleBlur, values }) => (
                  <Form>
                    <div className="form-group pt-20">
                      <label htmlFor="email">Email</label>
                      <TextField
                        className="login-textfield"
                        id="email"
                        fullWidth
                        name="email"
                        variant="outlined"
                        placeholder="Enter email"
                        value={values.email}
                        onChange={(e) => {
                          handleChange(e);
                          setEmail(e.target.value);
                        }}
                        onBlur={(e) => {
                          handleBlur(e);
                          handleUseremailChange(values.email);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleUseremailChange(values.email);
                          }
                        }}
                        error={touched.email && Boolean(errors.email)}
                        helperText={touched.email && errors.email}
                        sx={{
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                          },
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                            "& fieldset": {
                              borderColor: "#00C29B",
                            },
                            "&:hover fieldset": {
                              borderColor: "#00C29B",
                            },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton>
                                <MdEmail color="#06D6A0" />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                      <div>
                        <p
                          style={{
                            color: "#00C29B",
                            fontWeight: "600",
                            textAlign: "start",
                            display: "flex",
                            marginBottom: "0rem !important",
                          }}
                        >
                          {loading && <p>Loading...</p>}
                          {localResponse && (
                            <div style={{ marginBottom: "0rem !important" }}>
                              <IconButton
                                style={{
                                  color: "#00C29B",
                                  size: "37px",
                                  height: "33px",
                                  width: "20px",
                                  paddingRight: "13px",
                                }}
                              >
                                <Check color="#00C29B" />
                              </IconButton>
                              {localResponse}
                            </div>
                          )}
                          {localError && (
                            <div
                              style={{ color: "#d32f2f", fontWeight: "400" }}
                            >
                              {localError}
                            </div>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <TextField
                        className="login-textfield"
                        fullWidth
                        id="password"
                        name="password"
                        placeholder="Enter password"
                        type={showPassword ? "text" : "password"}
                        variant="outlined"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.password && Boolean(errors.password)}
                        helperText={touched.password && errors.password}
                        sx={{
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                          },
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={togglePasswordVisibility}>
                                {showPassword ? (
                                  <GoEyeClosed color="#06D6A0" />
                                ) : (
                                  <GoEye color="#06D6A0" />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="rePassword">Confirm Password</label>
                      <TextField
                        className="login-textfield"
                        fullWidth
                        id="rePassword"
                        name="rePassword"
                        placeholder="Enter confirm password"
                        type={showRePassword ? "text" : "password"}
                        variant="outlined"
                        value={values.rePassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.rePassword && Boolean(errors.rePassword)}
                        helperText={touched.rePassword && errors.rePassword}
                        sx={{
                          "& .MuiFormHelperText-root": {
                            marginLeft: "0px",
                            marginRight: "0px",
                          },
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={toggleRePasswordVisibility}>
                                {showRePassword ? (
                                  <GoEyeClosed color="#06D6A0" />
                                ) : (
                                  <GoEye color="#06D6A0" />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </div>

                    <button className="login-page-loginBtn" type="submit">
                      Continue
                    </button>
                  </Form>
                )}
              </Formik>
              <div className="register-btn-login">
                Already have an account ?
                <p
                  style={{ color: "#00C29B", cursor: "pointer" }}
                  onClick={handleButtonClick}
                >
                  Login
                </p>
              </div>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

export default Contact;
