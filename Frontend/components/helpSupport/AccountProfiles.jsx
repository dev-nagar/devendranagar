import React, { useState } from 'react';
import { IoIosArrowDown, IoIosArrowForward } from 'react-icons/io';
import { Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';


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

const headingStyle = {
    marginTop: '20px',
};

const faqItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    backgroundColor: '#f9f9f9',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    marginTop: '10px',
};

const answerStyle = {
    marginTop: '10px',
    paddingLeft: '10px',
};

const AccountProfiles = ({ faqs = [], title }) => {


    return (
        <div style={containerStyle}>
            <Box>
                {/* <Typography variant="h6" gutterBottom>
                    Frequently Asked Questions
                </Typography> */}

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

export default AccountProfiles;