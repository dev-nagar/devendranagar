import React, { useRef, useState } from "react";
import {
  Container,
  Button,
  Typography,
  TextField,
  useMediaQuery,
  Card,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { postfeedbackform } from "../store/feedbackForm/action";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import UserFooter from "@/pages/footer/Footer";
import PageHead from "@/components/layout/PageHead";
import { useTranslation } from "react-i18next";

const ContactSupportPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isSmallScreen = useMediaQuery("(max-width:768px)");
  const fileInputRef = useRef(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setImageFile(file);
    }
  };

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
    },
    validationSchema: Yup.object({
      title: Yup.string()
        .required(t("common.titleRequired"))
        .max(100, t("submitFeedback.validation.titleMaxLength")),
      description: Yup.string()
        .required(t("common.descriptionRequired"))
        .max(1000, t("submitFeedback.validation.descriptionMaxLength")),
    }),
    onSubmit: (values, { resetForm }) => {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("media", imageFile || "");
      dispatch(
        postfeedbackform(formData, (response, error) => {
          if (response?.statusCode === 200) {
            toast.success(response?.message);
            resetForm();
            setImagePreview(null);
            setImageFile(null);
          } else {
            toast.error(response?.message || "Submission failed");
          }
        })
      );
    },
  });

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      padding: "20px",
    },
    card: {
      width: { xs: "100%", sm: "80%", md: "60%" },
      maxWidth: "800px",
      padding: "2rem",

    },
  };

  return (
    <>
      <PageHead headTitle="Submit Feedback" />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main" style={styles.container}>
          <Card sx={styles.card}>
            <Typography
              align="center"
              className="text-center"
              sx={{ fontSize: { md: "20px", xs: "18px" }, color: "#090909", marginBottom: "2rem" }}
              fontWeight={700}
            >
              {t("submitFeedback.title")}
            </Typography>
            <form onSubmit={formik.handleSubmit}>
              <div style={{ marginBottom: "30px" }}>
                <Typography
                  htmlFor="title"
                  fontWeight={500}
                  sx={{
                    marginBottom: "0.5rem",
                    display: "flex",
                    justifyContent: "flex-start",
                    fontSize: { md: "18px", sm: "18px", xs: "16px" }
                  }}
                >
                  {t("common.title")}
                </Typography>
                <TextField
                  name="title"
                  variant="outlined"
                  fullWidth
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.title && Boolean(formik.errors.title)}
                  helperText={formik.touched.title && formik.errors.title}
                  placeholder={t("common.enterTitle")}
                  InputProps={{
                    style: {
                      borderRadius: "8px",
                    },
                  }}
                  InputLabelProps={{ shrink: false }}
                />
              </div>
              <div style={{ marginBottom: "30px" }}>
                <Typography
                  htmlFor="description"
                  fontWeight={500}
                  sx={{
                    marginBottom: "0.5rem",
                    display: "flex",
                    justifyContent: "flex-start",
                    fontSize: { md: "18px", sm: "18px", xs: "16px" }
                  }}
                >
                  {t("common.description")}
                </Typography>
                <TextField
                  name="description"
                  variant="outlined"
                  placeholder={t("common.enterDescription")}
                  fullWidth
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.description &&
                    Boolean(formik.errors.description)
                  }
                  helperText={
                    formik.touched.description && formik.errors.description
                  }
                  InputProps={{
                    style: {
                      borderRadius: "8px",
                    },
                  }}
                  InputLabelProps={{ shrink: false }}
                />
              </div>
              <div style={{ marginBottom: "30px" }}>
                <Typography htmlFor="description"
                  fontWeight={500} sx={{ marginBottom: "0.5rem", fontSize: { md: "18px", sm: "18px", xs: "16px" } }} >
                  {t("submitFeedback.uploadImage")}
                </Typography>
                <div
                  onClick={() => fileInputRef.current.click()}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#f0fff6")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#f9f9f9")
                  }
                  style={{
                    border: "2px dashed #00C29B",
                    padding: "1.5rem",
                    textAlign: "center",
                    cursor: "pointer",
                    borderRadius: "12px",
                    backgroundColor: "#f9f9f9",
                  }}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    accept="image/*"
                    style={{ display: "none" }}
                  />
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      style={{
                        maxWidth: "100%",
                        maxHeight: 150,
                        borderRadius: "8px",
                      }}
                    />
                  ) : (
                    <p style={{ color: "#888" }}>{t("submitFeedback.clickToUpload")}</p>
                  )}
                </div>
              </div>
              <div className="text-center">
                <Button
                  type="submit"
                  variant="contained"
                  color="success"
                  sx={{
                    textTransform: "none",
                    fontSize: { md: "18px", sm: "18px", xs: "16px" },
                    borderRadius: "10px",
                    backgroundColor: "#00C29B !important",
                    color: "#ffffff",
                    fontWeight: 600,
                    width: "40%",
                    height: "50px",
                    boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
                    "&:hover": {
                      backgroundColor: "#3ca76e !important",
                    },
                  }}
                >
                  {t("buttons.submit")}
                </Button>
              </div>
            </form>
          </Card>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default ContactSupportPage;
