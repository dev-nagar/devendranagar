import React, { useState, useEffect } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Paper,
  Pagination,
  Grid,
  Typography,
  Container,
  CircularProgress,
  TextField,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import { styled } from "@mui/system";
import ContactSupport from "@/components/helpSupport/ContactSupport";
import { fetchTicket } from "@/store/ticketManagement/action";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  borderBottom: "1px solid #00C29B",
}));
const TicketManagement = () => {
  const {t}=useTranslation();
  const dispatch = useDispatch();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const router = useRouter();
  const searchparam = useSearchParams();
  const queryStatus = searchparam.get("status");
  const [searchInput, setSearchInput] = useState("");
  const [filterOption, setFilterOption] = useState({
    page: 1,
    page_size: 10,
    status: queryStatus || "",
    search: "",
  });

  const { ticketManagement, loading } = useSelector(
    (state) => state.ticketManagement
  );
  const ticketData = ticketManagement?.data || [];
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilterOption((prev) => ({
        ...prev,
        search: searchInput,
        page: 1,
      }));
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    dispatch(fetchTicket());
  }, [dispatch]);

  const filteredTickets = ticketData.filter(
    (ticket) =>
      filterOption.search === "" ||
      ticket.subject
        .toLowerCase()
        .includes(filterOption.search.toLowerCase()) ||
      ticket.description
        .toLowerCase()
        .includes(filterOption.search.toLowerCase()) ||
      (ticket.ticket_id &&
        ticket.ticket_id
          .toString()
          .toLowerCase()
          .includes(filterOption.search.toLowerCase()))
  );

  const itemsPerPage = filterOption.page_size;
  const startIndex = (filterOption.page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTickets = filteredTickets.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);

  const handlePageChange = (event, newPage) => {
    setFilterOption((prev) => ({
      ...prev,
      page: newPage,
    }));
    window.scrollTo(0, 0);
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

  const formatDate = (dateString) => {
    return dayjs(dateString).format("DD/MM/YYYY");
  };

  if (showCreateForm) {
    return <ContactSupport />;
  }

  return (
    <>
      <Box sx={{ mt: 0 }}>
        <Grid
          container
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
          sx={{ flexDirection: { xs: "column", sm: "row" } }}
        >
          <Grid item xs={12} md={6} lg={6} sm={6} sx={{ width: "100%" }}>
            <TextField
              fullWidth
              variant="outlined"
              size="small"
              placeholder={t("ticketList.searchPlaceholder")}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              InputProps={{
                endAdornment: (
                  <IconButton>
                    <SearchIcon />
                  </IconButton>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  backgroundColor: "#F3F3F3",
                  "& fieldset": {
                    borderColor: "#ccc",
                  },
                  "&:hover fieldset": {
                    borderColor: "#00C29B",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#00C29B",
                  },
                },
              }}
            />
          </Grid>
          <Grid
            item
            xs={12}
            md={6}
            sm={6}
            sx={{
              display: "flex",
              justifyContent: { xs: "start", sm: "end" },
              width: "100%",
            }}
          >
            <Box>
              <Button
                onClick={() => setShowCreateForm(true)}
                sx={{
                  backgroundColor: "#00C29B",
                  color: "#fff",
                  borderRadius: "6px",
                  fontSize: { md: "18px", xs: "16px" },
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#3da36e",
                  },
                }}
              >
                {t("createTicket.title")}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
      {loading ? (
        <div className="text-center">
          <CircularProgress size={60} sx={{ color: "#00C29B" }} />
        </div>
      ) : (
        <>
          <TableContainer
            className="comman-table-css"
            component={Paper}
            sx={{
              border: "1px solid #00C29B",
              borderRadius: "8px",
              mt: 2,
              width: "100%",
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell>{t("ticketList.ticketId")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.subject")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.description")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.date")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.status")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.messages")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.ticketCategory")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.userType")}</StyledTableCell>
                  <StyledTableCell>{t("ticketList.documents")}</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedTickets.length > 0 ? (
                  paginatedTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <StyledTableCell>{ticket.ticket_id}</StyledTableCell>
                      <StyledTableCell>{ticket.subject}</StyledTableCell>
                      <StyledTableCell>{ticket.description}</StyledTableCell>
                      <StyledTableCell>
                        {formatDate(ticket.created_at)}
                      </StyledTableCell>
                      <StyledTableCell>
                        <span
                          style={{
                            color:
                              ticket.status === "open" ? "#00C29B" : "#FF0000",
                            fontWeight: "bold",
                          }}
                        >
                          {ticket.status.charAt(0).toUpperCase() +
                            ticket.status.slice(1)}
                        </span>
                      </StyledTableCell>
                      <StyledTableCell>
                        {ticket.chatNotifications}
                      </StyledTableCell>
                      <StyledTableCell>
                        {ticket.ticket_category
                          .split("_")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")}
                      </StyledTableCell>
                      <StyledTableCell>
                        {ticket.type_of_user.charAt(0).toUpperCase() +
                          ticket.type_of_user.slice(1)}
                      </StyledTableCell>
                      <StyledTableCell>
                        <img
                          src={
                            ticket.documents || "/assets/Images/dummy-image.png"
                          }
                          alt="document"
                          style={{
                            width: "50px",
                            height: "50px",
                            borderRadius: "50px",
                          }}
                        />
                      </StyledTableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <StyledTableCell colSpan={9} align="center">
                      {filterOption.search
                        ? "No tickets found matching your search"
                        : "No tickets available"}
                    </StyledTableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredTickets.length > filterOption.page_size && (
            <Grid
              container
              justifyContent="flex-end"
              sx={{ mt: 3, width: "100%", maxWidth: "100%" }}
            >
              <StyledPagination
                count={totalPages}
                page={filterOption.page}
                onChange={handlePageChange}
                shape="rounded"
                color="primary"
              />
            </Grid>
          )}
        </>
      )}
    </>
  );
};

export default TicketManagement;
