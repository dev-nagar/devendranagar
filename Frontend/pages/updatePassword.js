import Link from "next/link";
import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Layout from "@/components/layout/Layout";
import PageHead from "@/components/layout/PageHead";
import Image from "next/image";
import {
  Select,
  Checkbox,
  MenuItem,
  TextField,
  Button,
  IconButton,
  FormControl,
  FormHelperText,
  InputAdornment,
  FormControlLabel,
} from "@mui/material";
import { FaUser } from "react-icons/fa";
import PhoneInputWithFlag from "@/components/helper/PhoneInputWithFlag";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { getToken } from "@/Services/authService";
import { editUserProfile } from "@/store/auth/editUserDetails/action";
import { toast } from "react-toastify";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import { updatePasswordRequest } from "@/store/auth/updatePassword/action";

const ResetSchema = Yup.object({
  old_password: Yup.string().required("Old password is required"),
  new_password: Yup.string("Invalid password")
    .required("New Password is required")
    .min(8, "Password must be at least 6 characters"),
  confirm_password: Yup.string("Invalid confirm password")
    .required("Confirm password is required")
    .oneOf([Yup.ref("new_password"), null], "Passwords must match"),
});

const Register = ({ onFormDataChange, data }) => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);
  const [showPasswordss, setShowPasswordss] = useState(false);
  const dispatch = useDispatch();
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  };

  const handleFormSubmit = (values) => {

    const payload = {
      old_password: values.old_password,
      new_password: values.new_password,
      confirm_password: values.confirm_password,
    };

    dispatch(
      updatePasswordRequest(payload, (response, error) => {
        if (response?.status === true && response?.statusCode === 200) {
          toast.success(response.message);
          router.push("/UserProfile");
        } else {
          toast.error(error?.message || 'Password update failed');
        }
      })
    );
  };

  const toggleOldPasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleNewPasswordVisibility = () => {
    setShowPasswords(!showPasswords);
  };

  const toggleConPasswordVisibility = () => {
    setShowPasswordss(!showPasswordss);
  };
  return (
    <>
      <Layout>
        <PageHead headTitle={"updatePassword"} />
        <div className="row">
          <section className="banner-edit pt-70" style={{ padding: "100px" }}>
            <div
              className="edit-form"
            >
              <Formik
                enableReinitialize
                initialValues={{
                  old_password: data?.old_password || "",
                  new_password: data?.new_password || "",
                  confirm_password: data?.confirm_password || "",
                }}
                validationSchema={ResetSchema}
                onSubmit={handleFormSubmit}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  setFieldValue,
                }) => (
                  <Form>
                    <div className="box-edit">
                      <div className="text-center">
                        <h3 className="color-brand-1">Change Your Password</h3>
                      </div>
                      <div
                        className="row edit-form-bo x"
                        style={{ paddingTop: "30px" }}
                      >
                        <div className="form_group_field col-lg-12 col-md-12 col-sm-12 mb-15">
                          <label
                            htmlFor="firstName"
                            className="labelfontsizesbt"
                          >
                            Old Password
                          </label>
                          <TextField
                            className="login-textfield"
                            fullWidth
                            id="old_password"
                            name="old_password"
                            placeholder="Old Password"
                            type={showPassword ? "text" : "password"}
                            variant="outlined"
                            value={values.old_password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={
                              touched.oldPassword && Boolean(errors.oldPassword)
                            }
                            helperText={
                              touched.oldPassword && errors.oldPassword
                            }
                            sx={{
                              "& .MuiFormHelperText-root": {
                                marginLeft: "0px",
                                marginRight: "0px",
                              },
                              "& .MuiOutlinedInput-root": {
                                "& fieldset": {
                                  borderColor: "#00C29B", // Set the default border color
                                },
                                "&:hover fieldset": {
                                  borderColor: "#00C29B", // Change border color on hover
                                },
                                "&.Mui-focused fieldset": {
                                  borderColor: "#00C29B", // Change border color when focused
                                },
                              },
                            }}
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton
                                    onClick={toggleOldPasswordVisibility}
                                  >
                                    {showPassword ? (
                                      <GoEyeClosed color="#06D6A0" size={30} />
                                    ) : (
                                      <GoEye color="#06D6A0" size={30} />
                                    )}
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                          />
                        </div>
                        <div className="form_group_field col-lg-12 col-md-12 col-sm-12 mb-15">
                          <label
                            htmlFor="newPassword"
                            className="labelfontsizesbt"
                          >
                            New Password
                          </label>
                          <TextField
                            className="login-textfield"
                            fullWidth
                            id="new_password"
                            name="new_password"
                            placeholder="New Password"
                            type={showPasswords ? "text" : "password"}
                            variant="outlined"
                            value={values.new_password}
                            onChange={handleChange}
                            error={
                              touched.newPassword && Boolean(errors.newPassword)
                            }
                            helperText={
                              touched.newPassword && errors.newPassword
                            }
                            sx={{
                              "& .MuiFormHelperText-root": {
                                marginLeft: "0px",
                                marginRight: "0px",
                              },
                              "& .MuiOutlinedInput-root": {
                                backgroundColor: "white",
                                borderRadius: "10px",
                                height: "50px",
                                "& fieldset": { borderColor: "#00C29B" },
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
                                  <IconButton
                                    onClick={toggleNewPasswordVisibility}
                                  >
                                    {showPasswords ? (
                                      <GoEyeClosed color="#06D6A0" size={30} />
                                    ) : (
                                      <GoEye color="#06D6A0" size={30} />
                                    )}
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                          />
                        </div>
                        <div className="form_group_field col-lg-12 col-md-12 col-sm-12 mb-15">
                          <label
                            htmlFor="confirm_password"
                            className="labelfontsizesbt"
                          >
                            Confirm Password
                          </label>
                          <TextField
                            fullWidth
                            id="confirm_password"
                            name="confirm_password"
                            variant="outlined"
                            placeholder="Confirm Password"
                            type={showPasswordss ? "text" : "password"}
                            value={values.confirm_password}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={
                              touched.confirmPassword &&
                              Boolean(errors.confirmPassword)
                            }
                            helperText={
                              touched.confirmPassword && errors.confirmPassword
                            }
                            className="login-textfield"
                            sx={{
                              "& .MuiFormHelperText-root": {
                                marginLeft: "0px",
                                marginRight: "0px",
                              },
                              "& .MuiOutlinedInput-root": {
                                backgroundColor: "white",
                                borderRadius: "10px",
                                height: "50px",
                                "& fieldset": {
                                  borderColor: "#00C29B", // Set the default border color
                                },
                                "&:hover fieldset": {
                                  borderColor: "#00C29B", // Change border color on hover
                                },
                                "&.Mui-focused fieldset": {
                                  borderColor: "#00C29B", // Change border color when focused
                                },
                              },
                            }}
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton
                                    onClick={toggleConPasswordVisibility}
                                  >
                                    {showPasswordss ? (
                                      <GoEyeClosed color="#06D6A0" size={30} />
                                    ) : (
                                      <GoEye color="#06D6A0" size={30} />
                                    )}
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                          />
                        </div>
                      </div>
                      <div
                        className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mt-20"
                        style={{ textAlign: "center" }}
                      >
                        <div className="form_group_field" style={{ display: "flex", justifyContent: "center" }}>
                          <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            type="submit"
                            className="btn btn-brand-lg font-md-bold"
                            style={{
                              fontSize: "20px",
                              borderRadius: "10px",
                              fontWeight: "600",
                              fontFamily: "Montserrat",
                              width: "300px",
                            }}
                          >
                            Save Changes
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

export default Register;
