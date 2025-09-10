import React from "react";
import CustomDatePicker from "@/components/Datepicker";
import Layout from "@/components/layout/Layout";
import PageHead from "next/head";

const ReservationForm = () => {
  const blockedDates = [
    new Date(2024, 9, 2).toDateString(),
    new Date(2024, 9, 10).toDateString(),
  ];

  const handleDateChange = (date) => {
    // console.log("Selected date:", date);
  };

  return (
    <Layout>
      <PageHead headTitle={"ReservationForm"} />
      <div style={{ padding: "89px 0px 30px 30px" }}>
        <CustomDatePicker
          blockedDates={blockedDates}
          onDateChange={handleDateChange}
        />
      </div>
    </Layout>
  );
};

export default ReservationForm;
