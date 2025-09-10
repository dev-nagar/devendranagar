"use client";

import React, { useState, useEffect, useRef } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import PageHead from "@/components/layout/PageHead";
import {
  TextField,
  Container,
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Divider,
} from "@mui/material";
import PhoneInputWithFlag from "@/components/helper/PhoneInputWithFlag";
import {
  profileVerificationRequest,
  getVerifyStatus,
  uploadDocumentRequest,
} from "@/store/auth/profileVerification/action";
import { profileOtpVerify } from "@/store/auth/profileOtpVerification/action";
import { resendOtp } from "@/store/auth/profileOtpResend/action";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import SidebarUser from "./sidebarUser";
import HeaderUser from "@/pages/header/Header";
import UserFooter from "@/pages/footer/Footer";
import UploadIcon from "@mui/icons-material/Upload";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
const ForgotSchema = Yup.object()
  .shape({
    email: Yup.string()
      .trim()
      .email(i18next.t("profileVerification.invalidEmail"))
      .nullable()
      .notRequired(),
    phone: Yup.string()
      .matches(/^\+?[0-9\s\-]+$/, i18next.t("profileVerification.phoneInvalid"))
      .nullable()
      .notRequired(),
  })
  .test(
    i18next.t("profileVerification.emailOrPhone"),
    i18next.t("profileVerification.emailOrPhone"),
    function (value) {
      const { email, phone } = value || {};
      const hasEmail = !!email;
      const hasPhone = !!phone;
      return (hasEmail || hasPhone) && !(hasEmail && hasPhone);
    }
  );

const OtpSchema = Yup.object({
  otp: Yup.string()
    .length(6, "OTP must be exactly 6 digits")
    .matches(/^\d+$/, "OTP must contain only numbers")
    .required("OTP is required"),
});

