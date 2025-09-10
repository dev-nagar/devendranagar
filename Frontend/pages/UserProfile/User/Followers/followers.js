import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUserFollower } from "@/store/auth/userProfile/action";
import {
  Box,
  Typography,
  Avatar,
  Button,
  CircularProgress,
  TextField,
  InputAdornment,
  Grid,
  Pagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";

const FollowerFriends = () => {
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { t } = useTranslation();
  const router = useRouter();

  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    rowsPerPage: 50,
    totalPages: 1,
    totalUsers: 0,
  });

  useEffect(() => {
    fetchUsers();
  }, [dispatch, pagination.page, searchTerm]);

  const fetchUsers = () => {
    try {
      const payload = {
        type: "follower",
        page: pagination.page,
        limit: pagination.rowsPerPage,
        search: searchTerm || undefined,
      };

      setLoading(true);
      dispatch(
        getUserFollower(payload, (response, error) => {
          if (response && response.data) {
            setUsers(response.data || []);
            setPagination((prev) => ({
              ...prev,
              totalPages: response.totalPages || 1,
              totalUsers: response.totalUsers || 0,
            }));
          } else {
            console.error("Error fetching friends:", error);
          }
          setLoading(false);
        })
      );
    } catch (error) {
      console.error("Error fetching friends:", error);
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (event, value) => {
    setPagination((prev) => ({ ...prev, page: value }));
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
        sx={{ width: 56, height: 56, mr: 2, cursor: "pointer" }}
        onClick={() => handleUserProfile(user)}
      >
        {user?.firstName?.charAt(0).toUpperCase()}
      </Avatar>
      <Box sx={{ flex: 1, minWidth: 0, cursor: "pointer" }} onClick={() => handleUserProfile(user)}>
        <Typography variant="subtitle1" noWrap>
          {user?.firstName} {user?.lastName}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          @{user?.username}
        </Typography>
        {user?.companyName && (
          <Typography variant="body2" color="text.secondary" noWrap>
            {user.companyName}
          </Typography>
        )}
      </Box>
      <Button
        size="small"
        onClick={() => handleAction(user)}
        sx={{
          color: "black",
          border: "1px solid black",
          borderRadius: "8px",
          textTransform: "none",
          minWidth: "100px",
        }}
      >
        {user?.status === "message"
          ? "Message"
          : user?.status === "accepted"
            ? "Following"
            : user?.status}
      </Button>
    </Box>
  );

  const handleAction = (user) => {
    router.push("/UserProfile/MessageBox");
  };

  const handleUserProfile = (user) => {
    if (!user) return;

    if (user?.type === "users") {
      router.push(
        `/UserProfile/User/ShareProfileLink?userName=${encodeURIComponent(
          user?.username
        )}`
      );
    } else if (user?.type === "company") {
      let route = "";

      if (user?.categorySlug === "food_drink") {
        route = `/ProductDetails/foodDrinkProductDetail?companyId=${encodeURIComponent(
          user?.storeID
        )}&categorySlugs=${encodeURIComponent(user?.categorySlug)}`;
      } else {
        route = `/ProductDetails?companyId=${encodeURIComponent(
          user?.storeID
        )}&categorySlugs=${encodeURIComponent(
          user?.categorySlug
        )}&subCategoryslugs=${encodeURIComponent(user?.subcategory || "")}`;
      }

      router.push(route);
    }
  };

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        marginTop: "-12px",
      }}
    >
      {/* Search Bar */}
      <Box sx={{ flex: 1, overflow: "auto" }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
            <CircularProgress style={{ color: "#00C29B" }} />
          </Box>
        ) : (
          <>
            {users.length > 0 ? (
              <>
                <Typography
                  fontWeight={600}
                  sx={{
                    p: 2,
                    fontSize: { md: "16px", sm: "16px", xs: "16px", textAlign: "center" },
                  }}
                >
                  {/* {t("Messages.SuggestedFriend")} ({pagination.totalUsers}) */}
                  User Followers list
                </Typography>
                <Box
                  sx={{
                    paddingLeft: 2,
                    justifyContent: "center",
                    display: "flex",
                  }}
                >
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder={t("Messages.searchByName")}
                    value={searchTerm}
                    onChange={handleSearchChange}
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <SearchIcon sx={{ color: "gray" }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                      },
                      "& .MuiInputBase-input": {
                        fontSize: "12px",
                      },
                      width: { xs: "100%", sm: "30%" },
                      height: "35px",
                    }}
                  />
                </Box>
                <Grid container spacing={2} px={2}>
                  {users.map((user) => (
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      md={4}
                      lg={4}
                      xl={3}
                      key={user.id}
                    >
                      {renderUserItem(user)}
                    </Grid>
                  ))}
                </Grid>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      mt: 3,
                      pb: 2,
                    }}
                  >
                    <Pagination
                      count={pagination.totalPages}
                      page={pagination.page}
                      onChange={handlePageChange}
                      color="primary"
                      showFirstButton
                      showLastButton
                    />
                  </Box>
                )}
              </>
            ) : (
              <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="body1" color="text.secondary">
                  {searchTerm
                    ? "No matching friends found"
                    : "No friends to display"}
                </Typography>
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

export default FollowerFriends;
