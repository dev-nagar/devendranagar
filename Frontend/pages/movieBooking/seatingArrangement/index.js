// "use client";
// import React, { useState } from "react";
// import { Box, Button, Grid, Typography, IconButton } from "@mui/material";
// import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
// import CircleIcon from "@mui/icons-material/Circle";
// import SeatSelectionModal from "../seatingPopup";
// import { useRouter } from "next/router";

// const seatsData = {
//   Royal: { price: 190, rows: ["L"] },
//   Prime: { price: 180, rows: ["K", "I", "H", "G", "F"] },
//   Executive: { price: 170, rows: ["E", "D", "C", "B", "A"] },
// };

// const seatStatus = {
//   available: "#DFF0D8",
//   sold: "#BDBDBD",
//   selected: "#4CAF50",
//   bestseller: "#FFC107",
// };

// const SeatSelection = () => {
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const [openModal, setOpenModal] = useState(false);
//   const [currentSeat, setCurrentSeat] = useState(null);
//   const [seatCount, setSeatCount] = useState(1);
//   const router = useRouter();

//   const handleSeatClick = (seat) => {
//     setCurrentSeat(seat);
//     setOpenModal(true);
//   };

//   const handleCloseModal = () => {
//     setOpenModal(false);
//   };

//   const handleConfirmSelection = (count) => {
//     const row = currentSeat.match(/[A-Z]/)[0];
//     const seatNum = parseInt(currentSeat.match(/\d+/)[0]);
//     const newSeats = [];
    
//     for (let i = 0; i < count; i++) {
//       const adjacentSeat = `${row}${seatNum + i}`;
//       if (!selectedSeats.includes(adjacentSeat)) {
//         newSeats.push(adjacentSeat);
//       }
//     }
    
//     setSelectedSeats([...selectedSeats, ...newSeats]);
//     setOpenModal(false);
//   };

//   const handleRoute = () => {
//     router.push("/movieBooking/paymentReview");
//   }


//   return (
//     <Box sx={{ p: 3, textAlign: "center" }}>
//       <Typography variant="h5" fontWeight="bold">
//         Game Changer
//       </Typography>
//       <Typography>
//         Cine Square - Cinemas | Mon, 6 Jan 2025 | 10:00 PM
//       </Typography>
//       <Box sx={{ display: "flex", justifyContent: "center", gap: 2, my: 2 }}>
//         {["05:30PM", "08:30PM", "11:00PM"].map((time) => (
//           <Button
//             key={time}
//             variant="contained"
//             color={time === "08:30PM" ? "success" : "inherit"}
//           >
//             {time}
//           </Button>
//         ))}
//       </Box>

//       {Object.entries(seatsData).map(([category, { price, rows }]) => (
//         <Box key={category} sx={{ textAlign: "left", my: 2 }}>
//           <Typography variant="h6">
//             {price}€ - {category}
//           </Typography>
//           {rows.map((row) => (
//             <Grid
//               key={row}
//               container
//               spacing={1}
//               sx={{ justifyContent: "center" }}
//             >
//               <Typography
//                 variant="body1"
//                 sx={{ width: 20, textAlign: "center" }}
//               >
//                 {row}
//               </Typography>
//               {[...Array(20)].map((_, i) => {
//                 const seat = `${row}${i + 1}`;
//                 const isSelected = selectedSeats.includes(seat);
//                 return (
//                   <Grid item key={seat}>
//                     <IconButton
//                       onClick={() => handleSeatClick(seat)}
//                       sx={{
//                         backgroundColor: isSelected
//                           ? seatStatus.selected
//                           : seatStatus.available,
//                         width: 30,
//                         height: 30,
//                         borderRadius: 1,
//                       }}
//                     >
//                       {isSelected ? (
//                         <CheckCircleOutlineIcon color="success" />
//                       ) : (
//                         <CircleIcon />
//                       )}
//                     </IconButton>
//                   </Grid>
//                 );
//               })}
//             </Grid>
//           ))}
//         </Box>
//       ))}

