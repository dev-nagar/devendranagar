"use-client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserProfile, getprofileByBarcode, getSuggestedFriend, shareProfileLinkRequest } from "@/store/auth/userProfile/action";
import { Container, Box, Typography, Button, Grid, Avatar } from "@mui/material";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import PageHead from "@/components/layout/PageHead";
import UserFooter from "@/pages/footer/Footer";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import i18n from 'i18next';
const ShareProfile = () => {
  const router = useRouter();
  const { userId } = router.query;
  const { userName } = router.query;
  const dispatch = useDispatch();
  const [userDetails, setUserDetails] = useState("");
  const [userSuggestedUser, setUserSuggestedUser] = useState([]);
  // const [singleUser, setSingleUser] = useState();
  const { userProfile, loading, error } = useSelector(
    (state) => state.userProfile
  );
  const { t } = useTranslation();
  useEffect(() => {
    if (userId) {
      dispatch(fetchUserProfile());
      dispatch(shareProfileLinkRequest(userId, (response, error) => {
        // console.log("response sssssssssss", response);
        if (response?.statusCode === 200) {
          setUserDetails(response?.user_details);
        }
        if (error) {
          console.error("Error in shareProfileLinkRequest:", error);
          return;
        }
      })
      );
    } else if (userName) {
      dispatch(getprofileByBarcode(userName, (response, error) => {
        console.log("response sssssssssss", response);
        if (error) {
          console.error("Error in getprofileByBarcode:", error);
          return;
        }
        if (response?.statusCode === 200 && response?.status === true) {
          // console.log("Error in getprofileByBarcode:", response);
          setUserDetails(response?.user);
          setUserSuggestedUser(response?.suggested_users || []);
        }
      })
      );
    }
  }, [dispatch, userId, userName])

  const handleAction = (user) => {
    if (!user) return;
    const status = user?.status?.toLowerCase();
    if (status === "message") {
      router.push(`/UserProfile/MessageBox`);
      return;
    }
    if (status === "pending" || status === "requested") {
      const payload = {
        receiverId: user?.id,
        request_id: user?.request_id || user?.requestid,
        receiverType: user?.type || "users",
        requestType: "unfollow",
      };
      dispatch(
        getSuggestedFriend(payload, (response, error) => {
          if (response?.statusCode === 200) {
            updateUserState(user, "follow", null);
            toast.success("Request cancelled. You can follow again.");
          } else {
            toast.error(response?.message || "Something went wrong");
          }
        })
      );
      return;
    }
    if (status === "follow" || status === "accept") {
      const payload = {
        receiverId: user?.id,
        request_id: user?.request_id || user?.requestid,
        receiverType: user?.type || "users",
        requestType: user?.status,
      };
      dispatch(
        getSuggestedFriend(payload, (response, error) => {
          if (response?.statusCode === 200 || response?.statusCode === 201) {
            let newStatus = "follow";
            if (
              response.status === "pending" ||
              response.message?.toLowerCase().includes("pending")
            ) {
              newStatus = "pending";
            } else if (status === "accept") {
              newStatus = "message";
            }
            updateUserState(user, newStatus, response.friendshipId || null);
            toast.success(response?.message);
          } else {
            toast.error(response?.message);
          }
        })
      );
    }
  };
  const updateUserState = (user, newStatus, friendshipId) => {
    if (userDetails?.id === user.id) {
      setUserDetails((prev) => ({
        ...prev,
        status: newStatus,
        request_id: friendshipId,
      }));
    } else {
      setUserSuggestedUser((prevUsers) =>
        prevUsers.map((u) =>
          u.id === user.id
            ? { ...u, status: newStatus, request_id: friendshipId }
            : u
        )
      );
    }
  };

  const getStatusLabel = (status) => {
    if (!status) return "Follow";
    switch (status.toLowerCase()) {
      case "follow":
        return "Follow";
      case "accept":
        return "Accept";
      case "message":
        return "Message";
      case "pending":
      case "requested":
        return "Requested";
      default:
        return status;
    }
  };

  const renderUserItem = (user) => (
    <Box
      key={user?.id}
      sx={{
        display: "flex",
        alignItems: "center",
        p: 2,
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <Avatar
        src={user?.profileImage || "/dummyImage.png"}
        sx={{ width: 56, height: 56, mr: 2 }}
      >
        {user?.firstName?.charAt(0).toUpperCase()}
      </Avatar>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle1" noWrap>
          {user?.firstName} {user?.lastName}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          @{user?.username}
        </Typography>
      </Box>
      <Button
        size="small"
        onClick={() => handleAction(user)}
        sx={{
          color: user?.status === "message" ? "white" : "black",
          border: "1px solid black",
          borderRadius: "8px",
          textTransform: "none",
          minWidth: "100px",
          borderColor: user?.status === "message" ? "#00C29B" : "black",
          backgroundColor:
            user?.status === "message" ? "#00C29B" : "transparent",
          "&:hover": {
            backgroundColor:
              user?.status === "message" ? "#00A685" : "rgba(0, 0, 0, 0.04)",
          },
        }}
      >
        {getStatusLabel(user?.status)}
      </Button>
    </Box>
  );

  return (
    <>
      <PageHead headTitle={"Profile"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <Box
            className=" userProfileWrapper"
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              pt: {
                xs: "10px",
                sm: "10px",
                md: "10px",
              },
              gap: { xs: "25px !important", sm: "100px !important" }
            }}
          >
            <Box
              className="profilee"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                minWidth: "250px",
              }}
            >
              <img
                className="imgCont"
                style={{ borderRadius: "50%" }}
                src={
                  userDetails?.profileImage || "/images/profile.jpg"
                }
                alt="Profile Image"
                width={100}
                height={100}
              />
              <Typography className="userprofilecss pb-2" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >
                {userDetails?.username
                  ? `@${userDetails?.username}`
                  : "@themrspederson"}
              </Typography>
              <Typography className="userprofilecss" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >{userDetails?.firstName} {userDetails?.lastName}</Typography>
              <Typography className="userprofilecss" style={{ textAlign: "center" }} sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >
                {t("profile.pcontent")}    <br />
                {t("profile.fLabel")}
                {/* <span className="StyleSpan">{t("profile.fLabel")}</span> */}
              </Typography>
            </Box>
            <Box
              className="userProfilee2Cont"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                minWidth: "250px",
              }}
            >
              <Box
                className="userProfilee2"
                style={{ display: "flex", gap: "40px", marginBottom: "10px" }}
              >
                <Box className="FriendsCont" style={{ textAlign: "center" }}>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >
                    {userDetails?.following_count || "0"}
                  </Typography>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >{t("profile.following")}</Typography>
                </Box>
                <Box className="FoolowersCont" style={{ textAlign: "center" }}>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >
                    {userDetails?.followers_count || "0"}
                  </Typography>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >{t("profile.followers")}</Typography>
                </Box>
              </Box>
              <Button
                size="small"
                onClick={() => handleAction(userDetails)}
                sx={{
                  color: userDetails?.status === "message" ? "white" : "white",
                  border: "1px solid black",
                  textTransform: "none",
                  // minWidth: "100px",
                  borderColor: userDetails?.status === "message" ? "#00C29B" : "#00C29B",
                  backgroundColor:
                    userDetails?.status === "message" ? "#00C29B" : "#00C29B",
                  "&:hover": {
                    backgroundColor:
                      userDetails?.status === "message" ? "#00A685" : "#00C29B",
                  },

                  textTransform: "none",
                  fontSize: "15px !important",
                  borderRadius: "10px",
                  fontWeight: 500,
                  mb: { xs: 1.5, sm: 2 },
                  height: "35px",
                  width: "200px"
                }}

              >
                {/* {user?.status} */}
                {getStatusLabel(userDetails?.status)}
              </Button>
            </Box>

          </Box>
          <Typography
            fontWeight={600}
            sx={{
              p: 2,
              fontSize: { md: "16px", sm: "16px", xs: "16px", textAlign: "center" }, marginTop: { xs: "10px", sm: "30px" }
            }}
          >
            Suggested Results
          </Typography>
          <Grid container spacing={2} px={2} sx={{}}>
            {userSuggestedUser?.map((user) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                lg={4}
                xl={3}
                key={user?.id}
              >
                {renderUserItem(user)}
              </Grid>
            ))}
          </Grid>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default ShareProfile;