const ProfileVerification = () => {
  const {t}=useTranslation();
  const dispatch = useDispatch();
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [idcard, setIdCard] = useState(null);
  const [file, setFile] = useState(null);
  const [phoneStatus, setPhoneStatus] = useState(false);
  const [emailStatus, setEmailStatus] = useState(false);
  const [openOtpDialog, setOpenOtpDialog] = useState(false);
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [otpTarget, setOtpTarget] = useState({ value: "", type: "" });
  const dummyImage = "/dummy.png";
  const userData = localStorage.getItem("Authuserdetails");
  const parsedData = JSON.parse(userData);
  const id = parsedData?.user?.id;
  const [loading, setLoading] = useState({
    verification: false,
    otp: false,
    resend: false,
    status: false,
  });
  const inputs = useRef([]);
  useEffect(() => {
    setLoading((prev) => ({ ...prev, status: true }));
    dispatch(
      getVerifyStatus((response, error) => {
        setLoading((prev) => ({ ...prev, status: false }));
        if (response?.statusCode === 200) {
          setPhone(response?.phone?.phone || "");
          setEmail(response?.email?.email || "");
          setIdCard(response?.idcard?.idcard || null);
          setPhoneStatus(response?.phone?.phone_verified || false);
          setEmailStatus(response?.email?.email_verified || false);
        }
        if (error) {
          toast.error(error.message || "Failed to fetch verification status");
        }
      })
    );
  }, [dispatch]);

  const handleOtpChange = (e, index) => {
    const { value } = e.target;

    if (value.match(/^\d$/)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < 5 && value) {
        inputs.current[index + 1].focus();
      }
    } else if (value === "") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);

      if (index > 0) {
        inputs.current[index - 1].focus();
      }
    }
  };

  const handleOtpVerify = async () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 6) {
      toast.error("Please enter a complete 6-digit OTP");
      return;
    }

    setLoading((prev) => ({ ...prev, otp: true }));
    const payload = {
      email: otpTarget?.type === "email" ? otpTarget?.value : "",
      phone: otpTarget?.type === "phone" ? otpTarget?.value : "",
      otp: otpValue,
      verificationType: otpTarget?.type,
    };

    dispatch(
      profileOtpVerify(payload, (response, error) => {
        setLoading((prev) => ({ ...prev, otp: false }));
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          setOpenOtpDialog(false);
          setOtp(Array(6).fill(""));
          dispatch(
            getVerifyStatus((response, error) => {
              if (response?.statusCode === 200) {
                setPhone(response?.phone?.phone || "");
                setEmail(response?.email?.email || "");
                setPhoneStatus(response?.phone?.phone_verified || false);
                setEmailStatus(response?.email?.email_verified || false);
                setIdCard(response?.idcard?.idcard || null);
              }
            })
          );
        } else {
          toast.error(response?.message || "OTP verification failed");
        }
      })
    );
  };

  const handleResend = (event) => {
    event.preventDefault();
    setLoading((prev) => ({ ...prev, resend: true }));
    const payload = {
      [otpTarget.type]: otpTarget.value,
    };
    dispatch(
      resendOtp(payload, (response, error) => {
        setLoading((prev) => ({ ...prev, resend: false }));
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
        } else {
          toast.error(error?.message || "Failed to resend OTP");
        }
      })
    );
  };

  const handleOtpCancel = () => {
    setOpenOtpDialog(false);
    setOtp(Array(6).fill(""));
  };

  const handleClick = (type, value) => {
    if (!value) {
      toast.error(`Please enter a valid ${type}`);
      return;
    }

    setLoading((prev) => ({ ...prev, verification: true }));
    const payload = {
      [type]: value,
    };
    dispatch(
      profileVerificationRequest(payload, (response, error) => {
        setLoading((prev) => ({ ...prev, verification: false }));
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response?.message);
          setOtpTarget({ value, type });
          setOpenOtpDialog(true);
        } else {
          toast.error(error?.message || "Verification request failed");
        }
      })
    );
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setIdCard(reader.result);
      setFile(selectedFile);
      sendUpdate(selectedFile);
    };
    reader.readAsDataURL(selectedFile);
  };

  const sendUpdate = (file) => {
    const formData = new FormData();
    formData.append("identityCardImage", file);

    dispatch(
      uploadDocumentRequest(id, formData, (response, error) => {
        console.log("response ", response);
        if (response?.statusCode === 200) {
          toast.success("Document Upload succesfully");
        }
      })
    );
  };

  return (
    <>
      <PageHead headTitle="Profile Verification" />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container maxWidth="lg" className="container-main">
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            className="mt-4"
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: 700,
              }}
            >
              <Typography
                align="center"
                sx={{ mb: 1, fontWeight: "700", fontSize: { md: "22px", sm: "20px", xs: "18px" } }}>
                {t("profileVerification.title")}
              </Typography>
              <Typography
                variant="body1"
                align="center"
                sx={{ mb: 3, color: "text.secondary", fontSize: { md: "18px", sm: "16px", xs: "16px" } }}
              >
                {t("profileVerification.chooseMethod")}
              </Typography>
              <Formik
                initialValues={{ email: email || "", phone: phone || "" }}
                enableReinitialize={true}
                validationSchema={ForgotSchema}
              >
                {({ errors, touched, handleChange, handleBlur, values }) => (
                  <Form>
                    <Box sx={{ mb: 3 }}>
                      <Typography htmlFor="phone" sx={{ fontSize: { md: "18px", sm: "18px", xs: "16px" } }}>
                          {t("profileVerification.enterPhone")}
                      </Typography>
                      <PhoneInputWithFlag
                        values={values}
                        id="phone"
                        name="phone"
                        handleChange={handleChange}
                        touched={touched}
                        errors={errors}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                            height: "50px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                          },
                        }}
                      />
                      {phoneStatus ? (
                        <Typography
                          variant="caption"
                          sx={{
                            mt: 1,
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: "8px",
                            color: "#00C29B",
                            fontWeight: "600",
                            fontSize: "14px",
                          }}
                        >
                            {t("profileVerification.verified")}
                          <CheckCircleIcon sx={{ fontSize: "16px" }} />
                        </Typography>
                      ) : (
                        <Typography
                          variant="caption"
                          sx={{
                            mt: 1,
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: "8px",
                            fontWeight: "600",
                            fontSize: "15px",
                          }}
                        >
                          {/* Get verified with mobile number{" "} */}
                          <Button
                            variant="text"
                            size="small"
                            disabled={!values.phone || loading.verification}
                            onClick={() => handleClick("phone", values.phone)}
                            sx={{
                              color: "#00C29B",
                              textDecoration: "underline",
                              minWidth: "auto",
                              p: 0,
                              "&:hover": {
                                backgroundColor: "transparent",
                                textDecoration: "underline",
                              },
                              fontWeight: "600",
                              fontSize: { md: "14px", sm: "14px", xs: "14px" },
                              textTransform: "none",
                            }}
                          >
                             {t("profileVerification.sendOtp")}
                          </Button>
                        </Typography>
                      )}
                    </Box>

                    <Divider
                      textAlign="center"
                      sx={{
                        my: 2,
                        color: "black",
                        "&::before, &::after": {
                          borderColor: "gray",
                          borderBottomWidth: "2px",
                        },
                      }}
                    >
                      {t("profileVerification.or")}
                    </Divider>
                    <Box sx={{ mb: 3 }}>
                      <Typography htmlFor="email" sx={{ fontSize: { md: "18px", sm: "18px", xs: "16px" } }}>
                         {t("profileVerification.enterEmail")}
                      </Typography>
                      <TextField
                        id="email"
                        name="email"
                        fullWidth
                        placeholder={t("customers.email")}
                        variant="outlined"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email && Boolean(errors.email)}
                        helperText={touched.email && errors.email}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                            "& fieldset": { borderColor: "#00C29B" },
                            "&:hover fieldset": { borderColor: "#00C29B" },
                            "&.Mui-focused fieldset": {
                              borderColor: "#00C29B",
                            },
                          },
                        }}
                      />
                      {emailStatus ? (
                        <Typography
                          variant="caption"
                          sx={{
                            mt: 1,
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: "8px",
                            color: "#00C29B",
                            fontWeight: "600",
                            fontSize: "14px",
                          }}
                        >
                          {t("profileVerification.verified")}
                          <CheckCircleIcon sx={{ fontSize: "16px" }} />
                        </Typography>
                      ) : (
                        <Typography
                          variant="caption"
                          sx={{
                            mt: 1,
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: "8px",
                            fontWeight: "600",
                            fontSize: "15px",
                          }}
                        >
                          {/* Get verified with email{" "} */}
                          <Button
                            variant="text"
                            size="small"
                            disabled={!values.email || loading.verification}
                            onClick={() => handleClick("email", values.email)}
                            sx={{
                              color: "#00C29B",
                              textDecoration: "underline",
                              minWidth: "auto",
                              p: 0,
                              "&:hover": {
                                backgroundColor: "transparent",
                                textDecoration: "underline",
                              },
                              fontWeight: "600",
                               fontSize: { md: "14px", sm: "14px", xs: "14px" },
                              textTransform: "none",
                            }}
                          >
                           {t("profileVerification.sendOtp")}
                          </Button>
                        </Typography>
                      )}
                    </Box>
                    <Box sx={{ mt: 4 }}>
                      <Typography
                        sx={{
                          mb: 2,
                          fontWeight: "550",
                          fontSize: { md: "18px", sm: "18px", xs: "16px" },
                          color: "black",
                          
                        }}
                      >
                        {t("profileVerification.documentUpload")}
                      </Typography>
                      <Box>
                        <Box sx={{ position: "relative"}}>
                          <img
                            src={idcard || dummyImage}
                            alt={
                              idcard
                                ? "Uploaded ID Card"
                                : "No ID Card Uploaded"
                            }
                            style={{
                              width: "700px",
                              height: "300px",
                              borderRadius: "12px",
                            }}
                          />

                          <input
                            type="file"
                            accept="image/*"
                            id="upload-idcard"
                            hidden
                            onChange={handleFileChange}
                          />
                          <label htmlFor="upload-idcard">
                            <Button
                              variant="outlined"
                              color="primary"
                              component="span"
                              sx={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                borderColor: "black",
                                color: "white",
                                backgroundColor: "black",
                                borderRadius: "20px",
                                "&:hover": {
                                  color: "white",
                                  backgroundColor: "black",
                                  borderRadius: "20px",
                                },
                                fontSize: "16px",
                                textTransform: "none",
                              }}
                              startIcon={<UploadIcon />}
                            >
                              {t("profileVerification.browse")}
                            </Button>
                          </label>
                        </Box>
                      </Box>
                    </Box>
                  </Form>
                )}
              </Formik>
            </Box>
          </Box>
        </Container>
      </div>

      <Dialog
        open={openOtpDialog}
        onClose={handleOtpCancel}
        maxWidth="sm"
        fullWidth
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "10px",
            padding: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          },
        }}
      >
        <DialogTitle
          sx={{ textAlign: "center", color: "#00C29B", fontWeight: "bold" }}
        >
           {t("profileVerification.enterVerificationCode")}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Typography variant="body1" sx={{ color: "text.secondary" }}>
              {t("profileVerification.sentCodeMessage")}
            </Typography>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "text.primary", mt: 1 }}
            >
              {otpTarget?.value}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              mb: 3,
            }}
          >
            {otp?.map((_, index) => (
              <TextField
                key={index}
                type="text"
                inputProps={{
                  maxLength: 1,
                  "aria-label": `Digit ${index + 1} of 6`,
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                }}
                value={otp[index]}
                onChange={(e) => handleOtpChange(e, index)}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !otp[index] && index > 0) {
                    inputs.current[index - 1].focus();
                  }
                }}
                inputRef={(el) => (inputs.current[index] = el)}
                sx={{
                  width: "50px",
                  "& .MuiInputBase-input": {
                    textAlign: "center",
                    fontSize: "20px",
                    height: "50px",
                    padding: "0",
                  },
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    "& fieldset": { borderColor: "#00C29B" },
                    "&:hover fieldset": { borderColor: "#00C29B" },
                    "&.Mui-focused fieldset": { borderColor: "#00C29B" },
                  },
                }}
              />
            ))}
          </Box>

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
               {t("profileVerification.didNotReceiveCode")}{" "}
              <Button
                variant="text"
                size="small"
                disabled={loading?.resend}
                onClick={handleResend}
                sx={{
                  color: "#00C29B",
                  textDecoration: "underline",
                  minWidth: "auto",
                  p: 0,
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
                }}
              >
                {loading?.resend ? <CircularProgress size={14} /> : t("profileVerification.resend")}
              </Button>
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions
          sx={{ justifyContent: "center", gap: "10px", pb: 3, px: 3 }}
        >
          <Button
            variant="outlined"
            onClick={handleOtpCancel}
            sx={{
              borderColor: "#00C29B",
              color: "#00C29B",
              borderRadius: "10px",
              textTransform: "none",
              width: "150px",
              "&:hover": { borderColor: "#3ca76e", color: "#3ca76e" },
            }}
          >
            {t("buttons.cancel")}
          </Button>
          <Button
            variant="contained"
            onClick={handleOtpVerify}
            disabled={loading?.otp || otp.join("").length !== 6}
            sx={{
              backgroundColor: "#00C29B",
              color: "#fff",
              borderRadius: "10px",
              textTransform: "none",
              width: "150px",
              "&:hover": { backgroundColor: "#3ca76e" },
              "&:disabled": {
                opacity: 0.7,
              },
            }}
          >
            {loading?.otp ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              t("profileVerification.verify")
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default ProfileVerification;
