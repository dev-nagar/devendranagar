import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  TextField,
  Button,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Formik } from "formik";
import * as Yup from "yup";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
const validationSchema = Yup.object({
  customerName: Yup.string()
    .required(i18next.t("singleCategory.validation.customerNameRequired"))
    .matches(/^[a-zA-Z\s]+$/, i18next.t("singleCategory.validation.customerNamePattern"))
    .min(2, i18next.t("singleCategory.validation.customerNameMin")),
  phoneNumber: Yup.string().required(i18next.t("singleCategory.validation.phoneRequired")),
  email: Yup.string().required(i18next.t("singleCategory.validation.emailRequired")).email(i18next.t("singleCategory.validation.emailInvalid")),
});

const CustomerDetailsDialog = ({
  open,
  onClose,
  categorySlugs,
  subCategoryslugs,
  prepareData,
}) => {
  const { t } = useTranslation();
  const router = useRouter();
  const [loadingCard, setLoadingCard] = useState(false);
  const handleSubmitForm = (values) => {
    console.log("Submitted:", values, prepareData);
    setLoadingCard(true);
    localStorage.setItem("orderDetailStore", JSON.stringify(prepareData));
    setTimeout(() => {
      setLoadingCard(false);
      onClose();
      router.push(
        `/commanView/staticInvoice?categorySlugs=${encodeURIComponent(
          categorySlugs
        )}&subCategoryslugs=${encodeURIComponent(subCategoryslugs)}`
      );
    }, 500);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      // maxWidth="xs"
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "20px",
          padding: "10px",
          maxWidth: "600px",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 0,
        }}
      >
        <Typography
          variant="h6"
          sx={{ fontWeight: "600", textAlign: "center", width: "100%" }}
        >
          {t("singleCategory.userDetails")}
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Formik
        initialValues={{ customerName: prepareData?.bookingDetails?.fullName || "", phoneNumber: prepareData?.bookingDetails?.countryCode + prepareData?.bookingDetails?.phone || "", email: prepareData?.bookingDetails?.email || "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmitForm}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          setFieldValue,
          handleSubmit,
        }) => (
          <>
            <DialogContent sx={{ pt: 2 }}>
              <div style={{ marginBottom: "16px" }}>
                <Typography sx={{ mb: 1, fontWeight: 500 }}>
                  {t("singleCategory.customerName")}
                </Typography>
                <TextField
                  name="customerName"
                  placeholder={t("singleCategory.enterName")}
                  fullWidth
                  value={values.customerName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.customerName && Boolean(errors.customerName)}
                  helperText={touched.customerName && errors.customerName}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineIcon />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      height: "50px",
                    },
                  }}
                />
              </div>
              <div style={{ marginBottom: "16px" }}>
                <Typography sx={{ mb: 1, fontWeight: 500 }}>{t("singleCategory.phone")}</Typography>
                <PhoneInput
                  country={"fr"}
                  inputStyle={{
                    width: "100%",
                    height: "50px",
                    borderRadius: "10px",
                    borderColor:
                      touched.phoneNumber && errors.phoneNumber
                        ? "red"
                        : "#c4c4c4",
                  }}
                  value={values.phoneNumber}
                  onChange={(value) => setFieldValue("phoneNumber", value)}
                  inputProps={{ readOnly: true }}
                />
                {touched.phoneNumber && errors.phoneNumber && (
                  <Typography
                    sx={{ color: "red", fontSize: "12px", mt: "4px" }}
                  >
                    {errors.phoneNumber}
                  </Typography>
                )}
              </div>
              <div>
                <Typography sx={{ mb: 1, fontWeight: 500 }}>{t("singleCategory.email")}</Typography>
                <TextField
                  name="email"
                  placeholder={t("singleCategory.enterEmail")}
                  fullWidth
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      height: "50px",
                    },
                  }}
                />
              </div>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2, justifyContent: "center" }}>
              <Button
                fullWidth
                onClick={handleSubmit}
                variant="contained"
                sx={{
                  backgroundColor: "#00C29B",
                  color: "#FFFFFF",
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: "600",
                  height: "48px",
                  fontSize: "16px",
                  "&:hover": {
                    backgroundColor: "#00C29B",
                  },
                  maxWidth: "250px",
                }}
              >
                {loadingCard ? (
                  <CircularProgress size={24} sx={{ color: "#fff" }} />
                ) : (
                  t("singleCategory.continue")
                )}
              </Button>
            </DialogActions>
          </>
        )}
      </Formik>
    </Dialog>
  );
};

export default CustomerDetailsDialog;
