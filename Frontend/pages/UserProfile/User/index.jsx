"use-client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserProfile, generateShareLinkRequest } from "@/store/auth/userProfile/action";
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import { Container, Box, Typography, Grid, Button } from "@mui/material";
import SidebarUser from "@/pages/sidebarUser";
import HeaderUser from "@/pages/header/Header";
import PageHead from "@/components/layout/PageHead";
import UserFooter from "@/pages/footer/Footer";
import { toast } from "react-toastify";
import ShareProfileDialog from "./ShareProfileDialog/ShareProfileDialog";
import { useTranslation } from "react-i18next";
import i18n from 'i18next';
import FollowerFriends from "./Followers/followers";
import FollowingFriends from "./Following/following";
import FriendsSuggession from "./SuggestedFriends/suggestedFriends";
const UserProfile = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { userProfile } = useSelector(
    (state) => state.userProfile
  );

  const { t } = useTranslation();
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const [shortUrl, setShortUrl] = useState("");
  const userId = userProfile?.data?.user_id;
  const [activeTab, setActiveTab] = useState("suggested");
  useEffect(() => {
    dispatch(fetchUserProfile());
    if (userId) {
      const payload = {
        share_method: "direct",
        recipient_user_ids: [1],
      };
      dispatch(generateShareLinkRequest(userId, payload, (response, error) => {
        if (response?.statusCode === 200) {
          setShortUrl(response?.data?.[0]?.short_url);
        } else {
          toast.error(response?.message || "Failed to generate share link.");
        }
      }));
    }
  }, [dispatch, userId]);

  const handleEditClick = () => {
    router.push("/editProfile");
  };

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
                  userProfile?.data?.profileImage || "/images/profile.jpg"
                }
                alt="Profile Image"
                width={100}
                height={100}
              />
              <Typography className="userprofilecss pb-2" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >
                {userProfile?.data?.username
                  ? `@${userProfile?.data?.username}`
                  : "@themrspederson"}
              </Typography>
              <Typography className="userprofilecss" sx={{ fontSize: { lg: "16px", md: "16px", sm: "14px", xs: "14px" } }} >{userProfile?.data?.full_name}</Typography>
              <Typography className="userprofilecss" sx={{ fontSize: { lg: "14px", md: "14px", sm: "12px", xs: "12px" }, textAlign: "center", lineHeight: "14px" }} >
                {t("profile.pcontent")} <br />
                {t("profile.fLabel")}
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
                <Box className="FriendsCont" style={{ textAlign: "center", cursor: 'pointer' }} onClick={() => setActiveTab("following")}>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "14px", md: "14px", sm: "14px", xs: "14px" } }} >
                    {userProfile?.data?.following_count || "0"}
                  </Typography>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "14px", md: "14px", sm: "14px", xs: "14px" } }} >{t("profile.following")}</Typography>
                </Box>
                <Box className="FoolowersCont" style={{ textAlign: "center", cursor: 'pointer' }} onClick={() => setActiveTab("followers")}>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "14px", md: "14px", sm: "14px", xs: "14px" } }} >
                    {userProfile?.data?.followers_count || "0"}
                  </Typography>
                  <Typography className="userprofilecss" sx={{ fontSize: { lg: "14px", md: "14px", sm: "14px", xs: "14px" } }} >{t("profile.followers")}</Typography>
                </Box>
              </Box>
              <Box style={{ maxWidth: "320px" }}>
                <Box
                  className="buttonContt"
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <button
                    onClick={handleEditClick}
                    className="styleb1 px-3 py-2 px-md-4 py-md-2 "

                  >
                    {t("profile.editProfile")}
                  </button>
                  <button className="styleb1 px-3 py-2 px-md-4 py-md-2"
                    onClick={() => setOpenShareDialog(true)}>{t("profile.shareProfile")}</button>
                </Box>
              </Box>
            </Box>
            <ShareProfileDialog
              open={openShareDialog}
              onClose={() => setOpenShareDialog(false)}
              profileImage={userProfile?.data?.profileImage}
              userData={userProfile?.data}
              shortUrl={shortUrl}
            />
          </Box>

          <Box sx={{ marginTop: { xs: "20px", sm: "50px" } }} >

            {activeTab === "following" && <FollowingFriends />}
            {activeTab === "followers" && <FollowerFriends />}
            {activeTab === "suggested" && <FriendsSuggession />}
          </Box>
        </Container>
      </div >
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default UserProfile;
