import { useState } from "react";
import {
  Container,
  Typography,
  Button,
  TextField,
  Box,
  Grid,
  IconButton,
  Card,
  CardContent,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Header from "@/components/layout/Header";
import Layout from "@/components/layout/Layout";
import { useRouter } from "next/router";

const cruiseCategoryPage = () => {
  const router = useRouter();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [infants, setInfants] = useState(1);
  const [rooms, setRooms] = useState([
    {
      id: 1,
      category: "Obstructed Ocean View",
      price: 499,
      subtotal: 44196.43,
    },
  ]);

  const handleAddRoom = () => {
    setRooms([
      ...rooms,
      {
        id: rooms.length + 1,
        category: "Obstructed Ocean View",
        price: 499,
        subtotal: 44196.43,
      },
    ]);
  };

  const handleClick = () => {
    router.push("/cruiseBooking/cruisePaymentReview");
  }

  return (
    <>
      <Layout>
        <Container
          maxWidth="md"
        >

          <Card
            sx={{ mt: 20, p: 2, border: "1px solid #5C5C5C", borderRadius: 2 }}
          >
            <Grid container spacing={2}>
              {[
                {
                  label: "Adults",
                  subLabel: "12 & Above",
                  value: adults,
                  setValue: setAdults,
                },
                {
                  label: "Children",
                  subLabel: "2 Years - 12 Years",
                  value: children,
                  setValue: setChildren,
                },
                {
                  label: "Infants",
                  subLabel: "6 month - 2 Years",
                  value: infants,
                  setValue: setInfants,
                },
              ].map(({ label, subLabel, value, setValue }) => (
                <Grid item xs={4} key={label} textAlign="center">
                  <Typography
                    variant="subtitle1"
                    sx={{ textDecoration: "underline" }}
                  >
                    {label}
                  </Typography>
                  <Typography variant="caption" display="block">
                    {subLabel}
                  </Typography>
                  <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    sx={{ mt: 1 }}
                  >
                    <IconButton
                      onClick={() => setValue(Math.max(0, value - 1))}
                      sx={{
                        background: "#00C29B",
                        borderRadius: "10px 0px 0px 10px",
                      }}
                    >
                      <RemoveIcon />
                    </IconButton>
                    <Typography
                      sx={{ background: "#00C29B", padding: "8px", mx: 0.5 }}
                    >
                      {value}
                    </Typography>
                    <IconButton
                      onClick={() => setValue(value + 1)}
                      sx={{
                        background: "#00C29B",
                        borderRadius: "0px 10px 10px 0px",
                      }}
                    >
                      <AddIcon />
                    </IconButton>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Card>

          {/* Room Category */}
          <Typography variant="h6" sx={{ mt: 3 }}>
            Room Category
          </Typography>

          {rooms.map((room) => (
            <Card
              key={room.id}
              sx={{ mt: 2, p: 2, border: "1px solid #5C5C5C", borderRadius: 2 }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box display="flex" alignItems="center">
                  <input type="radio" name="roomSelection" defaultChecked />
                  <Box ml={1}>
                    <Box display="flex" alignItems="center" justifyContent={"space-between"} width="100%">
                      <Typography fontWeight="bold">{room.category}</Typography>
                      <IconButton justifyContent="end">
                        <VisibilityIcon />
                      </IconButton>
                    </Box>
                    <Typography>
                      {room.price} €{" "}
                      <span style={{ fontSize: "12px" }}>Per guest/night</span>
                    </Typography>
                  </Box>
                </Box>
                <Typography fontWeight="bold">
                  Sub-Total {room.subtotal} €
                </Typography>

              </Box>
            </Card>
          ))}
          {rooms.map((room) => (
            <Card
              key={room.id}
              sx={{ mt: 2, p: 2, border: "1px solid #5C5C5C", borderRadius: 2 }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box display="flex" alignItems="center">
                  <input type="radio" name="roomSelection" defaultChecked />
                  <Box ml={1}>
                    <Typography fontWeight="bold">{room.category}</Typography>
                    <Typography>
                      {room.price} €{" "}
                      <span style={{ fontSize: "12px" }}>Per guest/night</span>
                    </Typography>
                  </Box>
                </Box>
                <Typography fontWeight="bold">
                  Sub-Total {room.subtotal} €
                </Typography>
                <IconButton>
                  <VisibilityIcon />
                </IconButton>
              </Box>
            </Card>
          ))}
          {/* Add Another Room */}
          <Box
            display="flex"
            alignItems="center"
            sx={{ mt: 2, cursor: "pointer" }}
            onClick={handleAddRoom}
          >
            <Typography color="black">+ Add Another Room</Typography>
          </Box>

          {/* Continue Button */}
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              bgcolor: "#00C29B",
              color: "white",
              "&:hover": { bgcolor: "#3A946A" },
            }}
            onClick={handleClick}
          >
            Continue
          </Button>
        </Container>
      </Layout>
    </>
  );
};

export default cruiseCategoryPage;
