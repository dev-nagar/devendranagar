import React, { useState, useEffect } from "react";
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Paper, Pagination, Grid, Typography, Container, CircularProgress, MenuItem, Select, FormControl, InputLabel, TextField
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import { Search, Visibility } from "@mui/icons-material";
import { styled } from "@mui/system";
import ContactSupport from './ContactSupport'; 

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  borderBottom: "1px solid #00C29B",
}));

const staticOrders = [
  {
    customer_name: "John Doe",
    order_id: "ORD001",
    total_price: "₹1500",
    ordered_at: "2025-05-16T14:30:00",
    status: "Confirmed",
    is_paid: true,
  },
  {
    customer_name: "Jane Smith",
    order_id: "ORD002",
    total_price: "₹2200",
    ordered_at: "2025-05-15T11:15:00",
    status: "Pending",
    is_paid: false,
  },
  {
    customer_name: "Rahul Sharma",
    order_id: "ORD003",
    total_price: "₹890",
    ordered_at: "2025-05-14T09:45:00",
    status: "Delivered",
    is_paid: true,
  },
];

const TicketManagement = () => {
    const [showCreateForm, setShowCreateForm] = useState(false);
  const router = useRouter();
  const searchparam = useSearchParams();
  const queryStatus = searchparam.get("status");

  const [allOrdersList, setAllOrdersList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filterOption, setFilterOption] = useState({
    page: 1,
    page_size: 10,
    totalPages: 1,
    status: queryStatus != null ? queryStatus : "",
    search: "",
  });

  useEffect(() => {
    // Static data load
    setLoading(true);
    setTimeout(() => {
      setAllOrdersList(staticOrders);
      setLoading(false);
    }, 500); // mimic async delay
  }, []);

  const handlePageChange = (event, newPage) => {
    setFilterOption((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  const StyledPagination = styled(Pagination)(({ theme }) => ({
    "& .MuiPaginationItem-root": {
      borderRadius: "50%",
      backgroundColor: "#FFFFFF",
      color: "#000000",
      border: "1px solid #0000002E",
      "&.Mui-selected": {
        backgroundColor: "#00C29B",
        color: "#fff",
      },
      "&:hover": {
        backgroundColor: "#00C29B",
      },
    },
  }));

    if (showCreateForm) {
    return <ContactSupport />;
  }

  return (
    <Box style={{ display: "flex", flexDirection: { xs: "column", md: "row" } }}>
      <Box
        className="mt-4"
        style={{
          flexGrow: 1,
          p: { xs: 2, md: 2 },
          width: "100%",
          overflowX: "auto",
        }}
      >
        <Container maxWidth="xxl">
          <Box sx={{ p: 2 }}>
            <Grid container alignItems="center" spacing={2} sx={{ mb: 2 }}>
              <Grid item xs>
                <Typography
                  variant="h5"
                  gutterBottom
                  align="center"
                  sx={{ fontWeight: 600 }}
                >
                  Ticket List
                </Typography>
              </Grid>
            </Grid>

            <Box sx={{ display: "flex", alignItems: "center", mb: 0, mt: 2 }}>
              <Grid
                container
                alignItems="center"
                justifyContent="space-between"
                spacing={2}
                sx={{ mb: 2 }}
              >
                <Grid item xs={12} md={6} >
                  <TextField
                    variant="outlined"
                    size="small"
                    placeholder="Search Orders..."
                    value={filterOption.search}
                    onChange={(e) =>
                      setFilterOption((prev) => ({
                        ...prev,
                        search: e.target.value,
                        page: 1,
                      }))
                    }
                    InputProps={{
                      endAdornment: (
                        <IconButton>
                          <SearchIcon />
                        </IconButton>
                      ),
                      style: {
                        borderRadius: "10px",
                        backgroundColor: "#F3F3F3",
                      },
                    }}
                    sx={{
                      flexGrow: 1,
                      borderRadius: "10px",
                      backgroundColor: "#F3F3F3",
                    }}
                  />
                </Grid>
                <Grid item xs={12} md="auto" display="flex" justifyContent="flex-end" mt={{ xs: 2, md: 0 }}>
              
                  <button
                       onClick={() => setShowCreateForm(true)}
                    style={{
                      padding: "8px 16px",
                      backgroundColor: "#00C29B",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      marginLeft: "10px",
                    }}
                  >
                     Create New Ticket
                  </button>
                </Grid>
              </Grid>
            </Box>

            {loading ? (
              <Box display="flex" justifyContent="center" mt={5}>
                <CircularProgress style={{ color: "#00C29B" }} />
              </Box>
            ) : (
              <>
                <TableContainer
                  className="comman-table-css"
                  component={Paper}
                  sx={{
                    border: "1px solid #00C29B",
                    borderRadius: "8px",
                    mt: 2,
                  }}
                >
                  <Table>
                    <TableHead>
                      <TableRow>
                        <StyledTableCell>Ticket No:</StyledTableCell>
                        <StyledTableCell>Title:</StyledTableCell>
                        <StyledTableCell>Description</StyledTableCell>
                        <StyledTableCell>Date</StyledTableCell>
                        <StyledTableCell>Status</StyledTableCell>
                        <StyledTableCell>Message</StyledTableCell>
                      </TableRow>
                    </TableHead>
                  
                  </Table>
                </TableContainer>

                <Grid container justifyContent="flex-end" sx={{ mt: 3 }}>
                  <StyledPagination
                    count={filterOption.totalPages}
                    page={filterOption.page}
                    onChange={handlePageChange}
                    shape="rounded"
                    color="primary"
                  />
                </Grid>
              </>
            )}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default TicketManagement;