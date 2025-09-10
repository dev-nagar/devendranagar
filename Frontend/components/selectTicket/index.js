import React from "react";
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
} from "@mui/material";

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
  return (
    <Container maxWidth="md" sx={{ mt: 5, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Flying Rabbi Trampoline Park
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        30 Jan 2024, 9pm
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Typography variant="h5" gutterBottom>
        Select Ticket
      </Typography>
      {tickets.map((ticket, index) => (
        <Card
          key={index}
          sx={{
            mb: 2,
            textAlign: "left",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
          }}
        >
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography variant="h6">{ticket.title}</Typography>
            <Typography variant="h6" color="primary">
              {ticket.price}
            </Typography>
            <List>
              {ticket.details.map((detail, i) => (
                <ListItem key={i} sx={{ pl: 0 }}>
                  <ListItemText primary={`• ${detail}`} />
                </ListItem>
              ))}
            </List>
          </CardContent>
          <Button variant="outlined">Add</Button>
        </Card>
      ))}
    </Container>
  );
};

export default TicketSelection;
