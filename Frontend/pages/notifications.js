import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import {
  getNotification,
  deleteNotificationIdRequest,
  deleteNotificationRequest,
} from "@/store/notification/action";
import {
  Container,
  Box,
  Typography,
  IconButton,
  Avatar,
  Divider,
  Paper,
  Grid,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SidebarUser from "./sidebarUser";
import HeaderUser from "@/pages/header/Header";
import PageHead from "@/components/layout/PageHead";
import UserFooter from "@/pages/footer/Footer";
import { Trash } from "lucide-react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const Notifications = () => {
  const {t}=useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notifications);

  // Get new and old notifications separately from API response
  const newNotifications = notifications?.notifications?.data || [];
  const oldNotifications = notifications?.notifications?.data2 || [];

  // Transform new notifications
  const transformedNewNotifications = newNotifications.map((notification) => ({
    id: notification.id,
    sender: notification.sender?.username || "Unknown",
    text: notification.message,
    time: notification.created_at_display,
    date:
      new Date(notification.created_at).toDateString() ===
      new Date().toDateString()
        ? "today"
        : "yesterday",
    isNew: true,
    title: notification?.title,
    profileImage: notification.sender?.profileImage,
  }));

  // Transform old notifications
  const transformedOldNotifications = oldNotifications.map((notification) => ({
    id: notification.id,
    sender: notification.sender?.username || "Unknown",
    text: notification.message,
    time: notification.created_at_display,
    date:
      new Date(notification.created_at).toDateString() ===
      new Date().toDateString()
        ? "today"
        : "yesterday",
    isNew: false,
    title: notification?.title,
    profileImage: notification.sender?.profileImage,
  }));

  useEffect(() => {
    dispatch(getNotification());
  }, [dispatch]);

  const handleNotificationClick = (id) => {
    // router.push(`/notification/${id}`);
  };

  const handleDeleteNotificationId = (id) => {
    dispatch(
      deleteNotificationIdRequest(id, (response, error) => {
        if (response?.statusCode === 200) {
          toast.success(response?.message);
          dispatch(getNotification());
        } else {
          toast.error(error?.message || "Failed to delete notification.");
        }
      })
    );
  };

  const handleDeleteAllNotification = () => {
    dispatch(
      deleteNotificationRequest((response, error) => {
        if (response?.statusCode === 200) {
          toast.success(response?.message);
          dispatch(getNotification());
        } else {
          toast.error(error?.message || "Failed to delete notification.");
        }
      })
    );
  };

  // Function to render notification list
  const renderNotificationList = (notificationList) => {
    return notificationList.map((notification) => (
      <Paper
        key={notification.id}
        elevation={1}
        sx={{
          display: "flex",
          alignItems: "flex-start",
          gap: { xs: 1, sm: 2 },
          p: { xs: 1, sm: 2 },
          mb: { xs: 1.5, sm: 2 },
          borderRadius: 2,
          cursor: "pointer",
          boxShadow: "none",
          border: "1px solid #0003",
        }}
        onClick={() => handleNotificationClick(notification.id)}
      >
        <Avatar
          src={notification?.profileImage || "/assets/Profileimg/profile.jpeg"}
          alt="Profile"
          sx={{
            width: 50,
            height: 50,
            flexShrink: 0,
          }}
        />
        <Box flexGrow={1}>
          <Typography
            variant="subtitle1"
            fontWeight={600}
            sx={{
              fontSize: {
                lg: "16px",
                md: "16px",
                sm: "16px",
                xs: "14px",
              },
            }}
          >
            {notification.title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              mb: 0.5,
              fontSize: {
                lg: "16px",
                md: "16px",
                sm: "16px",
                xs: "14px",
              },
            }}
          >
            {notification.text}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              fontSize: {
                lg: "16px",
                md: "16px",
                sm: "16px",
                xs: "14px",
              },
            }}
          >
            {notification.time}
          </Typography>
        </Box>
        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            handleDeleteNotificationId(notification.id);
          }}
          sx={{
            "&:hover": {
              backgroundColor: "#ffe6e6",
            },
          }}
        >
          <Trash color="red" />
        </IconButton>
      </Paper>
    ));
  };

  return (
    <>
      <PageHead headTitle={"Notifications"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container maxWidth="md" className="container-main">
          <Box sx={{ py: { xs: 0.5, sm: 1 } }}>
            {/* Header */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              flexWrap="wrap"
              sx={{
                px: { xs: 1.5, sm: 2 },
                py: { xs: 0.5, sm: 1 },
              }}
            >
              <Typography
                mb={{ xs: 2, md: 0 }}
                sx={{
                  fontSize: { lg: "18px", md: "16px", sm: "16px", xs: "14px" },
                }}
              >
                {t("sidebar.notifications")}
              </Typography>
              {transformedNewNotifications.length > 0 && (
                <Typography
                  color="red"
                  onClick={handleDeleteAllNotification}
                  sx={{
                    cursor: "pointer",
                    fontSize: {
                      lg: "18px",
                      md: "16px",
                      sm: "16px",
                      xs: "14px",
                    },
                  }}
                >
                  {t("Messages.ClearAll")}
                </Typography>
              )}
            </Box>

            {/* Notifications List */}
            <Box px={{ xs: 1, sm: 2, md: 2, lg: 2 }}>
              {transformedNewNotifications.length === 0 &&
              transformedOldNotifications.length === 0 ? (
                <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "50vh",
                  textAlign: "center",
                }}
              >
                {/* Bell Icon */}
                <Box sx={{ width: "120px", height: "120px", mb: 2 }}>
                  <img
                    src="/notifications.jpeg" // replace with bell icon image path
                    alt="No Notifications"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* Text */}
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                  {t("notification.noNotification")}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {t("notification.youCaughtUp")}
                </Typography>
              </Box>
              ) : (
                <>
                  {/* New Notifications Section */}
                  {transformedNewNotifications.length > 0 && (
                    <Box mb={3}>
                      <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        gutterBottom
                        sx={{
                          fontSize: {
                            lg: "18px",
                            md: "16px",
                            sm: "16px",
                            xs: "14px",
                          },
                          mb: 1,
                        }}
                      >
                        {t("notification.new")}
                      </Typography>
                      {renderNotificationList(transformedNewNotifications)}
                    </Box>
                  )}

                  {/* Old Notifications Section */}
                  {transformedOldNotifications.length > 0 && (
                    <Box mb={3}>
                      <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        gutterBottom
                        sx={{
                          fontSize: {
                            lg: "18px",
                            md: "16px",
                            sm: "16px",
                            xs: "14px",
                          },
                          mb: 1,
                        }}
                      >
                        {t("notification.old")}
                      </Typography>
                      {renderNotificationList(transformedOldNotifications)}
                    </Box>
                  )}
                </>
              )}
            </Box>
          </Box>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default Notifications;
