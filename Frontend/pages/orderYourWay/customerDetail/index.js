import React from "react";
import {
  useMediaQuery,
  Container,
  TextField,
  Button,
  Typography,
} from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { addNote } from "@/store/promoCode/action";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";

import PageHead from "@/components/layout/PageHead";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import UserFooter from "@/pages/footer/Footer";

const customerDetail = () => {
  const isSmallScreen = useMediaQuery("(max-width:768px)");
  const router = useRouter();
  const searchparam = useSearchParams();
  const companyID = searchparam.get("companyId");
  const orderNumber = searchparam.get("orderType");
  const categoryID = searchparam.get("categoryId");
  const productID = searchparam.get("productID");
  const Categoryslug = searchparam.get("Categoryslug");
  const subCategoryslug = searchparam.get("subCategoryslug");
  const dispatch = useDispatch();

  // ✅ Formik + Yup
  const formik = useFormik({
    initialValues: {
      customerName: "",
      contactNo: "",
      email: "",
    },
    validationSchema: Yup.object({
      customerName: Yup.string()
        .required("Customer name is required")
        .max(50, "Must be 50 characters or less"),
      contactNo: Yup.string()
        .matches(/^[0-9]+$/, "Only numbers are allowed")
        .min(10, "Must be at least 10 digits")
        .max(15, "Must be 15 digits or less")
        .required("Contact number is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    }),
    onSubmit: (values) => {
      // if (Categoryslug == 'aesthetics', 'relaxation', "food_drink", "travel", "art_and_culture", "music", "experiences", "product_purchase") {
      //   router.push(
      //     `/orderYourWay/orderDetail?Categoryslug=${encodeURIComponent(Categoryslug)}`
      //   );
      // } else {
        const payload = {
          company_id: companyID,
          order_type_key: orderNumber,
          customer_name: values.customerName,
          contact_number: values.contactNo,
          email: values.email,
        };

        dispatch(
          addNote(payload, (response, error) => {
            if (response.status === true && response.statusCode === 200) {
              toast.success(response.message);
              router.push(
                `/orderYourWay/orderDetail?companyId=${encodeURIComponent(
                  companyID
                  )}&categoryId=${encodeURIComponent(categoryID)}`
              );
            } else {
              toast.error(error?.message || "Failed to add note");
            }
          })
        );
      }

    // },
  });

  return (
    <>
      <PageHead headTitle={"Order Details"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "20px",
            }}
          >
            <div style={{ width: "100%", maxWidth: "600px", textAlign: "center" }}>
              <Typography
                variant="h5"
                style={{ fontWeight: "bold", fontSize: '18px', marginBottom: "20px" }}
              >
                Order Details
              </Typography>
              <form onSubmit={formik.handleSubmit} style={{ width: "100%" }}>
                <div style={{ marginBottom: "20px" }}>
                  <TextField
                    label="Customer Name"
                    name="customerName"
                    variant="standard"
                    fullWidth
                    value={formik.values.customerName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.customerName && Boolean(formik.errors.customerName)
                    }
                    helperText={
                      formik.touched.customerName && formik.errors.customerName
                    }
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        borderBottom: "1px solid #ccc",
                        paddingBottom: "5px",
                      },
                    }}
                    InputLabelProps={{
                      style: { color: "#aaa", fontSize: "16px" },
                    }}
                  />
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <TextField
                    label="Contact no."
                    name="contactNo"
                    type="tel"
                    variant="standard"
                    fullWidth
                    value={formik.values.contactNo}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.contactNo && Boolean(formik.errors.contactNo)
                    }
                    helperText={formik.touched.contactNo && formik.errors.contactNo}
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        borderBottom: "1px solid #ccc",
                        paddingBottom: "5px",
                      },
                    }}
                    InputLabelProps={{
                      style: { color: "#aaa", fontSize: "16px" },
                    }}
                  />
                </div>
                <div style={{ marginBottom: "30px" }}>
                  <TextField
                    label="Email"
                    name="email"
                    variant="standard"
                    fullWidth
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={formik.touched.email && formik.errors.email}
                    InputProps={{
                      disableUnderline: true,
                      style: {
                        borderBottom: "1px solid #ccc",
                        paddingBottom: "5px",
                      },
                    }}
                    InputLabelProps={{
                      style: { color: "#aaa", fontSize: "16px" },
                    }}
                  />
                </div>
                <Button
                  variant="contained"
                  type="submit"
                  fullWidth
                  style={{
                    backgroundColor: "#00C29B",
                    color: "white",
                    fontSize: "16px",
                    fontWeight: "600",
                    padding: "10px 20px",
                    borderRadius: "5px",
                  }}
                >
                  Continue
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default customerDetail;
