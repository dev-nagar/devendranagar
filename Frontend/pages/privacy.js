import React, { useEffect, useState } from "react";
import {
  fetchPrivacyPolicyRequest,
  postPrivacyPolicy,
} from "../store/privacyPolicy/action";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Container, Typography } from "@mui/material";
import SidebarUser from "./sidebarUser";
import HeaderUser from "./header/Header";
import PageHead from "@/components/layout/PageHead";
import UserFooter from "@/pages/footer/Footer";
import { useTranslation } from "react-i18next";

const PrivacyPolicy = () => {
  const { t } = useTranslation();
  const visibilityOptions = {
    everyone: t("privacySettings.everyone"),
    friends_of_friends: t("privacySettings.friendsOfFriends"),
    private: t("privacySettings.private"),
    only_friends: t("privacySettings.onlyFriends"),
  };
  const dispatch = useDispatch();
  const [privacySettings, setPrivacySettings] = useState({
    activity_visibility: "",
    identify_visibility: "",
    id_visibility: "",
  });

  const [pushNotifications, setPushNotifications] = useState({
    messaging: "",
    friend_invitation: "",
    id_verification: "",
    push_notification_status: "",
  });

  const postPolicyUpdate = (updatedPrivacy, updatedNotifications) => {
    const payload = {
      ...updatedPrivacy,
      ...updatedNotifications,
    };

    dispatch(
      postPrivacyPolicy(payload, (response, error) => {
        if (response?.statusCode === 200) {
          toast.success(response?.message);
        }
      })
    );
  };

  const handlePrivacyChange = (key, value) => {
    const updatedPrivacy = {
      ...privacySettings,
      [key]: value,
    };
    setPrivacySettings(updatedPrivacy);
    postPolicyUpdate(updatedPrivacy, pushNotifications);
  };

  const handlePushNotificationStatusChange = (value) => {
    const updatedNotifications = {
      ...pushNotifications,
      push_notification_status: value,
    };
    setPushNotifications(updatedNotifications);
    postPolicyUpdate(privacySettings, updatedNotifications);
  };

  const handleNotificationToggle = (key) => {
    const updatedNotifications = {
      ...pushNotifications,
      [key]: !pushNotifications[key],
    };
    setPushNotifications(updatedNotifications);
    postPolicyUpdate(privacySettings, updatedNotifications);
  };

  useEffect(() => {
    dispatch(
      fetchPrivacyPolicyRequest((response, error) => {
        if (response?.statusCode === 200) {
          const data = response?.data;

          setPrivacySettings({
            activity_visibility: data?.activity_visibility || "",
            identify_visibility: data?.identify_visibility || "",
            id_visibility: data?.id_visibility || "",
          });

          setPushNotifications({
            messaging: data?.messaging ?? "",
            friend_invitation: data?.friend_invitation ?? "",
            id_verification: data?.id_verification ?? "",
            push_notification_status: data?.push_notification_status ?? "",
          });
        }
      })
    );
  }, [dispatch]);

  return (
    <>
      <PageHead headTitle={"Privacy Policy"} />
      <div className="all-main-container">
        <HeaderUser />
        <SidebarUser />
        <Container fluid className="container-main">
          <div className="privacy-policy-container">
            <div className="privacy-section">
              <Typography sx={{ fontSize: { md: "18px", sm: "18px", xs: "16px", display: "flex", justifyContent: "center" } }}
                fontWeight={700}>{t("privacySettings.title")}</Typography>
              {[
                {
                  label: t("privacySettings.activityVisibility"),
                  key: "activity_visibility",
                },
                {
                  label: t("privacySettings.identityVisibility"),
                  key: "identify_visibility"
                },
                {
                  label: t("privacySettings.idInfoVisibility"),
                  key: "id_visibility",
                },
              ].map(({ label, key }) => (
                <div className="privacy-item" key={key}>
                  <span className="privacy-question">{label}</span>
                  <select
                    className="privacy-select"
                    value={privacySettings[key]}
                    onChange={(e) => handlePrivacyChange(key, e.target.value)}
                  >
                    {Object.entries(visibilityOptions).map(([value, name]) => (
                      <option key={value} value={value}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <div className="notification-section">
              <div className="notification-items">
                <span>{t("privacySettings.pushNotifications")}</span>
                <select
                  className="privacy-select"
                  value={pushNotifications.push_notification_status}
                  onChange={(e) =>
                    handlePushNotificationStatusChange(e.target.value)
                  }
                >
                  <option value="activate">{t("privacySettings.activate")}</option>
                  <option value="deactivate">{t("privacySettings.deactivate")}</option>
                </select>
              </div>
              <div className="privacy-padd">
                {[
                  { label: t("privacySettings.messaging"), key: "messaging" },
                  { label: t("privacySettings.friendInvitation"), key: "friend_invitation" },
                  { label: t("privacySettings.idMentions"), key: "id_verification" },
                  { label: t("privacySettings.chatNotification"), key: "chat_notifications" },
                  { label: t("privacySettings.emailNotification"), key: "email_notifications" },
                ].map(({ label, key }) => (
                  <div className="notification-items-push" key={key}>
                    <span className="notification-label">{label}</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={!!pushNotifications[key]}
                        onChange={() => handleNotificationToggle(key)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            {/* <div className="additional-links">
              <Typography
                sx={{
                  color: "#00C29B",
                  textDecoration: "underline",
                  fontWeight: 600,
                  fontSize: { xs: "14px", md: "16px" },
                  cursor: "pointer",
                  mb: 2,
                }}
              >
                Location Share
              </Typography>
              <Typography
                sx={{
                  color: "#00C29B",
                  textDecoration: "underline",
                  fontWeight: 600,
                  fontSize: { xs: "14px", md: "16px" },
                  cursor: "pointer",
                }}
              >
                Cookies Management
              </Typography>

            </div> */}
          </div>
        </Container>
      </div>
      <div className="footer-sidebar-space">
        <UserFooter />
      </div>
    </>
  );
};

export default PrivacyPolicy;
