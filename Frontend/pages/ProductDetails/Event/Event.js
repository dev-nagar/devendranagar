import React, { useRef, useState } from "react";
import Head from "next/head";
import { IoAddCircleOutline } from "react-icons/io5";
import { Checkbox } from "@mui/material";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  Button,
  Stack,
} from "@mui/material";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EventIcon from "@mui/icons-material/Event";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { useTranslation } from "react-i18next";

const Event = ({ eventData = [], loading = false }) => {
  const {t}=useTranslation();
  const events = eventData?.store_events || [];
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [openEventDialog, setOpenDialog] = useState(false);
  // console.log("events data", events);
  const formatDateTime = (date, time) => {
    if (!date && !time) return "Date/Time not specified";
    return `${date || ""} ${time || ""}`.trim();
  };
  const handleCardClick = (event) => {
    setSelectedEvent(event);
    setOpenDialog(true);
  };
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedEvent(null);
  };

  console.log("eventData", eventData);
  return (
    <>
      <Box
        sx={{
          px: { xs: 0.5, sm: 2, md: 2, lg: 2 },
          py: { xs: 0.5, sm: 1, md: 2 },
          mb: { xs: 1, sm: 2, md: 2 },
        }}
      >
        <Grid container spacing={2}>
          {events?.map((event) => (
            <Grid item xs={12} sm={6} md={6} lg={4} key={event?.id}>
              <Card
                onClick={() => handleCardClick(event)}
                sx={{
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "1px solid #ddd",
                  transition: "box-shadow 0.3s ease",
                  boxShadow: "none",
                  "&:hover": {
                    cursor: "pointer",
                  },
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    image={event?.eventImage || "/dummyImage.png"}
                    alt={event?.eventTitle}
                    sx={{
                      width: "100%",
                      height: 140,
                      objectFit: "cover",
                    }}
                  />
                  <Typography
                    variant="subtitle1"
                    fontWeight={600}
                    noWrap
                    sx={{
                      position: "absolute",
                      bottom: 6,
                      left: 8,
                      right: 8,
                      color: "#fff",
                      padding: "4px 4px",
                    }}
                  >
                    {event?.eventTitle}
                  </Typography>
                </Box>
                <CardContent sx={{ p: 2, pb: "10px !important" }}>
                  <Stack
                    direction="row"
                    sx={{
                      mb: 1,
                      width: "100%",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box display="flex" alignItems="center">
                      <EventIcon
                        sx={{ fontSize: 20, mr: 0.5, color: "gray" }}
                      />
                      <Typography variant="body2" sx={{ color: "gray" }} noWrap>
                        {event?.startDate}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      <AccessTimeIcon
                        sx={{ fontSize: 20, mr: 0.5, color: "gray" }}
                      />
                      <Typography variant="body2" sx={{ color: "gray" }} noWrap>
                        {event?.startTime}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <PlaceOutlinedIcon sx={{ fontSize: 20, color: "gray" }} />
                    <Typography variant="body2" sx={{ color: "gray" }} noWrap>
                      {event?.eventAddress}
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
      <Dialog
        open={openEventDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontWeight: 700,
            color: "black",
            fontSize: "1.2rem",
            padding: "16px 24px",
          }}
        >
          {t("categoryVideo.eventDetails")}
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleCloseDialog}
            aria-label="close"
            sx={{
              padding: 0,
              "&:hover": {
                backgroundColor: "transparent",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ padding: "20px" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <CardMedia
              component="img"
              image={selectedEvent?.eventImage || "/dummyImage.png"}
              alt={selectedEvent?.eventTitle}
              sx={{
                width: "100%",
                maxHeight: "300px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <Box
              sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={600} sx={{ color: "black" }}>
                  {t("categoryVideo.eventStart")}
                </Typography>
                <Typography>{selectedEvent?.startTime}</Typography>
                <Typography>
                  {formatDateTime(selectedEvent?.startDate)}
                </Typography>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={600} sx={{ color: "black" }}>
                  {t("categoryVideo.eventEnd")}
                </Typography>
                <Typography>{selectedEvent?.endTime}</Typography>
                <Typography>
                  {formatDateTime(selectedEvent?.endDate)}
                </Typography>
              </Box>
            </Box>
            <Box>
              <Typography fontWeight={600} sx={{ color: "black" }}>
               {t("categoryVideo.eventTitle")}
              </Typography>
              <Typography>{selectedEvent?.eventTitle}</Typography>
            </Box>
            <Box>
              <Typography fontWeight={600} sx={{ color: "black" }}>
                {t("singleCategory.description")}
              </Typography>
              <Typography>{selectedEvent?.description}</Typography>
            </Box>
            <Box>
              <Typography fontWeight={600} sx={{ color: "black" }}>
                {t("addEmployee.address")}
              </Typography>
              <Typography>
                {selectedEvent?.eventAddress || t("addEmployee.address")}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ padding: "10px 24px" }}>
          <Button
            onClick={handleCloseDialog}
            variant="contained"
            sx={{
              backgroundColor: "red",
              color: "white",
              "&:hover": {
                backgroundColor: "red",
              },
              borderRadius: "8px",
              padding: "8px 24px",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            {t("Messages.close")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Event;
