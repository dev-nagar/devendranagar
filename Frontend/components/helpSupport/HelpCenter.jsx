import React, { useState } from 'react';
import { FiHelpCircle } from 'react-icons/fi';
import { IoIosArrowForward } from 'react-icons/io';
import AccountProfiles from './AccountProfiles';
import OrdersPayments from './OrersPayments';
import Contact from './Contact'; // Import kijiye

const HelpCenter = () => {
  const [openSection, setOpenSection] = useState(null);
  const [showAccountPage, setShowAccountPage] = useState(false);
  const [showOrdersPage, setShowOrdersPage] = useState(false);
  const [showContactPage, setShowContactPage] = useState(false); // New state

  const handleToggle = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  if (showAccountPage) {
    return <AccountProfiles onBack={() => setShowAccountPage(false)} />;
  }

  if (showOrdersPage) {
    return <OrdersPayments onBack={() => setShowOrdersPage(false)} />;
  }

  if (showContactPage) {
    return <Contact onBack={() => setShowContactPage(false)} />;
  }

  return (
    <div
      style={{
        margin: 0,
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        fontWeight: 400,
        lineHeight: 1.5,
        letterSpacing: '0.00938em',
        color: 'black',
        fontSize: '18px',
        padding: '20px',
        maxWidth: '800px',
        marginLeft: 'auto',
        marginRight: 'auto',
      }}
    >
      {/* Search + Icon row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search your issue..."
          style={{
            padding: '8px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            width: '70%',
            marginRight: '10px',
          }}
        />
        {/* <FiHelpCircle size={24} color="#555" /> */}
      </div>

      {/* Heading */}
      <h3 style={{ marginTop: '30px' }}>What issue are you facing?</h3>

      {/* Sections */}
      <div style={{ marginTop: '20px', fontWeight: '500' }}>
        {/* 1. Account & Profiles */}
        <div
          onClick={() => setShowAccountPage(true)}
          style={{
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 0',
            borderBottom: '1px solid #ddd',
          }}
        >
          <span>Account & Profiles</span>
          <IoIosArrowForward />
        </div>

        {/* 2. Contact Support */}
        <div
          onClick={() => setShowContactPage(true)}
          style={{
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 0',
            borderBottom: '1px solid #ddd',
          }}
        >
          <span>Contact Support</span>
          <IoIosArrowForward />
        </div>

        {/* 3. Orders & Payments */}
        <div
          onClick={() => setShowOrdersPage(true)}
          style={{
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 0',
            borderBottom: '1px solid #ddd',
          }}
        >
          <span>Orders & Payments</span>
          <IoIosArrowForward />
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;