//       <Button
//         variant="contained"
//         color="success"
//         sx={{ width: "100%", maxWidth: 400, mt: 3 }}
//         disabled={selectedSeats.length === 0}
//         onClick={handleRoute}
//       >
//         Pay ({selectedSeats.length} seats selected)
//       </Button>
//       <SeatSelectionModal
//         open={openModal}
//         handleClose={handleCloseModal}
//         onConfirm={handleConfirmSelection}
//         currentSeat={currentSeat}
//       />
//     </Box>
//   );
// }


// export default SeatSelection;


"use client";
import React, { useState } from "react";
import { Box, Button, Grid, Typography, IconButton, Chip, Stack,Checkbox,FormControlLabel } from "@mui/material";
import SeatSelectionModal from "../seatingPopup";
import { useRouter } from "next/router";

const seatsData = {
  Royal: {
    price: 190,
    rows: ["L"],
    color: "#0000008F",
    seatsPerRow: 21,
    position: "center"
  },
  Prime: {
    price: 180,
    rows: ["K", "H", "G", "F", "E"],
    color: "#0000008F",
    seatsPerRow: 7,
    position: "center"
  },
  Executive: {
    price: 170,
    rows: ["D", "C", "B", "A", "T"],
    color: "#0000008F",
    seatsPerRow: 7,
    position: "center"
  }
};

const seatStatus = {
  available: "#fff",
  sold: "#C2C2C2",
  selected: "#C2C2C2",
  vaiting: "#FCC503",
};

