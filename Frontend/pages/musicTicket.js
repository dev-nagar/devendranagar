import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Container, Typography, Button, Box } from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import PageHead from "@/components/layout/PageHead";
import HeaderUser from "./header/Header";
import SidebarUser from "./sidebarUser";
import UserFooter from "./footer/Footer";
import { useDispatch, useSelector } from "react-redux";
import { fetchMusicData } from "@/store/hotelDetails/action";

const MusicTicket = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const searchParams = useSearchParams();
    const productID = searchParams.get("productId");
    const { hotelDetails } = useSelector((state) => state.hotelDetails);

    // State for ticket quantities
    const [ticketQuantities, setTicketQuantities] = useState({});

    useEffect(() => {
        if (productID) {
            dispatch(fetchMusicData(productID));
        }
    }, [dispatch, productID]);

    // Initialize ticket quantities when hotelDetails changes
    useEffect(() => {
        if (hotelDetails?.data?.ticket) {
            const initialQuantities = hotelDetails.data.ticket.reduce((acc, ticket) => ({
                ...acc,
                [ticket.id]: 0
            }), {});
            setTicketQuantities(initialQuantities);
        }
    }, [hotelDetails]);

    // Handle ticket quantity changes
    const handleTicketChange = (ticketId, increment) => {
        setTicketQuantities(prev => {
            const currentQuantity = prev[ticketId] || 0;
            if (increment) {
                return { ...prev, [ticketId]: currentQuantity + 1 };
            } else if (currentQuantity > 0) {
                return { ...prev, [ticketId]: currentQuantity - 1 };
            }
            return prev;
        });
    };

    // Handle form submission
    const handleSubmit = () => {
        const totalTickets = Object.values(ticketQuantities).reduce((sum, qty) => sum + qty, 0);
        if (totalTickets === 0) {
            alert("Please select at least one ticket.");
            return;
        }

        const totalPrice = hotelDetails?.data?.ticket?.reduce((sum, ticket) => {
            return sum + (ticketQuantities[ticket.id] || 0) * parseFloat(ticket.price);
        }, 0) || 0;

        const formData = {
            tickets: ticketQuantities,
            totalPrice
        };
        console.log(formData);
        router.push("/orderYourWay/customerDetail");
    };

    if (!hotelDetails?.data) {
        return <Typography>Loading...</Typography>;
    }

    const { product_name, ticket } = hotelDetails.data;

    return (
        <>
            <div className="all-main-container">
                <HeaderUser />
                <SidebarUser />
                <Container fluid className="container-main">
                    <PageHead headTitle={product_name} />
                    <div className="row mt-20">
                        <Container>
                            <div className="box-boking">
                                <div className="col-12 text-center">
                                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                                        {product_name}
                                    </Typography>
                                </div>

                                {/* Ticket Selection */}
                                <Typography variant="h6" sx={{ mt: 3, mb: 2, fontWeight: "bold" }}>
                                    Select Ticket
                                </Typography>

                                {/* Dynamic Ticket Display */}
                                {ticket?.length > 0 ? (
                                    ticket.map((ticketItem) => (
                                        <Box
                                            key={ticketItem.id}
                                            sx={{
                                                border: "1px solid #e0e0e0",
                                                borderRadius: "12px",
                                                p: 3,
                                                mb: 2,
                                            }}
                                        >
                                            {/* Box for Name, Price, and Add Button */}
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <Typography variant="subtitle1" sx={{ fontWeight: "500" }}>
                                                    {ticketItem.name}
                                                </Typography>
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                                    <Typography variant="h6">
                                                        {parseFloat(ticketItem.price).toFixed(2)} €
                                                    </Typography>
                                                    {ticketQuantities[ticketItem.id] === 0 ? (
                                                        <Button
                                                            onClick={() => handleTicketChange(ticketItem.id, true)}
                                                            variant="outlined"
                                                            sx={{
                                                                borderRadius: "8px",
                                                                textTransform: "none",
                                                                borderColor: "#e0e0e0",
                                                                color: "#000",
                                                            }}
                                                        >
                                                            Add
                                                        </Button>
                                                    ) : (
                                                        <Box
                                                            sx={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                border: "1px solid #e0e0e0",
                                                                borderRadius: "8px",
                                                            }}
                                                        >
                                                            <Button
                                                                onClick={() => handleTicketChange(ticketItem.id, false)}
                                                                disabled={ticketQuantities[ticketItem.id] === 0}
                                                                sx={{ minWidth: "40px", color: "#000" }}
                                                            >
                                                                <RemoveIcon />
                                                            </Button>
                                                            <Typography sx={{ px: 2 }}>
                                                                {ticketQuantities[ticketItem.id]}
                                                            </Typography>
                                                            <Button
                                                                onClick={() => handleTicketChange(ticketItem.id, true)}
                                                                sx={{ minWidth: "40px", color: "#000" }}
                                                            >
                                                                <AddIcon />
                                                            </Button>
                                                        </Box>
                                                    )}
                                                </Box>
                                            </Box>

                                            {/* Box for Description with BorderTop */}
                                            <Box
                                                sx={{
                                                    borderTop: "1px solid #e0e0e0",
                                                    mt: 2,
                                                    pt: 2,
                                                }}
                                            >
                                                <Typography variant="body2" sx={{ color: "#666" }}>
                                                    {ticketItem.description}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    ))
                                ) : (
                                    <Typography variant="h6" sx={{ textAlign: "center", mt: 3, color: "#666" }}>
                                        No Tickets found right now
                                    </Typography>
                                )}

                                {/* Continue Button */}
                                {Object.values(ticketQuantities).reduce((sum, qty) => sum + qty, 0) > 0 && (
                                    <Button
                                        onClick={handleSubmit}
                                        type="submit"
                                        variant="contained"
                                        fullWidth
                                        className="btn btn-brand-lg font-md-bold"
                                        sx={{
                                            fontSize: "18px",
                                            borderRadius: "10px",
                                            fontWeight: "600",
                                            fontFamily: "Montserrat",
                                            mt: 2,
                                            backgroundColor: "#00C29B",
                                            "&:hover": {
                                                backgroundColor: "#3a8e6a",
                                            },
                                            "&:disabled": {
                                                backgroundColor: "#cccccc",
                                            },
                                        }}
                                    >
                                        Continue
                                    </Button>
                                )}
                            </div>
                        </Container>
                    </div>
                </Container>
            </div>
            <div className="footer-sidebar-space">
                <UserFooter />
            </div>
        </>
    );
};

export default MusicTicket;
