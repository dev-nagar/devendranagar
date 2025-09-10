import React, { useState } from 'react';
import { IoIosArrowForward, IoIosArrowDown } from 'react-icons/io';
import { Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const Contact = ({ faqs = [], title }) => {
 

const containerStyle = {
    margin: 0,
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: '0.00938em',
    color: 'black',
    fontSize: '18px',
    padding: '20px',
};

  const questionStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '10px',

    marginTop: '15px',
  };

  const answerStyle = {
    marginTop: '10px',
    paddingLeft: '10px',
    color: '#333',
  };

  return (
    <div style={containerStyle}>
      
      <Box>
        <Typography variant="body1" paragraph>
          {title}
        </Typography>
        {faqs?.length > 0 ? (
          faqs.map((faq) => (
            <Accordion key={faq.id}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="bold">{faq.question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>{faq.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))
        ) : (
          <Typography>No FAQs available for this category</Typography>
        )}
      </Box>
    </div>
  );
};

export default Contact;