const SeatSelection = () => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [currentSeat, setCurrentSeat] = useState(null);
  const [isUserSelected, setIsUserSelected] = useState(false); // New state for checkbox
  const router = useRouter();

  const handleSeatClick = (seat) => {
    setCurrentSeat(seat);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleConfirmSelection = (count) => {
    const row = currentSeat.match(/[A-Z]/)[0];
    const seatNum = parseInt(currentSeat.match(/\d+/)[0]);
    const newSeats = [];
    
    for (let i = 0; i < count; i++) {
      const adjacentSeat = `${row}${seatNum + i}`;
      if (!selectedSeats.includes(adjacentSeat)) {
        newSeats.push(adjacentSeat);
      }
    }
    
    setSelectedSeats([...selectedSeats, ...newSeats]);
    setOpenModal(false);
  };

  const handleRoute = () => {
    router.push("/movieBooking/paymentReview");
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, margin: '0 auto' }}>
      {/* Movie Title and Info */}
      <Typography variant="h5" fontWeight="bold" textAlign="center">
        Game Changer
      </Typography>
      <Typography variant="body1" textAlign="center" mb={3}>
        Cine square - Cinemas | Mon. 6 Jan 2025 | 10:00 PM
      </Typography>

      {/* Show Times */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 4 }}>
        {["05:30PM", "08:30PM", "11:00PM"].map((time) => (
          <Button
            key={time}
            variant="outlined"
            sx={{
              borderRadius: '20px',
              textTransform: 'none',
              color: time === "08:30PM" ? '#00C29B' : 'inherit',
              borderColor: time === "08:30PM" ? '#00C29B' : 'inherit'
            }}
          >
            {time}
          </Button>
        ))}
      </Box>

      {/* Seat Legend */}
      <Stack direction="row" spacing={2} mb={3} justifyContent="end" flexWrap="wrap">
        <Chip label="Bestseller" sx={{ bgcolor: seatStatus.bestseller }} />
        <Chip label="Selected" sx={{ bgcolor: seatStatus.selected, color: 'white' }} />
        <Chip label="Sold" sx={{ bgcolor: seatStatus.sold }} />
        <Chip label="Available" sx={{ bgcolor: seatStatus.available, border: '1px solid #00C29B' }} />
      </Stack>

      {/* Theater Screen */}
      {/* <Box sx={{
        width: '80%',
        height: '20px',
        backgroundColor: '#e0e0e0',
        margin: '0 auto 30px',
        textAlign: 'center',
        borderRadius: '4px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
      }}>
        <Typography variant="caption">SCREEN</Typography>
      </Box> */}

      {/* Royal Section (190€ - Single Row) */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: seatsData.Royal.color }}>
          {seatsData.Royal.price}€ - Royal
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
          <Typography variant="body1" sx={{ width: 24, textAlign: 'center', mr: 1, fontWeight: 'bold' }}>
            {seatsData.Royal.rows[0]}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {[...Array(seatsData.Royal.seatsPerRow)].map((_, i) => {
              const seat = `${seatsData.Royal.rows[0]}${i + 1}`;
              const isSelected = selectedSeats.includes(seat);
              return (
                <IconButton
                  key={seat}
                  onClick={() => handleSeatClick(seat)}
                  size="small"
                  sx={{
                    bgcolor: isSelected ? seatStatus.selected : seatStatus.available,
                    width: 28,
                    height: 28,
                    borderRadius: '4px',
                    border: '1px solid #00C29B',
                    color: isSelected ? 'white' : 'inherit'
                  }}
                >
                  <Typography variant="caption">{i + 1}</Typography>
                </IconButton>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* Prime Section (180€ - Three Columns) */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: seatsData.Prime.color }} textAlign="center">
          {seatsData.Prime.price}€ - Prime
        </Typography>
        <Grid container spacing={2} justifyContent="center">
          {[1, 2, 3].map((col) => (
            <Grid item key={col}>
              {seatsData.Prime.rows.map((row, rowIndex) => (
                <Box key={`${row}-${col}`} sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                  {rowIndex === 0 && (
                    <Typography variant="body1" sx={{ width: 24, textAlign: 'center', mr: 1, fontWeight: 'bold' }}>
                      {row}
                    </Typography>
                  )}
                  {rowIndex !== 0 && <Box sx={{ width: 24, mr: 1 }} />}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {[...Array(seatsData.Prime.seatsPerRow)].map((_, i) => {
                      const seatNum = i + 1 + ((col - 1) * seatsData.Prime.seatsPerRow);
                      const seat = `${row}${seatNum}`;
                      const isSelected = selectedSeats.includes(seat);
                      return (
                        <IconButton
                          key={seat}
                          onClick={() => handleSeatClick(seat)}
                          size="small"
                          sx={{
                            bgcolor: isSelected ? seatStatus.selected : seatStatus.available,
                            width: 28,
                            height: 28,
                            borderRadius: '4px',
                            border: '1px solid #00C29B',
                            color: isSelected ? 'white' : 'inherit'
                          }}
                        >
                          <Typography variant="caption">{seatNum}</Typography>
                        </IconButton>
                      );
                    })}
                  </Box>
                </Box>
              ))}
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Executive Section (170€ - Three Columns) */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: seatsData.Executive.color }} textAlign="center">
          {seatsData.Executive.price}€ - Executive
        </Typography>
        <Grid container spacing={2} justifyContent="center">
          {[1, 2, 3].map((col) => (
            <Grid item key={col}>
              {seatsData.Executive.rows.map((row, rowIndex) => (
                <Box key={`${row}-${col}`} sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                  {rowIndex === 0 && (
                    <Typography variant="body1" sx={{ width: 24, textAlign: 'center', mr: 1, fontWeight: 'bold' }}>
                      {row}
                    </Typography>
                  )}
                  {rowIndex !== 0 && <Box sx={{ width: 24, mr: 1 }} />}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {[...Array(seatsData.Executive.seatsPerRow)].map((_, i) => {
                      const seatNum = i + 1 + ((col - 1) * seatsData.Executive.seatsPerRow);
                      const seat = `${row}${seatNum}`;
                      const isSelected = selectedSeats.includes(seat);
                      return (
                        <IconButton
                          key={seat}
                          onClick={() => handleSeatClick(seat)}
                          size="small"
                          sx={{
                            bgcolor: isSelected ? seatStatus.selected : seatStatus.available,
                            width: 28,
                            height: 28,
                            borderRadius: '4px',
                            border: '1px solid #00C29B',
                            color: isSelected ? 'white' : 'inherit'
                          }}
                        >
                          <Typography variant="caption">{seatNum}</Typography>
                        </IconButton>
                      );
                    })}
                  </Box>
                </Box>
              ))}
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Pay Button */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <Button
          variant="contained"
          color="success"
          sx={{
            px: 6,
            py: 1.5,
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
          disabled={selectedSeats.length === 0}
          onClick={handleRoute}
        >
          Pay
        </Button>
      </Box>

      <SeatSelectionModal
        open={openModal}
        handleClose={handleCloseModal}
        onConfirm={handleConfirmSelection}
        currentSeat={currentSeat}
      />
    </Box>
  );
};

export default SeatSelection;