import React, { useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
  Box,
} from "@mui/material";
import Layout from "@/components/layout/Layout";

const tickets = [
  {
    title: "Kid (1 2D Cine magix)",
    price: "199 €",
    details: [
      "Each ticket grants entry to one kid (2-11 years)",
      "Includes 1 2D cine magix for 6-8 mins",
    ],
  },
  {
    title: "Kid (Jungle Safari)",
    price: "199 €",
    details: [
      "Each ticket grants entry to one kid (2-11 years)",
      "Includes Jungle Safari",
    ],
  },
  {
    title: "Adult (1 2D Cine magix)",
    price: "299 €",
    details: [
      "Each ticket grants entry to one person",
      "Includes 1 2D cine magix for 6-8 mins",
    ],
  },
  {
    title: "Adult (Jungle Safari)",
    price: "499 €",
    details: [
      "Each ticket grants entry to one person",
      "Includes Jungle Safari",
    ],
  },
];

const TicketSelection = () => {
  const [ticketCounts, setTicketCounts] = useState({});

  const handleAddClick = (index) => {
    setTicketCounts((prevCounts) => ({
      ...prevCounts,
      [index]: (prevCounts[index] || 0) + 1,
    }));
  };

  const handleDecrease = (index) => {
    setTicketCounts((prevCounts) => {
      const newCount = (prevCounts[index] || 0) - 1;
      if (newCount <= 0) {
        const updatedCounts = { ...prevCounts };
        delete updatedCounts[index];
        return updatedCounts;
      }
      return { ...prevCounts, [index]: newCount };
    });
  };

  return (
    <>
      <Layout>
        <Container maxWidth="md" sx={{ mt: 15, textAlign: "center" }}>
          <Typography variant="h4" gutterBottom>
            Flying Rabbi Trampoline Park
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            30 Jan 2024, 9pm
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", my: 2 }}>
            <Typography variant="h5" sx={{ mx: 2 }} gutterBottom>
              Select Ticket
            </Typography>
            <Divider sx={{ flexGrow: 1 }} />
          </Box>

          {tickets.map((ticket, index) => (
            <Card
              key={index}
              sx={{
                mb: 2,
                textAlign: "left",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
                boxShadow: "none",
                border: "1.17px solid #00C29B",
                borderRadius: "11.7px",
                padding: "0px",
              }}
            >
              <Box sx={{ position: "absolute", top: 8, right: 8 }}>
                {ticketCounts[index] ? (
                  <Box sx={{ display: "flex", alignItems: "center", border: "1.17px solid #00C29B", borderRadius: "6.72px", padding: "4px 10px" }}>
                    <Button
                      onClick={() => handleDecrease(index)}
                      sx={{ minWidth: "30px", color: "#00C29B", fontSize: "20px",lineHeight:"0px" }}
                    >
                      -
                    </Button>
                    <Typography sx={{ mx: 2, fontSize: "16px", color: "#00C29B" }}>
                      {ticketCounts[index]}
                    </Typography>
                    <Button
                      onClick={() => handleAddClick(index)}
                      sx={{ minWidth: "30px", color: "#00C29B", fontSize: "20px",lineHeight:"0px" }}
                    >
                      +
                    </Button>
                  </Box>
                ) : (
                  <Button
                    variant="outlined"
                    sx={{
                      border: "1.17px solid #00C29B",
                      color: "#00C29B",
                      borderRadius: "6.72px",
                      padding: "0px 20px",
                    }}
                    onClick={() => handleAddClick(index)}
                  >
                    Add
                  </Button>
                )}
              </Box>
              <CardContent sx={{ flexGrow: 1, p: 0 }}>
                <Typography variant="h6" sx={{ padding: "10px 10px 0px 10px" }}>
                  {ticket.title}
                </Typography>
                <Typography variant="h6" color="black" sx={{ padding: "0px 10px" }}>
                  {ticket.price}
                </Typography>
                <List sx={{ borderTop: "1.76px solid #00C29B5E", padding: "0px" }}>
                  {ticket.details.map((detail, i) => (
                    <ListItem key={i} sx={{ pl: 0, padding: "0px 10px" }}>
                      <ListItemText
                        primary={
                          <Typography component="span">
                            <span style={{ color: "#00C29B", fontWeight: "700", fontSize: "x-large" }}>
                              •
                            </span>{" "}
                            {detail}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          ))}
        </Container>
      </Layout>
    </>
  );
};

export default TicketSelection;
