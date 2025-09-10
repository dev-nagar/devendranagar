// import { useState } from "react";
// import {
//   Box,
//   Button,
//   Dialog,
//   Grid,
//   Typography,
//   ToggleButton,
//   ToggleButtonGroup,
// } from "@mui/material";
// import ChairIcon from "@mui/icons-material/Chair";

// export default function SeatSelectionModal({ open, handleClose,onConfirm,currentSeat }) {
//   const [selectedSeats, setSelectedSeats] = useState(1);

//   const handleSeatChange = (_, newSeats) => {
//     if (newSeats !== null) setSelectedSeats(newSeats);
//   };

//   return (
//     <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//       <Box p={3} textAlign="center">
//         <Typography variant="h6" mb={2}>
//           How many seats?
//         </Typography>
//         <ChairIcon fontSize="large" color="error" />

//         <ToggleButtonGroup
//           value={selectedSeats}
//           exclusive
//           onChange={handleSeatChange}
//           sx={{ my: 2 }}
//         >
//           {[...Array(10).keys()].map((n) => (
//             <ToggleButton key={n + 1} value={n + 1}>
//               {n + 1}
//             </ToggleButton>
//           ))}
//         </ToggleButtonGroup>

//         <Grid container spacing={2} my={2}>
//           {["Gold", "Platinum", "Royal", "Box"].map((category, index) => (
//             <Grid item xs={6} key={index}>
//               <Typography variant="body1" fontWeight="bold">
//                 {category}
//               </Typography>
//               <Typography variant="body2">{170 + index * 10} €</Typography>
//               <Typography variant="caption" color="success.main">
//                 Available
//               </Typography>
//             </Grid>
//           ))}
//         </Grid>

//         <Button
//           variant="contained"
//           color="success"
//           fullWidth
//           onClick={handleClose}
//         >
//           Select Seats
//         </Button>
//       </Box>
//     </Dialog>
//   );
// }

import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  Grid,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import ChairIcon from "@mui/icons-material/Chair";

export default function SeatSelectionModal({ 
  open, 
  handleClose, 
  onConfirm,
  currentSeat 
}) {
  const [seatCount, setSeatCount] = useState(1);

  const handleSeatChange = (_, newCount) => {
    if (newCount !== null) setSeatCount(newCount);
  };

  const handleConfirm = () => {
    onConfirm(seatCount);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <Box p={3} textAlign="center">
        <Typography variant="h6" mb={2}>
          Select seats starting from {currentSeat}
        </Typography>
        <ChairIcon fontSize="large" color={seatCount > 0 ? "success" : "error"} />

        <Typography variant="subtitle1" my={2}>
          How many seats would you like?
        </Typography>
        
        <ToggleButtonGroup
          value={seatCount}
          exclusive
          onChange={handleSeatChange}
          sx={{ my: 2 }}
        >
          {[...Array(10).keys()].map((n) => (
            <ToggleButton key={n + 1} value={n + 1}>
              {n + 1}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <Grid container spacing={2} my={2}>
          {["Gold", "Platinum", "Royal", "Box"].map((category, index) => (
            <Grid item xs={6} key={index}>
              <Typography variant="body1" fontWeight="bold">
                {category}
              </Typography>
              <Typography variant="body2">{170 + index * 10} €</Typography>
              <Typography variant="caption" color="success.main">
                Available
              </Typography>
            </Grid>
          ))}
        </Grid>

        <Button
          variant="contained"
          color="success"
          fullWidth
          onClick={handleConfirm}
        >
          Select {seatCount} Seat{seatCount !== 1 ? 's' : ''}
        </Button>
      </Box>
    </Dialog>
  );
}
