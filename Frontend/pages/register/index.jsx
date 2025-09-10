import { useState, useEffect } from "react";
import Register from "./_step/register";
import Contact from "./_step/contact";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "@/store/auth/signup/action";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import { loginUser } from "@/store/auth/login/action";
import {
  Button,
  CircularProgress
} from "@mui/material";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false); // Track if submission is triggered
  const dispatch = useDispatch();
  const router = useRouter();
  const [submitloading, setSubmitLoading] = useState(false);
  const [formData, setFormData] = useState({
    contact: {
      email: "",
      password: "",
      rePassword: "",
    },
    register: {
      firstName: "",
      lastName: "",
      userName: "",
      phone: "",
      address1: "",
      address2: "",
      address4: "",
      city: "",
      postalCode: "",
      gender: "",
      dob: "",
      country: "",
      term_condition: "",
      marketing_Reference: "",
      lat: "", // For automatic address
      lang: "" // For automatic address
    },
  });

  useEffect(() => {
    if (isSubmitting) {
      const formDataPayload = new FormData();

      formDataPayload.append("firstName", formData.register.firstName);
      formDataPayload.append("lastName", formData.register.lastName);
      formDataPayload.append("username", formData.register.userName);
      formDataPayload.append("dob", formData.register.dob);
      formDataPayload.append("confirmPassword", formData.contact.rePassword);
      formDataPayload.append("email", formData.contact.email);
      formDataPayload.append("password", formData.contact.password);
      formDataPayload.append("phone", formData.register.phone);
      formDataPayload.append("termCondition", formData.register.term_condition);
      formDataPayload.append("marketingReference", formData.register.marketing_Reference);

      // Append manualAddress as JSON string
      if (formData.register.address4) {
        // Automatic address mode
        const automatic_address = {
          address1: formData.register.address4,
          address2: formData.register.address2,
          postalCode: formData.register.postalCode,
          city: formData.register.city,
          country: formData.register.country,
          lat: formData.register.lat,
          lang: formData.register.lang
        };
        formDataPayload.append("automatic_address", JSON.stringify(automatic_address));
        formDataPayload.append("manualAddress", "{}"); // Empty manual address
      } else {
        // Manual address mode
        const manualAddress = {
          address1: formData.register.address1,
          address2: formData.register.address2,
          postalCode: formData.register.postalCode,
          city: formData.register.city,
          country: formData.register.country
        };
        formDataPayload.append("manualAddress", JSON.stringify(manualAddress));
        formDataPayload.append("automatic_address", "{}"); // Empty automatic address
      }

      dispatch(
        registerUser(formDataPayload, (response, error) => {
          setSubmitLoading(false); // Stop loading when API responds
          if (response?.status === true && response?.statusCode === 200) {
            toast.success(response.message);

            router.push("/language"); // Redirect on success
          } else {
            toast.error(response?.message || "Registration failed");
          }
        })
      );

      setIsSubmitting(false); // Reset submitting state after dispatch
    }
  }, [isSubmitting, formData, dispatch, router]);

  const handleFormDataChange = (stepName, newData) => {
    setFormData((prevData) => ({
      ...prevData,
      [stepName]: { ...prevData[stepName], ...newData },
    }));
  };

  const handleSignupSubmit = () => {
    setSubmitLoading(true);
    setIsSubmitting(true); // Trigger submission logic
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <Contact
            data={formData.contact}
            onFormDataChange={(newData) =>
              handleFormDataChange("contact", newData)
            }
            onNext={() => setStep(2)}
          />
        );
      case 2:
        return (
          <Register
            data={formData.register}
            onFormDataChange={(newData) => {
              handleFormDataChange("register", newData);
            }}
            onBack={() => setStep(1)}
            onSubmit={handleSignupSubmit}
            isSubmitting={submitloading}
          />
        );
      default:
        return null;
    }
  };

  return <div>{renderStepContent()}</div>;
}
